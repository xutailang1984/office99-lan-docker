// Original local-space performance tracks for both renderers. Negative keys
// cover anticipation (-1 to 0). Positive keys use seconds after the release.
// Body and prop reach their accent independently. Do not change combat time.
import {KITS,KEYS,VOLLEYS,HZ} from '../../server/moba/kits.mjs';
export const channels=['lean','twist','roll','down','knee','left','right','spread','lTurn','rTurn','lBend','rBend','prop','toolRoll',
 'pan','lift','reach','fire','clean','boost','open','plow','y','look','step','drive','sway','spring','gaze'];
// Deltas from each colleague's own rest stance. 'drive' rocks the body
// forward inside the footprint. A lunge never displaces the hit capsule.
const frame=(time,pose)=>[time,pose];
const scale=(pose,f)=>Object.fromEntries(Object.entries(pose).map(([k,x])=>[k,x*f]));
function arc(draw,hit,settle={},later=[],contact=.16,load=.33){
 return [frame(-1,{}),frame(-.74,scale(draw,.44)),frame(-load,draw),frame(0,hit),
  frame(contact,settle),...later];
}
function cut(side,strong){
 const x=strong?1.23:1;
 return arc({right:-.56,left:.75,twist:-.97*side,roll:-.17*side,down:.53,knee:.39,lean:-.4,prop:-.8,toolRoll:1.14*side,
  rTurn:.62*side,rBend:.43,drive:-.16,step:-.23*side},
 {right:.63,left:.48,twist:1.16*side*x,lean:.93,prop:.51,toolRoll:-1.19*side,rTurn:-.76*side,lTurn:.36*side,
  drive:.36*x,step:.5*side,down:.22,sway:.13*side},
 {lean:.57,twist:1.4*side,roll:.21*side,right:.83,left:-.27,prop:.29,toolRoll:-1.1*side,step:.42*side,down:.72,knee:.38,drive:.23},
 [frame(.28,{lean:-.14,twist:.13*side,right:.14,left:.42,rBend:.41,knee:.24})],.095,.43);
}
function hammer(side,heavy){
 return arc({right:1.64,left:.34,rBend:.41,lBend:.37,lean:-.62,roll:-.16*side,twist:-.83*side,down:.3,knee:.13,prop:1.36,toolRoll:.73*side,
  drive:-.16,step:-.24,look:.52},
 {lean:1.11,twist:.61*side,down:.44,prop:-.42,right:.53,left:-.23,rTurn:-.29*side,toolRoll:-.21*side,step:.54,drive:.34},
 {lean:1.25,twist:1.03*side,right:.18,left:-.42,spread:.27,down:heavy?1.22:.78,knee:.61,toolRoll:-.55*side,prop:-.74,drive:.28,step:.52},
 [frame(.21,{lean:.62,down:.61,knee:.49,right:.46,lBend:.34,prop:-.28,twist:.58*side,step:.44}),
  frame(.39,{lean:-.12,right:.38,twist:-.16*side,rBend:.29,prop:.31})],.075,.31);
}
function punch(side,heavy){
 const left=side===1,arm=(lead,back)=>left?{left:lead,right:back}:{left:back,right:lead};
 return arc({...arm(-.33,.68),lean:-.48,twist:side*.87,down:.62,knee:.31,spread:.18,pan:-side*.58,drive:-.12,step:-.25*side},
  {...arm(.97,.14),lean:.88,twist:-side*.74,roll:side*.11,drive:.38,step:.45*side,open:heavy?.47:.16,pan:.26*side},
  {...arm(1.18,-.21),lean:.92,twist:-side*.94,down:.74,knee:.44,drive:.26,step:.45*side,open:.34,pan:.56*side},
  [frame(.28,{...arm(.4,.41),twist:-.37*side,down:.48,knee:.24,step:.16*side})],.09);
}
function brush(side,heavy){
 return arc({right:.65,lBend:.46,twist:-.69*side,pan:-.94*side,roll:-.14*side,drive:-.14,prop:.49,down:.34},
  {lean:.68,right:.85,left:.31,twist:.35*side,pan:.21*side,plow:heavy?.93:.65,drive:.28,toolRoll:side*.75},
  {pan:1.04*side,plow:.62,twist:.88*side,right:.37,roll:.18*side,down:.39,sway:.19*side},
  [frame(.35,{pan:.11*side,plow:.12,right:.36,left:.22,twist:-.25*side,toolRoll:-.25*side})],.13);
}
const basic={
 stapler:(s,h)=>arc({twist:-.33*s,lean:.44,down:.45,right:.23,left:.32,rBend:.23,prop:.06,step:.22},
  {fire:1,right:.31,left:.43,lean:.47,drive:.14,prop:-.035,twist:-.16*s},
  {fire:.82,lean:h?-1:-.73,twist:.38*s,prop:.27,right:.18,left:.6,down:.37,drive:-.19,roll:.07*s,step:.29},
  [frame(.19,{fire:.21,lean:.25,down:.25,left:.33,right:.12,rBend:.38,prop:-.17,toolRoll:-.22*s})],.066,.24),
 archer:(s,h)=>arc({left:.83,right:-.34,rBend:1.06,spread:.15,lTurn:.31,rTurn:-.81,twist:-.82,lean:-.31,roll:-.105*s,lift:.57,
  step:.46,prop:.32,toolRoll:-.4*s,drive:-.11},
  {left:.82,right:.72,lift:.54,twist:-.42,lean:.44,drive:.22,step:.48,prop:.04,lTurn:.08},
  {left:.68,right:.28,rTurn:.75,twist:.52,spread:.57,prop:.35,toolRoll:.57*s,roll:.13*s,lift:.37,step:.43,y:h?.11:.04},
  [frame(.31,{left:.3,right:.2,twist:.09,down:.26,knee:.22,toolRoll:.31*s,prop:-.21,step:.23})],.11),
 courier:cut,mechanic:hammer,guardian:punch,custodian:brush,
 printer:(s,h)=>arc({lift:h?.87:.67,twist:-.57*s,lean:-.36,look:.62,down:.31,drive:-.08,step:.19},
  {lift:-.24,reach:.88,lean:.94,twist:.19*s,step:.37,drive:.24,down:.49},
  {lift:-.39,reach:.86,lean:1.04,down:.77,knee:.41,roll:.1*s,twist:.38*s,drive:.24,step:.33},
  [frame(.24,{lift:.24,reach:.13,lean:-.08,down:.1,step:.21,look:.2})],.065),
 lecturer:(s,h)=>arc({pan:.34*s,lift:.49,left:.75,right:.29,lBend:.6,twist:.44*s,lean:-.26,prop:.2,look:.43},
  {pan:0,lift:.31,left:.91,right:.5,lean:.74,drive:.19,twist:-.13*s,step:.22},
  {pan:-.31*s,lift:.28,prop:h?-.57:-.34,left:.36,right:.75,lean:-.36,twist:-.55*s,step:.21},
  [frame(.24,{left:.18,pan:-.13*s,lift:.14,prop:.14,down:.25})],.078),
 barista:(s,h)=>arc({right:.62,rBend:.85,toolRoll:s*.43,left:.51,lBend:.32,twist:-.77*s,down:.44,knee:.31,drive:-.14},
  {right:.65,prop:-.65,left:.24,lean:.66,twist:.57*s,step:.34,drive:.16,y:.08},
  {right:.94,left:-.22,roll:.16*s,toolRoll:s*.71,prop:-.86,twist:.83*s,step:.41,lean:.48,y:h?.18:.09},
  [frame(.31,{right:.07,left:.21,lean:.19,rBend:.38,twist:.11,down:.39})],.14),
 broadcaster:(s,h)=>arc({left:.45,right:.57,rBend:.94,twist:-.61*s,down:.3,look:.3,boost:.24,roll:-.19*s},
  {left:.89,right:.68,spread:.28,lean:.71,twist:.32*s,boost:.76,prop:.29,drive:.19,y:.1},
  {left:1.17,right:.27,spread:.64,lean:-.22,roll:.22*s,twist:.51*s,boost:h?1:.57,step:.19,y:.14},
  [frame(.32,{twist:-.17*s,prop:-.14,right:.19,down:.19})],.105)
};
// Extra keys are tied to the actual follow-up beats, not to the length of
// the particles. Follow-through and recovery may overlap an authorized input.
// Local dives are based on the duration of the matching motion, not its
// horizontal length. The accent reaches the floor on the landing tick.
function jump(draw,release,air,slam,duration){
 return [frame(-1,{}),frame(-.64,scale(draw,.63)),frame(-.21,draw),frame(0,release),
  frame(.48*duration,air),frame(duration*.82,{...air,y:air.y*.56,lean:.38}),
  frame(duration,slam),frame(duration+.085,scale(slam,.63))];
}
function jab(){
 const stab=i=>({lean:.83+.105*i,twist:i%2?-.82:.84,down:.44+.045*i,drive:.31+.05*i,right:1.11,left:.23,rBend:.045,step:.52,
  sway:i%2?-.13:.13,toolRoll:1.22*(i%2?-1:1),prop:-.06,roll:.107*(i%2?1:-1),spring:1,gaze:i%2?.2:-.2});
 const ready=i=>({lean:-.34,twist:i%2?.66:-.66,down:.77,drive:-.16,right:.16,left:.85,rBend:1.02,knee:.46,step:.31,spring:-.57});
 const result=[frame(-1,{}),frame(-.47,ready(0))];
 for(const [i,t] of VOLLEYS.thrust.entries()){
  result.push(frame(t/HZ,stab(i)));
  if(i<VOLLEYS.thrust.length-1)result.push(frame((t+3)/HZ,ready(i+1)));
 }
 result.push(frame(27/HZ,{right:.55,lBend:.53,step:.31,lean:.71,down:.58,twist:.46,prop:-.25,spring:-.4}));
 return result;
}
const skill={
 stapler:[
  arc({left:.69,right:-.32,twist:.63,down:.54,knee:.41,toolRoll:.73},
   {left:.12,right:.64,toolRoll:-.55,lean:.82,twist:-.44,drive:.24,fire:.86,step:.46},
   {left:-.36,right:.41,toolRoll:-.21,lean:.74,roll:.17,y:.16,step:.57},[frame(.31,{step:-.4,down:.24})],.113),
  arc({left:.99,lBend:.87,twist:-.84,lean:-.44,down:.46,look:.47,right:-.44},
   {left:1.02,right:.11,drive:.31,twist:.54,lean:.62,lTurn:.48,step:.38},
   {left:.54,right:-.57,twist:.86,roll:.21,down:.61,lean:.76,drive:.32,knee:.37},[frame(.3,{lBend:.49,twist:.21})],.135),
  arc({down:.98,knee:.54,lean:.41,lBend:.39,rBend:.31,prop:.52,twist:.52},
   {y:.16,left:.71,right:.45,lean:-.43,step:.63,drive:.26,prop:.26},
   {y:.12,left:.49,right:.18,lean:-.41,spread:.51,step:.48},
   [frame(.23,{down:.93,knee:.48,left:.16,right:.39,toolRoll:.26,lean:.97,step:.65}),
    frame(.43,{lean:-.17,left:.41,right:.17,fire:.71,roll:.09,down:.18})],.12)
 ],
 archer:[
  arc({left:.43,right:.69,rBend:.88,lean:-.32,twist:.64,down:.51,lift:.21},
   {left:.81,right:.21,spread:.88,toolRoll:.78,twist:-.76,lift:.66,look:.21,y:.17},
   {left:.68,right:-.27,rBend:.93,twist:-.48,lift:.71,step:.28,y:.08},[frame(.28,{step:.38,left:.32,lean:.25})],.13),
  arc({right:.16,left:.92,rBend:1.06,prop:.75,lift:1.13,look:.94,roll:.12,down:.61,twist:-.52},
   {left:1.48,right:1.23,prop:1.12,lift:1.37,look:1.12,lean:-.8,y:.16},
   {left:1.42,right:.44,twist:.78,spread:.74,step:.58,prop:.94,look:.76,lean:-.9,y:.22},
   [frame(.33,{lean:.4,down:.34,look:.27,roll:-.08,lift:.37})],.114),
  arc({left:.93,right:-.81,twist:-1.21,roll:-.16,rBend:1.52,spread:.29,lTurn:.26,rTurn:-.82,lift:.97,prop:.58,lean:-.63,down:.65,knee:.47,step:.71,drive:-.22},
   {left:1.12,right:.81,twist:-.35,lean:.91,drive:.43,step:.78,lift:.52,rTurn:-.32},
   {left:.78,right:-.63,twist:.81,lean:-.64,spread:1.07,roll:.26,toolRoll:.91,prop:.65,drive:-.33,y:.24,step:.69},
   [frame(.31,{left:.46,right:-.75,twist:.77,lean:-.51,down:.67,knee:.58,lift:.56}),
    frame(.59,{left:.19,right:.47,rBend:.54,twist:-.24,lean:.17})],.134,.24)
 ],
 courier:[
  arc({right:-.44,rBend:.91,twist:-1.17,down:.91,roll:.13,lean:.68,step:-.32},
   {twist:.34,right:.76,left:-.6,prop:.04,lean:1.17,drive:.38,y:.11,step:.69},
   {right:.82,left:-.71,roll:-.173,twist:.79,lean:1.32,knee:.48,step:.66},
   [frame(.237,{right:.37,lean:.61,twist:1.14,down:.82,knee:.56,step:.41})],.096),
  jab(),
  jump({right:.37,lBend:.52,rBend:.42,down:1.21,knee:.67,twist:.87,lean:.64,look:.86},
   {lean:-.64,twist:-.78,step:.66,toolRoll:-.93,right:1.74,prop:1.61,y:.17},
   {y:1.47,lean:-.44,twist:-1.16,step:.91,knee:.54,right:1.52,left:.61,prop:1.04,toolRoll:-.32},
   {drive:.35,down:1.13,lean:1.42,knee:.71,right:.51,prop:-1.1,toolRoll:.31,twist:.68,step:.52},11/30)
 ],
 mechanic:[
  arc({rBend:1.13,right:.24,prop:.83,lBend:.86,down:.7,knee:.53,twist:-.72},
   {right:1.31,toolRoll:1.32,prop:1.17,left:.74,lean:-.64,look:.85,y:.17,twist:.38},
   {right:.72,toolRoll:.88,left:-.28,prop:1.05,step:.56,lean:.74,down:.46,roll:.12}),
  jump({lean:-.51,left:1.27,right:1.75,prop:1.61,down:.72,knee:.41,look:.83},
   {lean:1.22,down:.91,step:.68,knee:.61,right:.35,prop:-.81},
   {lean:1.04,down:.82,step:.63,right:.44,prop:-.61,y:.06},
   {lean:.24,twist:.41,prop:-.24,left:.44,roll:.13,down:.32},.21),
  jump({down:1.14,knee:.68,twist:-.88,roll:.27,right:.66,prop:.45,left:.87,step:-.47},
   {right:1.73,left:.56,prop:1.8,toolRoll:1.12,y:.17,twist:-.83,lean:-.58},
   {right:2,prop:1.94,left:.93,lean:-.83,y:1.15,step:.82,knee:.54,toolRoll:1.07,twist:-.56},
   {right:.22,prop:-.97,lean:1.44,twist:.82,down:1.29,knee:.79,step:.62,toolRoll:.22,drive:.39},.30)
 ],
 printer:[
  arc({lift:.89,twist:-1.01,lean:-.31,knee:.41,look:.43,step:.42},
   {lift:-.18,reach:1.06,lean:.95,twist:.22,drive:.41,step:.49},
   {lift:-.31,reach:.75,twist:.78,down:.68,knee:.45,lean:1.06,drive:.21,step:.49},
   [frame(.31,{lift:.43,lean:.22,twist:.27,down:.32})],.106),
  arc({lift:.51,twist:.61,down:.52,lean:-.46,roll:.13},
   {lift:.42,reach:1.24,lean:.67,twist:-.48,step:.56,drive:.33,y:.1},
   {lift:.85,reach:.48,lean:-.43,twist:-.77,roll:-.18,drive:-.12,step:.44},
   [frame(.34,{lift:.22,lean:.43,down:.51,step:.21})],.12),
  [frame(-1,{}),frame(-.38,{lift:1.11,down:.83,knee:.51,twist:-.83,look:.67}),
   ...VOLLEYS.seal.flatMap((t,j)=>[frame(t/HZ,{lift:.26+.115*j,reach:1.04,lean:.89,twist:(j-2)*.39,drive:.28,y:.09,
     sway:(j-2)*.06,spring:1,gaze:(2-j)*.14}),
    frame((t+2.4)/HZ,{lift:.86+.075*j,lean:-.44,twist:(j-2)*.31,step:.42,look:.51,y:.13,spring:-.46})]),
   frame(.84,{lift:-.22,down:.59,knee:.39,reach:.43})]
 ],
 lecturer:[
  arc({left:1.02,lBend:.41,right:.69,lift:1.16,prop:.45,pan:-.63,twist:-.64,down:.51,look:.55},
   {left:1.27,right:.48,spread:.94,pan:.02,lean:.81,drive:.26,lift:.45,step:.51},
   {right:.69,left:.72,spread:1.16,lean:-.61,twist:.76,pan:.34,lift:.64,prop:.27,step:.48},
   [frame(.35,{left:.46,pan:.11,down:.45,step:.28})],.11),
  arc({right:1.21,toolRoll:.74,left:.67,lift:.74,prop:.41,pan:.93,twist:1.15,lean:-.41,down:.36},
   {right:.63,toolRoll:-.73,left:1.18,lean:.72,twist:-.31,pan:.07,lift:.56,step:.64},
   {right:.08,left:.81,roll:-.19,twist:-.88,pan:-.82,lean:.91,step:.53,down:.59},
   [frame(.33,{lift:.23,left:.31,pan:-.42,twist:-.32,down:.31})],.11),
  arc({left:1.01,right:1.06,lift:.75,pan:.33,lean:-.59,look:.47,knee:.51,down:.68,step:.44,prop:.49},
   {left:.65,right:.61,lift:.31,lean:.96,drive:.24,prop:-.046,step:.55},
   {lean:-.84,left:.57,right:.82,lift:.67,step:.61,down:.48,look:.44,drive:-.16},
   [frame(.29,{lean:.36,down:.38,knee:.32,step:.28}),frame(.52,{lean:-.17,left:.48,right:.41,lift:.29})],.11)
 ],
 guardian:[
  arc({left:.19,right:1.01,lBend:.47,rBend:.36,twist:.47,down:.67,open:.68},
   {left:1.18,right:.32,lean:.86,open:.99,pan:-.82,step:.58,drive:.25},
   {left:.96,right:-.14,pan:-.56,open:.61,twist:-.75,lean:.93,step:.68,knee:.31}),
  arc({left:.96,right:.87,pan:-.82,open:.39,twist:-1,lean:-.58,down:.81},
   {spread:.85,left:.78,right:.86,open:1,twist:.77,lean:.31,y:.13},
   {spread:1.19,open:.86,twist:1.03,lean:-.24,roll:.16,left:.64,right:.36,step:.55},
   [frame(.39,{twist:-.23,step:.32,open:.47,down:.48})],.12),
  jump({lean:.64,down:1.12,knee:.72,left:.41,right:.65,pan:-.72,open:.81,twist:.56},
   {lean:-.55,left:1.44,right:1.18,spread:.53,step:.67,pan:.25,open:.86},
   {y:.95,lean:-.41,left:1.35,right:1.16,step:.81,knee:.45,open:1.12,look:.72,twist:.58},
   {lean:1.18,drive:.36,down:1.21,knee:.74,step:.61,left:.52,right:.25,pan:-.43,open:1},.3)
 ],
 custodian:[
  arc({pan:-1.37,twist:-1.04,lean:-.39,roll:-.21,right:1.04,down:.42,prop:.56},
   {pan:-.11,twist:.16,plow:1,lean:.91,drive:.41,right:.96},
   {pan:1.35,twist:1.18,roll:.31,plow:1,down:.57,lean:.54,right:.74,toolRoll:1.23},
   [frame(.31,{pan:.34,lean:.71,plow:1.07,down:.57}),frame(.47,{lean:-.31,pan:-.21,plow:.41})],.137),
  jump({down:1.11,twist:-.6,pan:.47,lean:.82,look:.78,plow:.64},
   {lean:-.77,pan:-.31,plow:1,lift:.85,step:.45},
   {y:1.19,lean:-.91,twist:-.38,pan:.47,plow:1.12,roll:-.28,right:1.09},
   {lean:1.22,pan:-.11,plow:.84,down:.88,twist:.43,drive:.33},11/30),
  arc({pan:.65,lean:-.74,twist:.83,right:.37,plow:.18,down:.72},
   {lean:1.17,plow:1.4,pan:0,twist:-.44,drive:.35,right:1.28,step:.63},
   {lean:-.71,plow:1.12,pan:-.37,spread:.87,roll:.16,drive:-.26,y:.17},
   [frame(.32,{lean:.63,plow:1,step:.39,down:.68}),frame(.57,{pan:-.21,twist:.28,lean:.31})],.126)
 ],
 barista:[
  arc({right:.38,left:.62,twist:-.73,down:.64,knee:.35,lBend:.67,rBend:.41,toolRoll:.34},
   {left:.46,right:1.08,twist:.61,lean:.64,drive:.24,step:.61,prop:.38},
   {left:.95,right:.61,spread:.53,lean:.88,roll:.14,drive:.19,step:.58}),
  arc({left:.54,right:.68,spread:1.36,toolRoll:.93,lean:-.37,look:.55,step:.49,twist:-.37},
   {right:.88,left:.88,lean:1.08,spread:-.41,step:.63,drive:.39,rTurn:.36,lTurn:-.36},
   {right:.64,left:.75,lean:.89,spread:-.37,down:.91,knee:.52,twist:.36,roll:.16,step:.63},
   [frame(.34,{spread:.68,right:.17,left:.37,lean:-.21,prop:.53})],.091),
  arc({left:.84,right:.67,lBend:.86,rBend:.63,twist:-1.21,lean:-.41,down:.72},
   {right:.35,left:.41,spread:1.1,lean:.52,twist:.92,prop:.35,y:.17},
   {right:.52,left:.32,spread:.83,twist:1.26,roll:.23,lean:.53,step:.37},
   [frame(.36,{down:.47,lean:.34,twist:.22,step:.41})],.103)
 ],
 broadcaster:[
  arc({left:.63,right:.87,clean:.68,boost:.32,lean:-.33,lBend:.71,down:.59,twist:-.81},
   {right:.78,left:1.11,spread:.81,boost:1,clean:.83,twist:.4,y:.18,drive:.24},
   {left:.84,right:.37,spread:.91,boost:.87,lean:-.42,twist:.77,roll:.17,y:.23},
   [frame(.31,{left:.42,twist:.23,boost:.53,y:.13})],.145),
  arc({left:1.19,right:.83,clean:.41,boost:.33,down:.87,knee:.57,look:.63,spread:.28},
   {left:.64,right:.61,spread:.35,boost:1,lean:1.03,down:.68,drive:.26,step:.44},
   {left:.29,right:.19,spread:1.14,lean:-.47,roll:-.14,twist:-.64,y:.31,boost:.63}),
  arc({right:1.14,left:1.35,clean:.71,boost:.63,lBend:.47,rBend:.39,down:.83,knee:.62,twist:.36,lean:-.52},
   {right:1.1,left:1.04,clean:1,boost:1,spread:.64,y:.21,lean:.28},
   {right:.74,left:.73,clean:.88,boost:.81,spread:1.14,y:.39,roll:.14,twist:-.63,lean:-.31},
   [frame(.35,{left:.73,right:.68,boost:.51,spread:.88,clean:.73,twist:.41,y:.26}),
    frame(.52,{left:.33,right:.28,down:.47,lean:.31})],.13)
 ]
};
// Firmly plant the legs before a heavy blow. The second key on a
// travelling strike lands with the six simulation steps of the pounce.
const accent={
 stapler:[arc({lean:.84,twist:-.21,prop:-.17,right:.36,left:.51,lBend:.19,rBend:.16,down:.48,step:.46,drive:.08},
  {lean:.81,right:.29,left:.6,fire:1.21,drive:.26,prop:-.16,down:.29},
  {lean:-1.52,twist:.24,prop:.63,lBend:.45,rBend:.42,left:.78,fire:1.13,drive:-.45,down:.37,roll:.12},
  [frame(.19,{lean:-.49,prop:.46,left:.47,rBend:.29,drive:-.24,down:.55,fire:.76}),
   frame(.37,{lean:.42,down:.49,step:.29,drive:.11,left:.11,right:.41,prop:-.13})],.08,.21)],
 archer:[arc({left:.97,right:-.68,rBend:1.31,lTurn:.32,rTurn:-.98,twist:-1.09,lean:-.42,lift:.74,step:.48,roll:-.21,drive:-.19},
  {left:.9,right:.72,lift:.65,twist:-.46,lean:.51,drive:.23,step:.5,toolRoll:-.12},
  {left:.74,right:.05,rTurn:.79,twist:.16,lift:.31,spread:.56,roll:.19},
  [frame(VOLLEYS.nock[1]/HZ,{left:.89,right:.6,lift:.61,twist:-.31,lean:.37,toolRoll:.26}),
   frame(.104,{left:.69,right:.17,rTurn:.73,twist:.13,roll:-.16,lift:.3}),
   frame(VOLLEYS.nock[2]/HZ,{left:.92,right:.71,lift:.67,twist:-.33,drive:.26,step:.54,toolRoll:-.19}),
   frame(.238,{twist:.62,spread:.75,lift:.25,left:.59,right:.35,y:.12,roll:.16})],.039)],
 courier:[arc({left:.48,right:-.76,twist:-1.05,knee:.73,lean:-.59,toolRoll:-.55,prop:-.71,rBend:.81,drive:-.24},
  {right:1.05,prop:.31,twist:.94,step:.79,drive:.61,lean:1.13,spread:.11,toolRoll:.26},
  {right:.69,toolRoll:-1.29,left:-.38,prop:.51,twist:1.24,knee:.72,lean:.94,roll:.22,y:.18},
  [frame(.27,{right:.25,toolRoll:-.71,twist:.52,left:.39,lean:.33,knee:.37,down:.72})],.106)],
 mechanic:[arc({lean:-.42,twist:-1.47,roll:-.31,right:.92,rTurn:.86,prop:1.33,left:.47,lBend:.66,knee:.75,down:.71,step:-.43},
  {twist:-.81,knee:.22,left:.53,right:1.38,toolRoll:1.41,prop:1.32,lean:-.61,step:.42},
  {twist:.27,right:.81,left:.61,prop:.14,toolRoll:1.51,lean:.67,drive:.25},
  [frame(.2,{twist:1.16,lean:1.25,step:.63,prop:-.61,toolRoll:-1.29,spread:.83,drive:.36,down:.76,roll:.39}),
   frame(.36,{twist:1.46,right:.73,toolRoll:-1.15,prop:-.23,lean:.78,roll:.21,down:.66})],.124)],
 guardian:[jump({left:1.11,right:.74,down:.97,twist:-.92,pan:-.79,open:.12,lean:.42,knee:.78},
  {left:1.17,right:.61,open:.14,lean:-.57,pan:-.53,twist:-.63,step:.47},
  {left:1.43,right:.74,pan:.45,lean:.13,twist:.42,open:.71,y:.35,knee:.45,step:.71},
  {left:.56,right:.38,open:.93,twist:.97,pan:.52,down:1.24,drive:.47,lean:1.05,roll:.12,knee:.69},.2)],
 barista:[jump({right:.91,left:.63,lBend:.78,rBend:.63,down:1.09,knee:.83,toolRoll:.44,prop:.94,lean:.33},
  {right:1.35,left:1.1,spread:.51,lean:-.71,prop:.99,step:.45},
  {right:1.49,left:1.13,lean:-.62,prop:.94,toolRoll:.53,y:.48,step:.62,knee:.52,look:.61},
  {right:.26,left:.11,prop:-1.13,spread:.22,lean:1.33,down:1.29,step:.68,drive:.48,twist:.39,toolRoll:-.37},.2)],
 custodian:[
  arc({lean:-.56,plow:.34,pan:.53,twist:-.53,right:.76,down:.62},
   {plow:1.18,lean:.7,drive:.25,pan:0,step:.43,right:.41},
   {plow:1.54,drive:.42,lean:1.21,down:.41,twist:.21,right:.87},
   [frame(.34,{lean:-.63,right:.37,left:.32,down:.56,drive:-.28,plow:.72})],.2),
  arc({lean:-.21,twist:-.5,plow:.74,pan:-.31,down:.46,right:.9},
   {plow:1.19,lean:.82,down:.31,drive:.22,right:.65,step:.44},
   {plow:1.48,drive:.31,lean:.92,twist:.14,down:.35},
   [frame(.27,{pan:-.21,lean:-.95,plow:.63,twist:-.86,right:1.69,prop:1.51,lift:.85,down:.16}),
    frame(10/30,{lean:1.27,twist:.64,plow:1.43,drive:.51,prop:-.81,right:.32,down:1,roll:.21}),
    frame(.49,{lean:.63,twist:.38,plow:.86,prop:-.39,down:.59})],.159),
  skill.custodian[1],
  skill.custodian[2]
 ]
};
// Non-charged recovery and ignition do not launch the vehicle.
skill.custodian[1]=arc({twist:.61,down:.44,roll:.23,pan:.72,right:.45,plow:.16},
 {lean:-.42,spread:1.04,pan:-.59,plow:.33,right:.94,lift:.34},
 {lean:.21,twist:-.55,roll:-.14,spread:.67,plow:.47,down:.21},[frame(.35,{lean:.52,plow:.18})],.13);
skill.custodian[2]=arc({lean:.89,twist:-.22,down:.72,rBend:.37,lBend:.51,plow:.26},
 {lean:-.78,right:1.16,pan:.42,prop:1.4,toolRoll:.73,plow:.49,step:.42},
 {lean:-.53,spread:.61,twist:.54,roll:.16,prop:.88,down:.56,right:1.03,left:.82},
 [frame(.36,{lean:.71,plow:.38,pan:-.42,down:.61,right:.64})],.17);
const ready={
 printer:{left:1.24,right:1.24,lift:.13},lecturer:{left:.68,right:.87,spread:.22,lift:.29},
 stapler:{right:1.11,left:.94,rTurn:.21,lTurn:-.19,lean:.24},
 archer:{left:.79,right:.86,lift:.26},courier:{left:.37,right:.98},
 mechanic:{left:.65,right:.65,lean:.18},barista:{left:.77,right:.82,rBend:.27,lBend:.12,spread:.094},
 broadcaster:{left:.57,right:.82,spread:.13,y:.06},guardian:{left:.54,right:.68},custodian:{left:.62,right:.62}
};
export const stance={
 belt:{down:.61,knee:.43,step:.48,lean:.26,left:.17},
 spin:{spread:1.06,left:.37,right:.35,down:.24},orbit:{open:.46,pan:-.21},
 overdrive:{lean:.26,spread:.17,toolRoll:.46},redline:{lean:.35,spread:.22,toolRoll:.66},
 show:{left:.58,right:.54,lean:.36,knee:.44,down:.31,step:.47,lift:.21},
 dream:{clean:.37,boost:.29,y:.13},charge:{plow:.84,lean:.59},fleet:{plow:.5},
 fan:{left:.31,lift:.26,twist:-.24},knock:{right:.48,twist:-.41,knee:.16,step:.31},
 haste:{lean:.12}
};
function compile(keys,def){
 // A compact row per key. All renderers interpolate the same keyed poses,
 // stretched only by authoritative attack speed and recast duration.
 const active=channels.filter(c=>keys.some(([,pose])=>c in pose));
 const rows=keys.concat([[def.recovery,{}]]).map(([time,pose])=>{
  for(const c in pose)if(!channels.includes(c))throw Error('Unknown channel '+c);
  return [time<0?time:+(time/def.recovery).toFixed(6),...active.map(c=>+(pose[c]||0).toFixed(5))];
 });
 if(rows.some(([t],i)=>!Number.isFinite(t)||(i&&t<=rows[i-1][0]))||!rows.some(([t])=>t===0))
  throw Error('Check keys for '+def.name);
 return {wind:def.wind,recovery:def.recovery,active,rows};
}
// Shoulder, grip and weight shift do not stop on the same frame. Each cell
// is the last loaded pose, release, secondary movement and carried recovery.
// 'spring' drives a real attachment (reel, receipt, lever, valve...) on the
// rig. 'gaze' is a separate head turn so the eyes can lead the next act.
const pass=(draw,release,echo,rest)=>({draw,release,echo,rest});
const secondary={
 stapler:[
  pass({lBend:.25,sway:-.1,look:.23},{lTurn:.21,fire:.16},{prop:.17,spring:1,drive:-.08},{rBend:.56,left:.45,prop:-.25,spring:-.34,look:-.33}),
  pass({rBend:.46,prop:.65,gaze:.36},{rTurn:-.48,spread:.26},{spring:-.66,roll:-.14},{right:.47,twist:-.36,step:-.24,lean:.35,fire:.3}),
  pass({lTurn:-.71,sway:-.16,gaze:.27},{rTurn:-.6,toolRoll:.58},{lTurn:.47,spring:.66,look:.25},{left:.31,lBend:.81,sway:.13,twist:-.45,lean:.21}),
  pass({sway:.12,lift:.32,look:-.41},{lTurn:-.25,rTurn:.25},{spread:.34,spring:-.55},{step:.44,fire:.49,down:.29,left:.48,rBend:.34,prop:-.19,lean:.37,spring:.43})
 ],
 archer:[
  pass({lTurn:.22,rTurn:-.18,look:.32,spring:-1},{lBend:-.08,spring:1},{sway:.14,spring:-.44},{right:-.48,rBend:.69,twist:-.35,lift:.31,spring:.17}),
  pass({lBend:.42,spring:-.53},{rTurn:.42,lTurn:-.42,spring:.62},{lean:-.26,gaze:-.41},{lift:.51,twist:-.46,spread:.35,right:.44,look:.16}),
  pass({drive:-.15,spring:-.68,look:.29},{spring:.82,lTurn:-.31},{rBend:.52,roll:.14},{lean:.51,twist:-.31,step:.36,look:-.52,rTurn:.34}),
  pass({sway:-.2,gaze:.44,spring:-1.32},{spring:1,look:.31},{right:-.28,rTurn:.52,spring:-.56},{right:.57,rBend:.42,lift:.33,step:.41,twist:-.44,down:.26})
 ],
 courier:[
  pass({sway:-.21,lBend:.45,gaze:.39},{spring:.73},{sway:.09,look:.27},{spring:-.41,twist:-.44,toolRoll:.38,drive:-.15,step:-.21}),
  pass({drive:-.18,spring:-.41},{gaze:-.23,spring:.94},{sway:-.17,spring:1.05},{look:.37,rBend:.47,toolRoll:-.48,twist:.7,step:.37,knee:.29}),
  pass({drive:-.07,look:.27},{},{},{step:.25,rBend:.48,look:.3,toolRoll:.33}),
  pass({sway:-.22,gaze:.53},{spring:.71},{lBend:.83,sway:-.14},{lean:.55,twist:-.62,down:.36,knee:.4,spring:-.71,rBend:.57,step:.38})
 ],
 mechanic:[
  pass({lTurn:-.38,sway:-.16,look:.37},{spring:.9,rBend:.13},{sway:.21,toolRoll:-.34},{prop:.67,twist:-.29,rBend:.57,lBend:.29,spring:-.39}),
  pass({prop:.29,drive:-.21},{spring:1,look:.25},{rBend:.43,sway:.17},{right:.68,prop:.74,toolRoll:.68,lean:-.44,step:.62,spring:-.28}),
  pass({step:-.64,y:.28,lTurn:-.43,drive:-.16},{spring:1.2,down:.28},{sway:.16,prop:-.43},{lean:-.49,rBend:.41,toolRoll:.77,spread:.48,step:.38,spring:-.44}),
  pass({drive:-.23,look:.78},{lTurn:-.55},{rTurn:.45,spring:-.61},{lean:.53,knee:.37,step:.53,down:.37,twist:.67,right:.31,prop:-.33,spring:.54})
 ],
 printer:[
  pass({sway:-.12,gaze:.25},{spring:1},{look:-.24},{lean:-.43,lift:.41,twist:-.31,look:.28,spring:-.49}),
  pass({drive:-.24,lift:.16,spring:-.61},{spring:1.12,look:.44},{sway:.14,gaze:-.38},{reach:.81,drive:.21,lean:.56,down:.52,step:.42,lift:-.19,spring:-.53}),
  pass({gaze:-.49,step:-.28},{roll:-.21,spring:1},{sway:-.21},{reach:.37,twist:.58,lift:.61,step:.22,gaze:-.37,spring:.32}),
  pass({gaze:.43,drive:-.17},{},{},{lift:.37,twist:.34,look:.37,spring:-.36})
 ],
 lecturer:[
  pass({rBend:.35,spring:-.33},{spring:.8},{lTurn:-.37,sway:-.11},{pan:.38,lift:.32,twist:.28,spring:-.27}),
  pass({lTurn:-.56,rTurn:.42,drive:-.19},{spring:1,roll:.11},{rTurn:-.48,look:.47},{spread:.67,twist:-.32,left:.29,right:.31,lean:.36,lift:.24,spring:-.38}),
  pass({sway:.19,lBend:.52,gaze:-.48},{spring:-.81,rTurn:-.56},{sway:-.18,pan:-.24},{right:.59,pan:.62,twist:.42,roll:.16,spring:.62}),
  pass({drive:-.23,gaze:-.34,spring:-.79},{spring:1.22,look:.27},{lBend:.34,spring:-.46},{step:.19,left:.23,rBend:.29,lean:.22,spring:.32})
 ],
 guardian:[
  pass({sway:-.19,open:.43,gaze:-.37},{drive:.08,spring:1},{open:.29},{pan:-.48,open:.57,twist:.44,step:-.31,spring:-.46}),
  pass({rBend:.47,lTurn:-.31},{spring:.67,roll:-.16},{sway:.15},{pan:-.84,open:.59,left:.45,lean:.46,step:.47,spring:-.38}),
  pass({lBend:.47,rBend:.32,gaze:.58},{spring:-.63},{pan:.49,spring:.83},{twist:-.55,spread:.67,open:.21,knee:.29,right:.31,spring:-.42}),
  pass({drive:-.22,look:.71},{spring:.51},{rBend:.49,lTurn:-.42},{step:.49,down:.57,pan:.44,knee:.41,lean:.55,open:.87,spring:-.71})
 ],
 custodian:[
  pass({sway:-.16,gaze:.53},{spring:.86},{rTurn:-.31},{twist:-.39,right:.49,pan:-.38,spring:-.42}),
  pass({sway:-.21,gaze:.56},{rTurn:-.47,spring:.76},{drive:.16,spring:1},{pan:-.38,twist:-.52,prop:.34,lBend:.28,spring:-.32}),
  pass({rBend:.46,gaze:-.47},{spring:.51},{roll:-.13},{right:.44,plow:.62,twist:.33,pan:.43,lean:-.4,spring:-.64}),
  pass({look:.58,lTurn:-.41},{spring:1.04},{sway:.13,rBend:.41},{plow:.64,down:.38,lean:.51,left:.47,look:.27,roll:-.12,spring:-.42})
 ],
 barista:[
  pass({sway:-.18,lTurn:-.31,gaze:.47},{spring:.93,rTurn:.35},{step:.13},{spread:.36,twist:-.48,toolRoll:-.46,rBend:.47,spring:-.54}),
  pass({look:-.46,rTurn:.64},{spring:1,spread:.29},{rBend:.43},{left:.58,lean:.43,rBend:.54,step:.39,prop:.61,spring:-.37}),
  pass({drive:-.17,rTurn:-.57,lTurn:.57},{spring:1.15,look:.36},{sway:.14},{rBend:.52,lBend:.52,spread:-.19,down:.37,reach:.42,spring:-.43}),
  pass({sway:-.16,gaze:.54},{spring:.86},{rTurn:-.24},{roll:-.19,left:.29,right:.28,knee:.41,spring:-.64})
 ],
 broadcaster:[
  pass({drive:-.19,gaze:.38},{spring:.75},{lTurn:-.57},{right:.36,lBend:.52,boost:.44,twist:-.37,spring:-.28}),
  pass({rTurn:.54,step:-.22},{spring:.89,lTurn:-.39},{sway:.16},{spread:.56,lean:.33,boost:.43,twist:-.61,left:.47,spring:-.36}),
  pass({lBend:.57,rBend:.62,down:.27},{spring:-.81,look:.26},{y:.1,twist:.22},{boost:.65,left:.39,right:.54,step:.32,clean:.31,spring:.65}),
  pass({lean:-.42,drive:-.18},{spring:1,look:.41},{sway:.13},{spread:.96,y:.19,left:.4,right:.47,boost:.61,clean:.69,spring:-.65})
 ]
};
const lateral=new Set(['sway','roll','gaze','twist','pan','toolRoll']);
function articulate(id,slot,keys,def,side=1,powered=false){
 const motion=secondary[id][slot];
 const phase=(p,part,gain=1)=>{
  const result={...p};
  for(const [k,x] of Object.entries(part))result[k]=(result[k]||0)+x*gain*(lateral.has(k)?side:1);
  return result;
 };
 const curve=keys.map(([t,p])=>[t,{...p}]);
 const at=curve.findIndex(([t])=>t===0);
 const apply=(i,part,n)=>curve[i][1]=phase(curve[i][1],part,n);
 apply(at-1,motion.draw);
 apply(at,motion.release);
 apply(at+1,motion.echo);
 // The head finds the target first, while the shoulders are still loading.
 if(at>1)apply(at-2,{gaze:(motion.draw.gaze||.24)*.97,sway:(motion.draw.sway||0)*.77});
 if((id==='courier'&&slot===2)||(id==='printer'&&slot===3)){
  // All five hand accents are authored in the same ticks as their hits.
 }else if(powered&&id==='archer'){
  for(const [t,p] of curve)if(t>0&&t<.15)p.spring=VOLLEYS.nock.some(q=>Math.abs(q/HZ-t)<1e-6)?.86:-.51;
 }else{
  // Hold the point of maximum compression for a frame before rebounding.
  // On a dive this is the *landing*, never the take-off key.
  const leap=slot===3&&['courier','mechanic','guardian'].includes(id)||powered&&(id==='custodian'&&slot===2||!slot&&['guardian','barista'].includes(id));
  const i=leap?at+3:at;
  const [t]=curve[i];
  const dt=curve[i+1][0]-t;
  if(leap)apply(i,{spring:1.23,gaze:.2,roll:.085});
  if(dt>.054){
   const press=scale(curve[i][1],.98);
   if(leap)press.down+=.08;
   curve.splice(i+1,0,frame(t+Math.min(1.05/HZ,.43*dt),press));
  }
 }
 // A secondary hand or mechanism finishes before the feet return to rest.
 const [t,p]=curve.at(-1),remaining=def.recovery-t;
 if(remaining>2.5/HZ){
  const rest=phase(scale(p,.29),motion.rest,powered?1.12:1);
  curve.push(frame(t+remaining*.39,rest));
  if(remaining>7/HZ)curve.push(frame(t+remaining*.74,{...scale(rest,.32),spring:-(rest.spring||0)*.24,look:.086}));
 }
 return compile(curve,def);
}

export const scores=Object.fromEntries(Object.entries(KITS).map(([id,h])=>[id,{ready:ready[id],
 accents:(accent[id]||[]).map((keys,slot)=>articulate(id,slot,keys,slot?h.skills[KEYS[slot-1]]:
  {...h.attack,recovery:id==='archer'?h.attack.recovery:19/HZ},1,true)),tracks:[
 ...[1,-1,1].map((side,i)=>articulate(id,0,basic[id](side,i===2),h.attack,side)),
 ...KEYS.map((key,i)=>articulate(id,i+1,skill[id][i],h.skills[key]))
]}]));
export function sample(track,age,wind=track.wind,recovery=track.recovery){
 const value={};
 if(age<0||age>=wind+recovery)return value;
 const x=age<wind?age/wind-1:(age-wind)/recovery;
 let i=1;
 const {active,rows}=track;
 while(i<rows.length-1&&x>rows[i][0])i++;
 const a=rows[i-1],b=rows[i],u=(x-a[0])/(b[0]-a[0]);
 // Leave the drawn pose fast, linger on the impact. No overshoot between
 // keys (two hands must stay on the stamp even during a speed buff).
 const f=b[0]===0?u*u*(1.93-.93*u):u*u*(3-2*u);
 for(let j=0;j<active.length;j++)value[active[j]]=a[j+1]+(b[j+1]-a[j+1])*f;
 return value;
}
function add(a,b,gain=1){for(const k in b)a[k]+=gain*b[k]}
export function perform(a,rig,id,time,act,g,stacks,run,hit,stunned,current){
 const score=scores[id];
 a.spring=a.gaze=a.step=a.drive=a.sway=0;a.left=a.right=0;
 add(a,score.ready);
 const active=act&&act.slot>=0&&act.slot<=3;
 const index=active?(act.slot?act.slot+2:Math.max(0,(act.combo||1)-1)):-1;
 const track=(act?.accent&&score.accents[act.slot])||score.tracks[index],age=active?time-act.start/30:99;
 const wind=active?(act.until-act.start)/30:0,recovery=active?act.recovery/30:0;
 const state=track?sample(track,age,wind,recovery):{};
 // One short crossfade only across a new command. Do not carry poses over a
 // teleport, a life change or a timeline seek.
 const serial=active?act.start:-1;
 if(rig.clip!==serial){
  rig.outgoing=rig.offsets;rig.clip=serial;rig.change=time;
 }
 // Keep a 3-tick buff or a fast basic readable even when it interrupts
 // another gesture. No residual previous pose at the new release.
 const q=(time-rig.change)/(active?Math.min(.092,.48*wind):.092);
 if(q>=0&&q<1&&rig.outgoing&&time-rig.performedAt<.1&&time>=rig.performedAt){
  const fade=(1-q)**2;
  for(const k in rig.outgoing)state[k]=(state[k]||0)*(1-fade)+rig.outgoing[k]*fade;
 }
 rig.performedAt=time;rig.offsets=state;
 add(a,state);
 if(stance[current])add(a,stance[current]);
 if(id==='barista'&&g.spin){
  const turn=(time-g.spin.start/30)*Math.PI*2;
  // During the spin a punch still brings the leading cup forward.
  const close=active&&act.slot!==3&&age>=0&&age<wind+recovery?
    Math.min(1,age/.08,(wind+recovery-age)/.16):0;
  a.spread-=close*.88;a.drive+=.17*close;
  a.yaw-=turn;a.roll+=.093*Math.sin(turn);
 }
 if(id==='lecturer'&&g.show){
  const pulse=Math.sin((time-g.show.start/HZ)*Math.PI*8);
  a.lean+=.16*pulse;a.spring+=.37*pulse;a.lift+=.07*pulse;
 }
 if(id==='mechanic')a.fill=stacks*.5;
 if(id==='barista')a.prop+=.08*Math.sin(time*5);
 if(id==='broadcaster')a.y+=.05*Math.sin(9.1*time);
 if(id==='lecturer')a.pan+=.07*Math.sin(time*2.1);
 // Preserve footwork and recoil through a confirmed shot. Running settles
 // the weight shift but does not erase the arms or prop motion.
 if(id==='custodian'){a.lean-=.14*run;run=0}
 a.run=run;a.step*=1-run*.88;a.drive*=1-.63*run;
 a.lean+=.24*run-.17*hit;a.knee+=.1*run;
 a.down+=.29*hit+(stunned?.22:0);
 a.roll+=.105*hit+.026*Math.sin(time*3)+(stunned?.17:0);
 a.look-=.18*hit;
}
