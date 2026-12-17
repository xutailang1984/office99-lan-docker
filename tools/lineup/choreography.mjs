// Original local-space performance tracks for both renderers. Negative keys
// cover anticipation (-1 to 0). Positive keys use seconds after the release.
// Body and prop reach their accent independently. Do not change combat time.
import {KITS,KEYS} from '../../server/moba/kits.mjs';
export const channels=['lean','twist','roll','down','knee','left','right','spread','lTurn','rTurn','lBend','rBend','prop','toolRoll',
 'pan','lift','reach','fire','clean','boost','open','plow','y','look','step','drive','sway'];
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
const skill={
 printer:[
  arc({lift:.98,lean:-.52,down:.55,look:.8,step:.32,drive:-.11},
   {lift:-.44,reach:.66,lean:1.22,down:.91,knee:.48,drive:.34,step:.5},
   {lift:-.48,reach:.78,lean:.95,down:1.16,knee:.56,drive:.29,step:.45},
   [frame(.22,{lift:.42,look:.26,step:.23,twist:.22})],.072),
  arc({lift:.41,reach:-.26,lean:-.67,twist:-.89,drive:-.24,down:.43,step:-.27},
   {lift:.24,reach:1,lean:.84,twist:.48,step:.56,drive:.38,roll:.08},
   {lift:.13,reach:.86,lean:.73,twist:.84,down:.53,knee:.33,drive:.31,step:.49},
   [frame(.27,{lift:.32,lean:-.34,twist:.47,down:.23,step:.26})],.1),
  [frame(-1,{}),frame(-.79,{lift:.26,reach:-.1,lean:.22,down:.81,knee:.62,step:.26}),
   frame(-.46,{lift:1.27,lean:-.87,look:1.04,twist:-.43,y:.31,step:.26,knee:.33,drive:-.19}),
   frame(-.24,{lift:1.25,lean:-.8,look:.92,y:.41,knee:.48,step:.39,drive:-.11}),
   frame(0,{lift:-.57,reach:.95,lean:1.29,down:1.02,knee:.75,step:.57,drive:.4}),
   frame(.08,{lift:-.54,reach:.79,lean:1.26,down:1.34,knee:.71,step:.55,drive:.32,look:-.49}),
   frame(.2,{lift:.39,reach:.16,twist:.33,lean:.11,down:.47,step:.4}),
   frame(.32,{lift:.57,twist:.23,lean:-.17,step:.32,look:.4}),
   frame(.4,{lift:-.23,reach:.76,lean:.68,down:.52,step:.33,drive:.19}),
   frame(.58,{lift:.26,lean:.18,step:.22})]
 ],
 lecturer:[
  arc({lift:.48,pan:-.77,left:1.17,right:.66,lBend:.42,twist:-.66,lean:-.24,step:-.17},
   {lift:.79,left:1.09,right:.83,spread:.75,pan:.12,lean:.64,step:.42,drive:.22},
   {lift:.81,left:.67,right:.46,spread:.91,pan:.24,twist:.44,down:.57,step:.37},
   [frame(.37,{lift:.27,pan:.14,spread:.42,prop:.26,right:.37})]),
  arc({left:.49,right:.83,lift:.47,pan:-1.16,twist:-.71,roll:-.12,toolRoll:-.88,drive:-.18},
   {left:.76,right:.56,pan:.18,twist:.58,lift:.58,lean:.72,drive:.22,step:.36},
   {left:.97,right:-.12,pan:1.2,lift:.33,twist:.88,roll:.16,down:.47,step:.36},
   [frame(.33,{left:.34,twist:.39,pan:.49,knee:.34})],.13),
  [frame(-1,{}),frame(-.68,{lift:.31,pan:-.45,twist:-.34,left:.29,right:.5,down:.73,knee:.5}),
   frame(-.31,{lift:.92,prop:.36,left:1.43,right:.92,spread:.53,look:.89,lean:-.67,y:.17}),
   ...Array.from({length:5},(_,i)=>[
    frame(.3*i,{lift:.78,prop:-.13,left:1.1,right:.83,spread:.19,pan:0,lean:.75,down:.58,step:.39,drive:.24}),
    frame(.3*i+.087,{lift:.57,prop:.26,pan:i%2?.16:-.16,twist:i%2?.24:-.24,left:.68,right:.55,spread:.46,lean:-.29,step:.31,down:.31,drive:-.1}),
    frame(.3*i+.21,{lift:.82,left:1.1,right:.44,prop:.09,spread:.36,lean:.32,down:.53,step:.33})
   ]).flat(),frame(1.61,{pan:.46,lift:.31,left:.35,right:.27,spread:.45,twist:.32,step:.23})]
 ],
 stapler:[
  arc({right:-.64,left:.81,lBend:.7,toolRoll:-.84,prop:-.46,twist:.7,down:.57,knee:.38},
   {right:.41,left:.49,prop:-.53,spread:.45,lean:1.07,down:1,knee:.79,step:.37,drive:.22},
   {right:-.1,left:.12,spread:.73,prop:-.28,lean:.81,down:.91,step:.41},
   [frame(.34,{right:.34,left:.35,down:.41,twist:-.17,prop:.12,step:.28})]),
  arc({left:-.31,right:.22,rBend:.7,twist:.73,prop:.43,down:.83},
   {left:.83,right:.57,spread:.37,prop:-.25,lean:.48,drive:.19,step:.43},
   {left:.37,right:-.57,twist:-.95,roll:-.25,lean:-.61,prop:.44,step:-.51,knee:.49,drive:-.32,sway:-.18},
   [frame(.29,{twist:-.46,right:.13,prop:.16,lean:.35,down:.47,step:-.27})],.14),
  [frame(-1,{}),frame(-.72,{lean:-.46,twist:.73,toolRoll:.87,prop:.69,right:.83,left:.16,step:-.22}),
   frame(-.37,{right:.49,left:.56,prop:.63,down:.51,rBend:.31,twist:.26,knee:.28,drive:-.08}),
   frame(0,{right:.23,left:.46,lean:.74,prop:-.13,down:.79,knee:.62,step:.43,drive:.19}),
   frame(.11,{right:.03,left:.56,lean:.14,prop:.18,down:.64,knee:.49,step:.41}),
   frame(.31,{left:.36,right:.19,lean:.44,down:.43,step:.32}),frame(.6,{lean:.33,left:.2,step:.19})]
 ],
 archer:[
  arc({left:.84,right:.14,twist:.93,roll:.16,toolRoll:.66,prop:.36,lift:.54,down:.42,step:-.25,sway:.17},
   {left:.33,right:.92,twist:-.46,prop:-.21,lift:.43,lean:.75,step:.44,drive:.28},
   {left:-.24,right:1.12,spread:.47,twist:-.98,lean:.48,roll:-.23,drive:.31,step:.51},
   [frame(.28,{left:.12,right:.29,down:.44,knee:.39,twist:-.3})],.11),
  [frame(-1,{}),frame(-.45,{down:1.14,knee:.6,twist:-.51,right:-.42,left:.68,lean:.83,roll:.2,sway:.19}),
   frame(0,{knee:.92,y:.09,lean:.73,right:.27,left:1,spread:.46,twist:-.42,roll:-.19}),
   frame(.112,{y:.93,knee:1.24,twist:.91,roll:-.56,spread:.71,right:1.22,left:.53,toolRoll:.97,lift:.62}),
   frame(.234,{down:1.12,knee:.84,lean:.68,twist:1.19,roll:-.23,right:.32,lift:.31,step:.42}),
   frame(.31,{down:.65,knee:.56,twist:.79,right:.42,look:.39,step:.31})],
  [frame(-1,{}),frame(-.84,{left:.51,right:.74,twist:.46,down:.51,prop:.52,toolRoll:.34,lift:.48}),
   frame(-.51,{left:1,right:-.47,rTurn:-.76,lTurn:.39,rBend:1.23,lift:.67,prop:.46,twist:-.91,lean:-.43,step:.57,drive:-.18}),
   frame(-.16,{left:.83,right:-.7,rTurn:-.92,lTurn:.22,rBend:1.37,prop:.11,twist:-1.12,lean:-.51,lift:.57,step:.68,down:.37,drive:-.27}),
   frame(0,{right:.73,left:.88,lift:.59,prop:.03,lean:.6,step:.61,twist:-.45,drive:.33}),
   frame(.106,{y:.24,right:.19,left:.81,knee:.35,twist:.87,rTurn:.79,spread:.73,lift:.49,toolRoll:.72,roll:.21}),
   frame(.31,{right:.38,left:.61,twist:.63,roll:.16,down:.7,knee:.46,step:.47,toolRoll:.58}),
   frame(.58,{right:.21,lift:.23,twist:-.21,left:.28,lean:-.14,step:.18})]
 ],
 courier:[
  arc({lean:.67,twist:-.72,down:.98,knee:.73,left:.72,right:-.72,toolRoll:.92,drive:-.2},
   {lean:1.1,left:.66,right:-.87,twist:-.49,roll:.13,step:.5,drive:.22,toolRoll:.82},
   {lean:1.22,left:-.6,right:.79,twist:.84,spread:.44,roll:-.16,step:-.46,knee:.48,y:.18,drive:.21,prop:.28},
   [frame(.24,{right:.63,left:.28,knee:.56,step:-.31,down:.86,lean:.49,twist:.83,toolRoll:-.54})],.125),
  [frame(-1,{}),frame(-.36,{right:-.61,left:1.09,twist:-.86,down:.59,knee:.41,prop:.55,drive:-.16}),
   frame(0,{right:.77,left:-.31,twist:.79,step:.54,prop:.14,drive:.36,lean:.87}),
   frame(.071,{rBend:.83,right:.15,left:.64,twist:.14,prop:.42,roll:-.11,step:.42,down:.64}),
   frame(4/30,{right:-.39,left:1.29,twist:-.98,spread:.17,lean:1.1,drive:.41,step:.57,toolRoll:-1.1}),
   frame(.25,{left:1.09,right:-.49,twist:-1.13,roll:.16,step:.42,knee:.42,down:.59,drive:.23}),
   frame(.39,{left:.46,right:.24,twist:.23,prop:-.33,down:.25})],
  [frame(-1,{}),frame(-.58,{lean:.88,twist:.53,left:.79,right:.33,rBend:.97,lBend:.44,knee:.93,down:1.21,step:-.35,drive:-.19}),
   frame(-.24,{left:1.31,right:1.22,prop:1.24,toolRoll:.49,twist:-.58,lean:-.52,step:.37,look:.68}),
   frame(0,{right:1.37,left:1.15,twist:-.77,lean:-.44,prop:.94,knee:1.14,spread:.46,y:.31,look:.42}),
   frame(.119,{y:1.17,twist:-.18,lean:.42,knee:1.03,step:.51,left:.37,right:1.03,prop:.61,roll:-.24}),
   frame(7/30,{down:1.31,knee:.88,step:.63,twist:1.15,lean:1.15,prop:-.87,right:.07,left:-.49,toolRoll:-.78,drive:.39}),
   frame(.34,{right:.41,left:-.27,twist:1.24,down:1,knee:.73,drive:.26,step:.61,lean:.72}),
   frame(.56,{right:.33,left:.35,twist:.37,lean:-.08,down:.36,step:.27})]
 ],
 mechanic:[
  [frame(-1,{}),frame(-.34,{right:.45,prop:.17,toolRoll:1.37,twist:-1.04,roll:-.19,drive:-.12,step:-.39,down:.46}),
   frame(0,{right:.92,prop:-.18,toolRoll:.39,twist:.73,lean:.77,step:.49,drive:.29}),
   frame(.11,{right:1.19,left:-.3,twist:1.21,toolRoll:-1.24,prop:.49,roll:.21,step:.37}),
   frame(.21,{right:1.52,left:.68,twist:.88,toolRoll:-.53,prop:1.09,lean:-.65,drive:-.12}),
   frame(.3,{right:.62,left:.24,twist:-.82,toolRoll:.38,prop:-.72,lean:1.07,drive:.39,step:.51,down:.79}),
   frame(.38,{right:.12,prop:-.79,toolRoll:.62,twist:-1.02,lean:.86,knee:.56,down:.88,step:.38}),
   frame(.55,{right:.43,twist:-.21,lean:.08,prop:.26,down:.22})],
  arc({right:.45,left:-.16,twist:.5,roll:-.25,lean:.68,down:.88,knee:.73,drive:-.19},
   {right:-.76,left:.81,twist:.85,lean:1.15,drive:.28,step:.56,prop:-.38},
   {y:.58,knee:1.12,step:.33,roll:-.44,right:-.6,left:1.18,lean:.89,pan:.6,toolRoll:1.2},
   [frame(.24,{knee:.79,step:-.41,down:.93,roll:-.31,lean:.44,twist:-.67,right:.51,prop:.48}),
    frame(.37,{twist:-.58,down:.37,right:.48,toolRoll:.48})],.112),
  arc({right:1.18,left:1.13,rBend:.72,twist:-.73,prop:.94,toolRoll:1.32,lean:-.52,down:.93,knee:.54,step:.38,drive:-.19},
   {right:.84,left:.58,spread:.19,lean:1.12,twist:.34,prop:0,toolRoll:1.42,step:.6,drive:.39},
   {right:.77,left:.76,lean:-.76,twist:-.35,prop:.25,toolRoll:1.49,step:.56,drive:-.34,down:.72},
   [frame(.33,{right:.61,left:.4,twist:.58,lean:.46,prop:.14,toolRoll:1.16,step:.46,down:.56}),
    frame(.65,{right:.24,prop:.47,twist:.23,down:.32,step:.31})],.12)
 ],
 guardian:[
  arc({down:1.05,knee:.77,lean:.69,twist:-.43,left:.78,right:.21,lBend:.83,pan:-.79,step:-.31,drive:-.21},
   {down:.62,lean:1.16,twist:-.63,left:.91,right:-.34,pan:-.96,step:.52,drive:.26},
   {down:.46,lean:1.25,twist:-.49,left:1.07,right:-.17,pan:-.85,step:.61,drive:.32,open:.31},
   [frame(.29,{lean:.45,twist:.24,left:.82,right:.43,pan:-.38,down:.97,step:.48,knee:.55}),
    frame(.45,{lean:-.26,right:.28,step:.25,open:.12})]),
  arc({left:-.27,right:.65,spread:.62,pan:.43,twist:.86,lean:-.37,step:-.24,open:.22},
   {left:.51,twist:-.28,step:.36,down:.46,lean:.23,pan:-.14},
   {left:.28,twist:-.48,step:.41,down:.34,pan:-.25,drive:.17},
   [frame(.3,{left:.07,pan:-.13,twist:-.26,step:.17})],.11),
  [frame(-1,{}),frame(-.81,{lean:.41,down:.91,knee:.72,left:.27,right:.35,step:-.3}),
   frame(-.54,{open:.76,spread:.46,lean:-.42,left:.78,right:1.1,down:.39,look:.52,step:.27}),
   frame(-.23,{open:1.12,spread:1.04,left:1.07,right:1.19,pan:-.64,lean:-.61,drive:-.19,step:.49}),
   frame(0,{open:.96,spread:.82,left:1.13,right:1.08,pan:-.39,lean:.55,drive:.24,step:.51}),
   frame(.153,{open:.61,left:1.09,right:.91,spread:.43,down:.48,lean:.87,step:.56,drive:.35}),
   frame(8/30,{open:0,spread:-.25,lTurn:-.49,rTurn:.49,left:.92,right:.77,lean:1.15,down:1.14,knee:.74,step:.61,drive:.37}),
   frame(.37,{spread:-.19,left:.93,right:.79,lean:1.02,down:1.06,step:.53,drive:.26}),
   frame(.59,{open:.23,left:.44,right:.64,spread:.17,lean:-.14,down:.47,step:.41})]
 ],
 custodian:[
  [frame(-1,{}),frame(-.37,{pan:-.82,twist:-.41,lean:-.24,right:.51,roll:-.15,drive:-.19}),
   frame(0,{pan:.14,plow:1.03,right:.82,left:.43,lean:.84,drive:.34,prop:-.48}),
   frame(.21,{plow:.84,right:.55,left:.24,pan:.31,lean:.53,drive:.16}),
   frame(.43,{plow:.98,right:.73,left:.16,pan:.11,lean:.7,drive:.21,toolRoll:.61}),
   frame(17/30,{plow:.04,right:.33,rBend:.89,pan:-.44,twist:.44,lean:-.85,drive:-.31,roll:.09}),
   frame(.68,{pan:-.66,twist:.7,right:.51,toolRoll:-.41,lean:-.34})],
  arc({left:.41,right:-.28,lBend:.81,twist:.93,roll:.23,pan:.51},
   {left:1,right:.23,twist:-.45,roll:-.21,pan:-.41,lean:.68,drive:.28},
   {left:.65,right:.37,twist:-.56,pan:-.49,down:.67,drive:.21},
   [frame(.33,{left:.31,twist:-.13,pan:-.24})],.09),
  arc({left:.75,right:1.21,pan:.31,twist:.49,rBend:.56,prop:.77,down:.49,lean:-.71,drive:-.27},
   {left:.97,right:.68,lean:.94,plow:.22,spread:.56,drive:.38,pan:-.08},
   {left:.66,right:.97,spread:.91,lean:.52,drive:.22,roll:-.13},
   [frame(.43,{left:.64,right:.79,twist:.27,pan:.21,spread:.38,lean:.32}),
    frame(.75,{right:.57,pan:-.21,twist:-.24,toolRoll:.42,lean:-.28})])
 ],
 barista:[
  arc({left:.74,right:-.44,rBend:.84,lean:-.31,twist:-.74,step:-.27,toolRoll:.48,drive:-.15},
   {left:.21,right:1.03,twist:.48,lean:.66,step:.54,drive:.34,prop:-.24},
   {left:-.41,right:1.22,prop:-.66,roll:-.12,y:.12,twist:.73,step:.51},
   [frame(.3,{left:.23,right:.34,down:.52,step:.38,twist:.38})],.13),
  arc({right:.84,left:.75,rBend:.62,spread:-.13,lean:.23,toolRoll:.93,prop:-.72,twist:.57,step:-.19},
   {right:.76,left:.56,rTurn:.26,lTurn:-.19,prop:-1.32,toolRoll:1.16,lean:.67,down:.47,step:.31},
   {right:.97,left:.73,spread:.37,lean:-.31,twist:-.58,prop:-.22,toolRoll:.49,y:.18},
   [frame(.3,{left:.46,twist:-.42,right:.29,lean:.28,step:.23})],.14),
  [frame(-1,{}),frame(-.64,{down:.72,knee:.51,left:.57,right:.44,lBend:.31,twist:.53}),
   frame(-.31,{left:.39,right:-.43,twist:-.89,rBend:.87,lean:-.46,step:-.19,drive:-.09}),
   frame(0,{left:.43,right:1.13,twist:.73,prop:-.49,lean:.67,drive:.29,step:.47}),
   frame(.16,{right:1.11,left:-.24,roll:.19,y:.18,twist:.94,toolRoll:.69,step:.39}),
   frame(.34,{left:-.21,right:.26,lean:-.14,twist:.52,down:.56,knee:.51}),
   frame(.5,{left:1.04,right:.31,lean:.54,twist:-.77,roll:-.17,step:-.41,drive:.19}),
   frame(.73,{left:.41,right:.67,twist:-.52,roll:-.11,step:-.24}),
   frame(.95,{left:.61,right:.51,spread:.3,look:.37,lean:-.15,step:.16})]
 ],
 broadcaster:[
  arc({left:.58,right:.74,rBend:.87,lean:-.48,twist:-.78,down:.39,knee:.22,look:.51,boost:.44},
   {left:1.27,right:.67,spread:.42,twist:.69,lean:1.03,boost:1,step:.56,drive:.36},
   {left:1.04,right:.44,spread:.61,twist:.74,lean:.48,boost:.81,step:.49,roll:.19},
   [frame(.31,{left:.59,boost:.53,twist:.32,lean:.16,step:.29})]),
  arc({left:.73,right:.85,spread:-.23,lTurn:-.59,rTurn:.61,clean:.27,down:.49},
   {left:1.29,right:.86,spread:.72,clean:.96,lean:.36,look:.61,y:.12},
   {left:.72,right:.48,spread:1.19,clean:1,lean:-.41,twist:.43,roll:-.12,y:.24},
   [frame(.28,{left:.46,right:.38,clean:.52,spread:.67,twist:.19,down:.29})],.12,.54),
  [frame(-1,{}),frame(-.43,{left:.63,right:.65,clean:.56,boost:.34,down:.94,knee:.56,lBend:.63,rBend:.65,twist:-.66}),
   frame(0,{left:1.31,right:.93,spread:.74,clean:.61,boost:1,lean:-.24,look:.83,y:.27,twist:.41}),
   frame(.19,{left:.67,right:1.03,spread:.93,clean:.51,boost:.81,y:.37,twist:.73,roll:.21}),
   frame(.42,{left:.74,right:.34,spread:.34,boost:.38,down:.61,twist:.47,step:.27}),
   frame(.6,{left:.71,right:.61,rBend:.62,clean:.42,boost:.52,down:.68,twist:.38}),
   frame(22/30,{left:.98,right:1.18,spread:.91,boost:1,lean:.39,look:.63,y:.22,twist:-.61}),
   frame(.9,{left:.51,right:.71,spread:.74,boost:.69,y:.17,twist:-.47,roll:-.11})]
 ]
};
const ready={
 printer:{left:1.24,right:1.24,lift:.13},lecturer:{left:.68,right:.87,spread:.22,lift:.29},
 stapler:{right:1.11,left:.94,rTurn:.21,lTurn:-.19,lean:.24},
 archer:{left:.79,right:.86,lift:.26},courier:{left:.37,right:.98},
 mechanic:{left:.65,right:.65,lean:.18},barista:{left:.77,right:.82,rBend:.27,lBend:.12,spread:.094},
 broadcaster:{left:.57,right:.82,spread:.13,y:.06},guardian:{left:.54,right:.68},custodian:{left:.62,right:.62}
};
export const stance={
 guard:{pan:-.89,down:.54,knee:.29,lean:.39,left:.61,right:.29,step:.24},
 board:{pan:-.42,left:.81,roll:.06},belt:{down:.56,knee:.37,step:.35,lean:.15},desk:{down:.23,knee:.16},
 split:{plow:1},overdrive:{lean:.21,spread:.16,toolRoll:.26},wipe:{plow:.4},pin:{left:.16,lift:.21,twist:-.17}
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
export const scores=Object.fromEntries(Object.entries(KITS).map(([id,h])=>[id,{ready:ready[id],tracks:[
 ...[1,-1,1].map((side,i)=>compile(basic[id](side,i===2),h.attack)),
 ...KEYS.map((key,i)=>compile(skill[id][i],h.skills[key]))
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
export function perform(a,rig,id,time,act,g,stacks,run,hit,stunned,onDesk){
 const score=scores[id];
 a.step=a.drive=a.sway=0;a.left=a.right=0;
 add(a,score.ready);
 const active=act&&act.slot>=0&&act.slot<=3;
 const index=active?(act.slot?act.slot+2:Math.max(0,(act.combo||1)-1)):-1;
 const track=score.tracks[index],age=active?time-act.start/30:99;
 const wind=active?(act.until-act.start)/30:0,recovery=active?act.recovery/30:0;
 const state=track?sample(track,age,wind,recovery):{};
 // One short crossfade only across a new command. Do not carry poses over a
 // teleport, a life change or a timeline seek.
 const serial=active?act.start:-1;
 if(rig.clip!==serial){
  rig.outgoing=rig.offsets;rig.clip=serial;rig.change=time;
 }
 const q=(time-rig.change)/.092;
 if(q>=0&&q<1&&rig.outgoing&&time-rig.performedAt<.1&&time>=rig.performedAt){
  const fade=(1-q)**2;
  for(const k in rig.outgoing)state[k]=(state[k]||0)*(1-fade)+rig.outgoing[k]*fade;
 }
 rig.performedAt=time;rig.offsets=state;
 add(a,state);
 if(id==='stapler'&&onDesk&&!g.belt)add(a,stance.desk);
 for(const key in stance)if(key!=='desk'&&(key==='pin'?g.pin?.high:g[key]))add(a,stance[key]);
 if(id==='mechanic')a.fill=stacks;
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
