// Offline Blender helper. Intersect each *solid* separately, then union the
// occupied cells by motion layer. Output rectangles never bridge a step or
// colour boundary. Axes are in Blender local space, in units of one voxel.
#include <algorithm>
#include <array>
#include <cmath>
#include <cstdint>
#include <vector>

namespace {
struct Point { float p[3]; std::uint32_t paint; };
struct Tri { int i[3]; };
struct Solid { int first,count; };
struct Hit { float depth; std::uint32_t paint; };
struct Face { int loc[3],axis,sign,w,h; std::uint32_t paint; float shade[4],normal[4][3]; };
using Column=std::vector<Hit>;
thread_local std::vector<Face> surface;
struct Grid {
    const Point *points;
    const Tri *tris;
    int n[3], stride[3];
    std::vector<std::uint32_t> a;
    Grid(const Point *p,const Tri *t,const int *size):points(p),tris(t){
        for(int i=0;i<3;++i)n[i]=size[i];
        stride[0]=1;stride[1]=n[0];stride[2]=n[0]*n[1];
        a.resize(stride[2]*n[2]);
    }
    void cast(const Solid &part,int d) {
        int u=(d+1)%3,v=(d+2)%3;
        int loU=n[u],loV=n[v],hiU=0,hiV=0;
        for(int i=0;i<part.count;++i)for(int j:tris[part.first+i].i){
            const float *p=points[j].p;
            loU=std::min(loU,int(p[u]));loV=std::min(loV,int(p[v]));
            hiU=std::max(hiU,int(p[u]));hiV=std::max(hiV,int(p[v]));
        }
        int width=hiU-loU+1;
        std::vector<Column> columns(width*(hiV-loV+1));
        for(int i=0;i<part.count;++i){
            const auto &f=tris[part.first+i].i;
            const float *a=points[f[0]].p,*b=points[f[1]].p,*c=points[f[2]].p;
            const float x1=b[u]-a[u],y1=b[v]-a[v],x2=c[u]-a[u],y2=c[v]-a[v],det=x1*y2-y1*x2;
            if(std::abs(det)<1e-7f)continue;
            int u0=int(std::min({a[u],b[u],c[u]})),u1=int(std::max({a[u],b[u],c[u]}));
            int v0=int(std::min({a[v],b[v],c[v]})),v1=int(std::max({a[v],b[v],c[v]}));
            for(int y=v0;y<=v1;++y)for(int x=u0;x<=u1;++x){
                float dx=x+.500037f-a[u],dy=y+.500013f-a[v];
                float r=(dx*y2-dy*x2)/det,s=(dy*x1-dx*y1)/det,l=1-r-s;
                if(r<-.000001f||s<-.000001f||l<-.000001f)continue;
                float depth=l*a[d]+r*b[d]+s*c[d];
                auto pigment=points[f[l>=r&&l>=s?0:r>=s?1:2]].paint;
                columns[(y-loV)*width+x-loU].push_back({depth,pigment});
            }
        }
        for(int y=loV;y<=hiV;++y)for(int x=loU;x<=hiU;++x){
            auto &hits=columns[(y-loV)*width+x-loU];
            if(hits.empty())continue;
            std::sort(hits.begin(),hits.end(),[](const Hit &a,const Hit &b){return a.depth<b.depth;});
            auto end=std::unique(hits.begin(),hits.end(),[](const Hit &a,const Hit &b){return std::abs(a.depth-b.depth)<.00015f;});
            auto base=x*stride[u]+y*stride[v];
            for(auto it=hits.begin();it<end;){
                const auto from=*it++;
                const auto to=it==end?from:*it++;
                int start=int(std::floor(from.depth+.5f)),stop=int(std::floor(to.depth+.5f));
                // A sub-voxel foil or open strip gets one real cell of thickness.
                if(stop<=start)start=int(.5f*(from.depth+to.depth)),stop=start+1;
                start=std::max(3,start);stop=std::min(stop,n[d]-3);
                for(int t=start;t<stop;++t)
                    a[base+t*stride[d]]=(2*t+1<=from.depth+to.depth?from.paint:to.paint);
            }
        }
    }
    void corner(Face &f,int k,int u,int v,int right,int up,int occlusion) const {
        int p[3];std::copy(f.loc,f.loc+3,p);
        if(right)p[u]+=f.w;
        if(up)p[v]+=f.h;
        float grad[3]={0,0,0},fill=0;
        int base=p[0]+p[1]*stride[1]+p[2]*stride[2];
        // Smooth the *lighting* over a small neighbourhood of occupied cells
        // but keep the position and axis of every exposed face intact.
        for(int z=-3;z<3;z++)for(int y=-3;y<3;y++)for(int x=-3;x<3;x++){
            const float r=x+.5f,s=y+.5f,t=z+.5f,dist=r*r+s*s+t*t;
            if(dist>9)continue;
            if(!a[base+z*stride[2]+y*stride[1]+x])continue;
            float wt=1.f/(1.f+dist*.64f);
            grad[0]-=r*wt;grad[1]-=s*wt;grad[2]-=t*wt;fill+=wt;
        }
        float norm=std::sqrt(grad[0]*grad[0]+grad[1]*grad[1]+grad[2]*grad[2]);
        // Retain a clear step between adjacent faces even under frontal light.
        const float k0=std::min(.455f,norm*.047f);
        for(int i=0;i<3;++i)f.normal[k][i]=grad[i]*k0/std::max(norm,.001f);
        f.normal[k][f.axis]+=f.sign*(1.f-k0);
        const float axial=f.normal[k][f.axis]*f.sign;
        if(axial<.22f)f.normal[k][f.axis]=.22f*f.sign;
        const float concave=std::clamp((fill-16.f)*.025f,-.04f,.34f);
        f.shade[k]=1.03f-occlusion*.061f-concave;
    }
    void greedy(int d,int sign){
        const int u=(d+1)%3,v=(d+2)%3, su=stride[u],sv=stride[v],sd=stride[d],w=n[u],h=n[v],jump=sd*sign;
        std::vector<std::uint32_t> mask(w*h);
        for(int plane=1;plane<n[d]-1;plane++){
            int offset=plane*sd;
            bool any=false;
            for(int y=1;y<h-1;y++)for(int x=1;x<w-1;x++){
                int i=offset+su*x+sv*y;
                if(a[i]&&!a[i+jump])mask[y*w+x]=a[i],any=true;
            }
            if(!any)continue;
            for(int y=1;y<h-1;y++)for(int x=1;x<w-1;x++){
                const int p=y*w+x;
                const auto paint=mask[p]; if(!paint)continue;
                int sw=1,sh=1;
                while(mask[p+sw]==paint)++sw;
                for(;;++sh){
                    int t=0;while(t<sw&&mask[p+sh*w+t]==paint)++t;
                    if(t!=sw)break;
                }
                for(int j=0;j<sh;++j)std::fill(mask.begin()+p+j*w,mask.begin()+p+j*w+sw,0);
                Face f{};
                f.loc[d]=plane+(sign>0);f.loc[u]=x;f.loc[v]=y;
                f.axis=d;f.sign=sign;f.w=sw;f.h=sh;f.paint=paint;
                // Ambient contact shade is baked once into face corners.
                for(int k=0;k<4;++k){
                    bool right=k==1||k==2,up=k>=2;
                    int ss=right?su:-su,tt=up?sv:-sv;
                    int here=offset+jump+(x+right*(sw-1))*su+(y+up*(sh-1))*sv;
                    bool a1=a[here+ss],a2=a[here+tt],a3=a[here+ss+tt];
                    int occlusion=a1&&a2?3:int(a1)+int(a2)+int(a3);
                    corner(f,k,u,v,right,up,occlusion);
                }
                surface.push_back(f);
            }
        }
    }
};
}
extern "C" int vox_build(const Point *p,const Tri *tri,const Solid *parts,int count,const int *n,const Face **output,int *stats) {
    for(int i=0;i<3;++i)if(n[i]<5||n[i]>2048)return -1;
    if(std::int64_t(n[0])*n[1]*n[2]>25000000)return -2;
    Grid g(p,tri,n);surface.clear();
    for(int i=0;i<count;++i)for(int axis:{1,0,2})g.cast(parts[i],axis);
    for(int d=0;d<3;d++)for(int sign:{-1,1})g.greedy(d,sign);
    *output=surface.data();
    stats[0]=int(std::count_if(g.a.begin(),g.a.end(),[](auto v){return v!=0;}));
    stats[1]=0;for(const auto &f:surface)stats[1]+=f.w*f.h;
    return int(surface.size());
}
