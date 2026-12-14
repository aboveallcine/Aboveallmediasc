/* Beaver Brook Golf & Country Club · SkyCaddy course engine
   Hole data comes from the club's public hole guide (bbgcc.com/golf): par, five tee yardages,
   handicaps and the official hole descriptions. Shapes, elevations and hazard placement are a
   draft model drawn from those descriptions, to be replaced by the drone survey. */
(function(){
'use strict';
const H=[
 {n:1,par:4,y:[427,419,395,306,415],hm:5,hw:13,wpar:5,
  path:[[0,0],[-2,200],[4,427]],elev:[[0,30],[.4,10],[1,0]],fw:17,green:{w:32,d:34,slope:'flat'},
  trees:[{side:'R',s0:0,s1:277,d:30}],water:[{s0:250,s1:330,d0:-62,d1:-30,name:'Creek'}],
  bunk:[{gs:-2,d:-20,rx:6,ry:4},{gs:2,d:20,rx:6,ry:4}],
  note:"The course begins with a breathtaking view from the Hole #1 tee box which is a 427 yard Par 4 hole. The main trouble of the tee is a row of trees on the right side of the fairway, up to the 150 yard marker. A tee shot missed to the left, can also find itself coming to rest in a small creek for a longer hitter. The large flat green has sand traps on the left and right side and an approach shot that comes too long will leave for a very difficult up and down.",
  tip:"Elevated tee: the drive hangs, so take the wind seriously. Favor left-center to stay clear of the right-side trees, but know your carry to the creek if you hit it long. Long is dead on the approach. Take enough to reach the middle and nothing more."},
 {n:2,par:3,y:[196,184,155,155,180],hm:13,hw:15,
  path:[[0,0],[0,196]],elev:[[0,6],[1,0]],fw:14,fwFrom:140,green:{w:26,d:27,slope:'flat'},
  trees:[{side:'L',s0:0,s1:150,d:26},{side:'R',s0:0,s1:150,d:26}],water:[],
  bunk:[{gs:0,d:-19,rx:7,ry:4},{gs:0,d:19,rx:7,ry:4},{gs:-17,d:-8,rx:4,ry:6},{gs:17,d:4,rx:4,ry:8}],
  note:"The 196 yard Par 3 which is Hole #2 is surrounded by deep sand traps which can be very challenging for a par save. The green is flat with a few subtle breaks. This is a hole where most players will gladly take a par and move on.",
  tip:"Sand everywhere, so center of the green is a great shot to any pin. If between clubs, take the longer one and swing smooth: short leaves the front-left trap."},
 {n:3,par:4,y:[381,374,325,325,325],hm:3,hw:1,
  path:[[0,0],[3,200],[0,381]],elev:[[0,5],[.5,-2],[.85,0],[1,18]],fw:15,green:{w:26,d:28,slope:'flat'},
  trees:[{side:'L',s0:0,s1:360,d:24,pine:1},{side:'R',s0:0,s1:360,d:24,pine:1}],water:[],
  bunk:[{gs:-14,d:-12,rx:5,ry:5},{gs:-14,d:12,rx:5,ry:5}],
  note:"We then move on to Hole #3 which is a 381 yard Par 4 that can play as difficult as any hole on the course. A row of tall pine trees will line both sides of the fairway and will put a premium on an accurate tee shot. A shorter hitter will be left with an approach shot to an elevated green from downhill lie. The green flat and sand traps are placed around the front left and right side of the green. An approach shot ending up short of the green will leave the player with a better chance to save par versus a miss over the back side of the green.",
  tip:"Pines both sides: fairway first, distance second. Downhill lie into an elevated green: add a club, ball back in your stance, and let short be your miss."},
 {n:4,par:3,y:[148,122,115,112,115],hm:9,hw:17,
  path:[[0,0],[0,148]],elev:[[0,36],[1,0]],fw:12,fwFrom:95,green:{w:12,d:24,slope:'bf'},
  trees:[{side:'L',s0:0,s1:130,d:20},{side:'R',s0:0,s1:100,d:22}],water:[{gs:0,d:28,rx:20,ry:12,name:'Pond',ell:1}],
  bunk:[],
  note:"Hole #4 is a short but very difficult Par 3, with a downhill tee shot to a green that is only 12 paces wide and slopes from back to front. A miss to the right can easily lead to a big number. Tee shots just landing a few feet from the fringe can tunnel down the hill into a water hazard. If a missed tee shot to the right is fortunate enough to stay on dry land, it will require a precise, high lob shot to have any change to save par. A miss to the left side of the green will give the player a much better chance of taking the risk of a high number out of play.",
  tip:"Plays a club shorter downhill. Aim at the left edge of the green: left is the bail-out, right is the pond. Back-to-front slope means below the hole is gold."},
 {n:5,par:5,y:[495,485,380,370,380],hm:11,hw:9,
  path:[[0,0],[-4,260],[0,495]],elev:[[0,0],[.5,4],[1,0]],fw:18,green:{w:28,d:30,slope:'bf'},
  ob:{side:'R',d:40},trees:[{side:'L',s0:0,s1:470,d:28,pine:1}],water:[{gs:-30,d:0,rx:9,ry:28,name:'Pond',ell:1}],
  bunk:[],
  note:"With out of bounds along the right side and a row of pine trees down the left side, Hole #5 is a 495 yard Par 5 hole. A longer hitter who lands their tee shot in the fairway, will have a chance to reach the green on the second shot but the pond in front of the green has collected many balls over the years from those players who will take the risk of leaving themselves with an eagle putt. The green slopes from back to front and the smart play is to always try to leave the approach shot below the hole.",
  tip:"Go-for-it test: only take on the pond if your carry clears it by 10 yards with this wind. Otherwise lay up to your favorite wedge number and leave it below the hole."},
 {n:6,par:4,y:[341,323,262,262,305],hm:15,hw:11,
  path:[[0,0],[-3,341]],elev:[[0,4],[1,0]],fw:16,green:{w:26,d:26,slope:'bf'},
  ob:{side:'R',d:44},layup:235,trees:[{side:'L',s0:0,s1:191,d:26}],water:[{s0:205,s1:365,d0:21,d1:38,name:'Lateral hazard'}],
  bunk:[],
  note:"Next, Hole #6, is another fairly short Par 4 that plays 341 yards from the back tees, with out of bounds along the right side of the hole and a row of trees on the left side of the hole, up to the 150 yard marker. A longer hitter may not want to hit a driver off the tee. This will take out the risk of a ball running through the right side of the fairway into a Lateral Water Hazard. A ball missed to the right side of the green will have a chance of running off into the Lateral Water Hazard.",
  tip:"Leave driver in the bag. A hybrid or long iron to the left-center takes the right-side hazard out of play and leaves a full wedge. Miss the green left, never right."},
 {n:7,par:3,y:[178,133,129,123,129],hm:7,hw:5,sig:1,
  path:[[0,0],[0,178]],elev:[[0,0],[.75,5],[1,45]],fw:13,fwFrom:110,green:{w:24,d:26,slope:'bf'},
  ob:{side:'R',d:30},trees:[{side:'L',s0:0,s1:170,d:22}],water:[],bunk:[],
  note:"The 178 yard Par 3 known as Hole #7 has been rated as one of the most difficult Par 3's in East Tennessee. The elevated green will add at least 15 yards of carry distance to the hole. \"Out of bounds\" will border the right side of the hole with a row of trees on the left. The green will slope from back to front. A slight miss hit off the tee will leave a player with a difficult chance to save par. The majority of the membership will say that #7 is the most challenging hole on the course.",
  tip:"Plays about 15 yards longer than the card. Take the extra club and make a full, committed swing. Short-left is the only safe miss: out of bounds right, and short falls back down the hill."},
 {n:8,par:4,y:[321,298,277,258,277],hm:1,hw:3,
  path:[[0,0],[-6,200],[-2,321]],elev:[[0,0],[.7,3],[1,20]],fw:16,tilt:-.09,green:{w:26,d:26,slope:'bf'},
  ob:{side:'R',d:34},trees:[{side:'L',s0:0,s1:300,d:26}],water:[],
  bunk:[{gs:0,d:18,rx:6,ry:5,deep:1}],
  note:"A line of the trees along the left side of Hole #8 and out of bounds bordering the right creates a 321 yard Par 4 play. An ideal tee shot will only need to carry about 200 yards down the left side of the fairway and will leave the player with an approach shot around 100 yards. The fairway slopes from left to right and a ball hit down the right side can easily end up in the rough or even out of bounds. The approach shot is to an elevated green which will slope from back to front. And approach shot missed to the right can end up in a very deep sand trap, which is one of the most challenging bunkers on the course. A ball coming to rest above the hole, will leave for a very fast downhill putt. Par is an excellent score for this hole.",
  tip:"The number 1 handicap. 200 yards of carry down the left side lets the slope feed it to the middle. Approach: one more club for the elevation, aim left-center, stay below the hole."},
 {n:9,par:4,y:[312,284,272,267,272],hm:17,hw:7,
  path:[[0,0],[0,312]],elev:[[0,8],[.55,0],[.85,0],[1,2]],fw:20,green:{w:26,d:26,slope:'flat'},
  ob:{side:'R',d:36},trees:[{side:'L',s0:0,s1:300,d:26}],water:[],
  bunk:[{gs:-13,d:-9,rx:5,ry:5,deep:1}],
  note:"A short Par 4 that plays 312 yards from the back tee can be found on Hole #9. Most tee shots will find their way to a landing area leaving around 50 yards for the approach shot. A longer hitter may be able to carry the ball far enough to clear the landing area and will leave a very short approach for a birdie attempt. Out of bounds will run along the right side of the hole with trees to the left. A very deep sand trap will collect balls that are missed from the front left portion of the green. The green is flat with very little undulation.",
  tip:"Birdie chance. Club down to leave a full wedge you love, or carry the landing area if the wind helps. Avoid the front-left trap: aim at the right half of the green."},
 {n:10,par:3,y:[202,195,175,175,190],hm:8,hw:8,
  path:[[0,0],[0,202]],elev:[[0,36],[.97,0],[1,0]],backRise:14,fw:13,fwFrom:150,green:{w:26,d:28,slope:'flat'},
  trees:[{side:'R',s0:0,s1:195,d:22}],water:[],bunk:[{gs:-14,d:-9,rx:5,ry:5}],
  note:"Hole #10 is a very challenging downhill Par 3 of 202 yards but will actually play around 190 from the back tees. Players will find some trouble with the trees along the right side of the hole and a sand trap at the front left portion of the green. A ball that flies over the green will be left with a difficult up-hill recovery shot.",
  tip:"Plays about 190. Never long: an uphill chip from over the green is the hardest up-and-down on the side. Aim center-left of the trees, and land it on the front third."},
 {n:11,par:4,y:[374,364,355,322,355],hm:18,hw:14,
  path:[[0,0],[-8,374]],elev:[[0,0],[1,3]],fw:22,green:{w:26,d:26,slope:'bf'},
  trees:[{side:'R',s0:0,s1:360,d:26}],water:[],
  bunk:[{gs:-12,d:-13,rx:5,ry:4},{gs:-12,d:13,rx:5,ry:4},{gs:12,d:-11,rx:4,ry:5},{gs:8,d:16,rx:4,ry:4}],
  note:"A player may be allowed to miss the fairway of the tee and not be punished too severely on Hole #11, which plays as a 374 yard par 4. A few trees will line the right side of the fairway and the hole is fairly open for a miss to the left. The green slopes from back to front and is surrounded by sand traps. This hole is the number 18 handicap and a longer hitter should have an easy approach for a birdie attempt.",
  tip:"Free swing off the tee: miss left, not right. Ringed by bunkers, so pick your number off the pin and commit to it."},
 {n:12,par:4,y:[391,381,340,340,367],hm:10,hw:6,
  path:[[0,0],[0,391]],elev:[[0,10],[.55,14],[1,-6]],fw:15,green:{w:26,d:28,slope:'bfrl'},
  trees:[{side:'L',s0:0,s1:370,d:23,pine:1},{side:'R',s0:0,s1:370,d:23,pine:1}],water:[],bunk:[],
  note:"A 391 yard Par 4 on Hole #12 is lined with a row of pine trees along both sides of the fairway. Most players will end up with a downhill lie for the approach shot into a green which will slope from back to front and right to left. An accurate tee shot is a must to avoid a big number.",
  tip:"Accuracy over length: 3-wood is fine. Downhill lie: one less club, ball back, swing along the slope. Putts break right to left."},
 {n:13,par:4,y:[325,299,240,221,240],hm:2,hw:4,
  path:[[0,0],[0,175],[-25,240],[-62,312]],layup:205,elev:[[0,0],[.75,0],[1,15]],fw:16,green:{w:20,d:20,slope:'bf'},
  trees:[{side:'L',s0:40,s1:215,d:20},{side:'R',s0:0,s1:320,d:28}],water:[{gs:-23,d:0,rx:8,ry:20,name:'Water',ell:1}],bunk:[],
  note:"layers will find a very challenging dog-leg left Par 4 for Hole #13. An ideal tee shot from the back tees will need to travel around 185 yards to have a clear shot at the elevated green. A missed approach shot can very easily find its way into the Water Hazard in front of the green. A shot missed over the green will leave the player with an up-hill recovery shot. The green is one of the smallest on the course and will require an accurate approach shot.",
  tip:"185 to the corner. Any more than that runs through. Approach over water to a small, elevated green: take one extra club and aim at the middle no matter the pin."},
 {n:14,par:5,y:[489,452,405,405,305],hm:14,hw:10,
  path:[[0,0],[4,250],[0,489]],elev:[[0,0],[1,40]],fw:18,green:{w:28,d:30,slope:'bf'},
  ob:{side:'L',d:34,s0:264},trees:[{side:'R',s0:0,s1:470,d:30}],water:[{s0:20,s1:264,d0:-46,d1:-24,name:'Lateral hazard'}],bunk:[],
  note:"Next is a 489 yard up-hill Par 5 with a Lateral Water Hazard along the left side of Hole #14 up 225 yards from the green. Out of bounds will border the left side of the hole for the rest of the way in. The right side of the hole is lined with trees but will serve as a safe ball-out area to avoid any penalty strokes. Longer hitters are able to reach the green in 2 shots and with a drive in the fairway, this will play as one of the easier holes on the course.",
  tip:"Everything bad is left. Start it at the right edge and let it come back. Uphill all the way: it plays about 13 yards longer, so add a club on every shot."},
 {n:15,par:4,y:[350,326,271,267,271],hm:16,hw:16,
  path:[[0,0],[0,200],[18,350]],elev:[[0,0],[.45,12],[.65,6],[1,18]],fw:16,green:{w:14,d:30,slope:'tier'},
  trees:[{side:'L',s0:0,s1:340,d:24}],water:[],bunk:[],
  note:"Hole #15 is a slight dog-leg right Par 4 that plays 350 yards from the back tees. Players will not be able to see the fairway from the tee box. The main trouble will be a row of trees down the left side of the fairway and a tee shot that is missed to the right will always be a safer play. The elevated two-tier green slopes from back to front and is only 15 paces wide. This hole will play more difficult when the hole location is positioned on the top tier of the green.",
  tip:"Blind tee shot: SkyCaddy shows you the line. Right is safe. Two-tier green: pick the tier first, then the club. Top-tier pin means one more club and pace putts carefully."},
 {n:16,par:4,y:[408,372,285,285,363],hm:6,hw:18,wpar:5,
  path:[[0,0],[0,408]],elev:[[0,0],[.55,25],[1,5]],fw:17,green:{w:34,d:34,slope:'bf'},
  trees:[{side:'L',s0:0,s1:390,d:25},{side:'R',s0:0,s1:390,d:25}],water:[],bunk:[],
  note:"A 408 yard Par 4 with an up-hill tee shot to a fairway that is bordered with trees on both sides is found on Hole #16. Shorter hitters may not be able to carry the ball far enough to see the green for the approach shot. The down-hill approach shot is to one of the larger greens on the course that will slope from back to front. A safe play is to keep the ball below the hole.",
  tip:"Uphill drive: get it over the crest to see the green. The approach plays downhill, so take one less club and land it short. Big green: below the hole wins."},
 {n:17,par:4,y:[366,346,285,285,335],hm:12,hw:12,
  path:[[0,0],[2,366]],elev:[[0,0],[.8,3],[1,15]],fw:17,green:{w:32,d:32,slope:'flat'},
  ob:{side:'L',d:34},trees:[{side:'R',s0:0,s1:350,d:27}],water:[],bunk:[],
  note:"A straight forward Hole #17 is a 366 yard Par 4 with out of bounds running along the left side of the hole and a row of trees to the right. The large flat green is elevated with very little to no undulation. A tee shot down the middle will reward the player with a fairly easy approach shot.",
  tip:"Straight and simple: middle of the fairway, one extra club for the elevated green, and a putt you can be aggressive with on a flat surface."},
 {n:18,par:4,y:[336,313,216,216,216],hm:4,hw:2,
  path:[[0,0],[0,215],[30,280],[55,336]],elev:[[0,0],[.6,8],[1,60]],fw:16,green:{w:26,d:26,slope:'turtle'},
  ob:{side:'L',d:32},trees:[{side:'R',s0:0,s1:330,d:26}],water:[],bunk:[],
  note:"To end a great game, Hole #18 is a 336 yard dog-leg right Par 4 with an up-hill approach shot to the green. Out of bounds will run along the left side of the hole with a line of trees to the right. The elevated green will add around 20 yards of carry distance to the approach shot. The turtle back shaped green can be very difficult depending on the hole location. Our 18th hole is one of the toughest finishing holes around.",
  tip:"Finish strong: favor right-center off the tee, away from out of bounds left. The approach plays 20 yards uphill. Take it, and aim for the middle of the turtleback."}
];
const TEES=['Back','Tee 2','Tee 3','Tee 4','Tee 5'];

/* ---------- geometry ---------- */
function catmull(pts,step){const o=[];const P=[pts[0],...pts,pts[pts.length-1]];
 for(let i=1;i<P.length-2;i++){const[p0,p1,p2,p3]=[P[i-1],P[i],P[i+1],P[i+2]];const L=Math.hypot(p2[0]-p1[0],p2[1]-p1[1]);const n=Math.max(2,Math.ceil(L/step));
  for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;o.push([0,1].map(j=>.5*((2*p1[j])+(-p0[j]+p2[j])*t+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t2+(-p0[j]+3*p1[j]-3*p2[j]+p3[j])*t3)));}}
 o.push(pts[pts.length-1]);return o;}
function build(h){
 if(h._b)return h._b;
 let raw=catmull(h.path,4),len=0;for(let i=1;i<raw.length;i++)len+=Math.hypot(raw[i][0]-raw[i-1][0],raw[i][1]-raw[i-1][1]);
 const k=h.y[0]/len;raw=raw.map(p=>[p[0]*k,p[1]*k]);
 // simpler: cumulative and interpolate
 const cum=[0];for(let i=1;i<raw.length;i++)cum.push(cum[i-1]+Math.hypot(raw[i][0]-raw[i-1][0],raw[i][1]-raw[i-1][1]));
 const L=cum[cum.length-1];const pts=[];
 for(let s=0,j=0;s<=L+.01;s+=2){while(j<cum.length-2&&cum[j+1]<s)j++;const f=(s-cum[j])/((cum[j+1]-cum[j])||1);const a=raw[j],b=raw[j+1];const x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f;
  const tx=b[0]-a[0],ty=b[1]-a[1],tl=Math.hypot(tx,ty)||1;pts.push({x,y,s,tx:tx/tl,ty:ty/tl});}
 const g=pts[pts.length-1];
 let mnx=1e9,mxx=-1e9,mny=1e9,mxy=-1e9;pts.forEach(p=>{mnx=Math.min(mnx,p.x);mxx=Math.max(mxx,p.x);mny=Math.min(mny,p.y);mxy=Math.max(mxy,p.y)});
 h._b={pts,L,green:g,bbox:[mnx-75,mxx+75,mny-45,mxy+55]};return h._b;}
function locate(h,x,y){const b=build(h);let best=1e18,bi=0;const P=b.pts;
 for(let i=0;i<P.length;i+=4){const d=(P[i].x-x)**2+(P[i].y-y)**2;if(d<best){best=d;bi=i}}
 for(let i=Math.max(0,bi-4);i<=Math.min(P.length-1,bi+4);i++){const d=(P[i].x-x)**2+(P[i].y-y)**2;if(d<=best){best=d;bi=i}}
 const p=P[bi];let s=p.s+((x-p.x)*p.tx+(y-p.y)*p.ty);const d=(x-p.x)*p.ty-(y-p.y)*p.tx; // +d = right of line
 return {s,d,p};}
function toXY(h,s,d){const b=build(h);const P=b.pts;const i=Math.max(0,Math.min(P.length-1,Math.round(s/2)));const p=P[i];const ex=s-p.s;
 return [p.x+p.tx*ex+p.ty*d,p.y+p.ty*ex-p.tx*d];}
// green frame coordinates (along/lateral relative to green centre)
function gframe(h,x,y){const b=build(h),g=b.green;const dx=x-g.x,dy=y-g.y;return {a:dx*g.tx+dy*g.ty,l:dx*g.ty-dy*g.tx};}
function lerpProf(prof,f){if(f<=prof[0][0])return prof[0][1];for(let i=1;i<prof.length;i++){if(f<=prof[i][0]){const t=(f-prof[i-1][0])/(prof[i][0]-prof[i-1][0]);const e=t*t*(3-2*t);return prof[i-1][1]+(prof[i][1]-prof[i-1][1])*e}}return prof[prof.length-1][1];}
function noise(x,y){return Math.sin(x*.061+Math.cos(y*.043)*1.7)*.9+Math.sin(y*.052+x*.021)*1.1+Math.sin((x+y)*.13)*.25;}
function ell(a,l,cx,cl,ra,rl){return ((a-cx)/ra)**2+((l-cl)/rl)**2;}
// surface classification. returns one of tee, fairway, rough, green, fringe, bunker, water, trees, ob
function surface(h,x,y){const b=build(h);const q=locate(h,x,y);const s=q.s,d=-lateral(h,x,y,q);const gf=gframe(h,x,y);const G=h.green;
 // water
 for(const w of h.water){if(w.ell){if(ell(gf.a,gf.l,w.gs,w.d,w.rx,w.ry)<1)return 'water'}else if(s>w.s0&&s<w.s1&&d>w.d0&&d<w.d1)return 'water';}
 const ge=ell(gf.a,gf.l,0,0,G.d/2,G.w/2);if(ge<1)return 'green';
 for(const k of h.bunk){if(ell(gf.a,gf.l,k.gs,k.d,k.ry||k.rx,k.rx)<1)return 'bunker';}
 if(ell(gf.a,gf.l,0,0,G.d/2+3,G.w/2+3)<1)return 'fringe';
 if(h.ob){const o=h.ob;const s0=o.s0||0;if(s>s0-5&&((o.side==='R'&&d>o.d)||(o.side==='L'&&d<-o.d)))return 'ob';}
 if(s>-8&&s<8&&Math.abs(d)<9)return 'tee';
 const fwStart=h.fwFrom!=null?h.fwFrom:(h.par===3?999:Math.min(150,b.L*.32));
 const half=h.fw+Math.sin(s*.04+h.n)*2.2;
 if(s>fwStart&&s<b.L-G.d/2-1&&Math.abs(d)<half)return 'fairway';
 if(h.par===3&&s>(h.fwFrom||b.L*.7)&&s<b.L&&Math.abs(d)<h.fw)return 'fairway';
 for(const t of h.trees){if(s>t.s0-6&&s<t.s1+6&&((t.side==='R'&&d>t.d-3)||(t.side==='L'&&d<-t.d+3)))return 'trees';}
 if(Math.abs(d)>58)return 'trees';
 return 'rough';}
function lateral(h,x,y,q){q=q||locate(h,x,y);const p=q.p;return (x-p.x)*(-p.ty)+(y-p.y)*p.tx;} // + = left
function elevYds(h,x,y){if(h.geo)return geoElev(h.geo,x,y);const b=build(h);const q=locate(h,x,y);const s=Math.max(-30,Math.min(b.L+40,q.s));const d=-lateral(h,x,y,q);
 let e=lerpProf(h.elev,Math.max(0,Math.min(1,s/b.L)))/3; // ft -> yds
 const gf=gframe(h,x,y);const G=h.green;
 // green plateau: keep green elevation around green
 const ge=Math.sqrt(ell(gf.a,gf.l,0,0,G.d/2+6,G.w/2+6));const gEl=lerpProf(h.elev,1)/3;
 if(ge<1.4){const t=Math.max(0,Math.min(1,(ge-1)/.4));e=gEl*(1-t)+e*t;}
 if(gf.a>G.d/2&&h.backRise)e+=Math.min(1,(gf.a-G.d/2)/12)*h.backRise/3;
 // green contour
 if(ge<1){const sl=G.slope;if(sl==='bf'||sl==='bfrl'||sl==='tier')e+=gf.a*.028;if(sl==='bfrl')e+=gf.l*-.02;if(sl==='tier')e+=gf.a>0?1:0;if(sl==='turtle')e+=1.1-(ge*ge)*1.1;}
 // valley shape + noise + tilt
 e+=Math.max(0,Math.abs(d)-14)**1.35*.012+noise(x,y)*.35*(ge<1.2?.1:1);
 if(h.tilt)e+=d*h.tilt*.25;
 // water depressions
 for(const w of h.water){if(w.ell){const v=ell(gf.a,gf.l,w.gs,w.d,w.rx+5,w.ry+5);if(v<1)e-=(1-v)*1.6}else{if(s>w.s0-4&&s<w.s1+4&&d>w.d0-4&&d<w.d1+4)e-=1.3}}
 for(const k of h.bunk){const v=ell(gf.a,gf.l,k.gs,k.d,(k.ry||k.rx)+.5,k.rx+.5);if(v<1)e-=(1-v)*(k.deep?1.5:.7)}
 if(Math.abs(s)<9&&Math.abs(d)<10)e=lerpProf(h.elev,0)/3+.4; // tee pad
 return e;}

/* ---------- rendering (three.js) ---------- */
const COL={fairway:[.34,.53,.22],rough:[.20,.33,.13],green:[.36,.60,.27],fringe:[.29,.48,.20],tee:[.33,.52,.22],bunker:[.86,.79,.60],water:[.14,.32,.42],trees:[.14,.24,.10],ob:[.18,.29,.12]};
function makeHole(THREE,h,opt){opt=opt||{};const b=build(h);const [x0,x1,y0,y1]=b.bbox;const res=opt.res||2;
 const nx=Math.ceil((x1-x0)/res),ny=Math.ceil((y1-y0)/res);const geo=new THREE.PlaneGeometry(x1-x0,y1-y0,nx,ny);geo.rotateX(-Math.PI/2);
 const pos=geo.attributes.position;const col=new Float32Array(pos.count*3);const cx=(x0+x1)/2,cy=(y0+y1)/2;
 for(let i=0;i<pos.count;i++){const X=pos.getX(i)+cx;const Y=-(pos.getZ(i))+cy;pos.setX(i,X);pos.setZ(i,-Y);
  const sf=surface(h,X,Y);let e=elevYds(h,X,Y);pos.setY(i,e);let c=COL[sf]||COL.rough;let m=1+noise(X*3,Y*3)*.03;
  if(sf==='fairway'){const q=locate(h,X,Y);m*=(Math.floor(q.s/10)%2?1.06:.95)}
  if(sf==='green'){const gf=gframe(h,X,Y);m*=(Math.floor((gf.l+40)/4)%2?1.04:.97)}
  if(sf==='water')pos.setY(i,e-.2);
  col[i*3]=c[0]*m;col[i*3+1]=c[1]*m;col[i*3+2]=c[2]*m;}
 geo.setAttribute('color',new THREE.BufferAttribute(col,3));geo.computeVertexNormals();
 const grp=new THREE.Group();const ground=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({vertexColors:true}));grp.add(ground);
 // water sheen
 const wm=new THREE.MeshPhongMaterial({color:0x2f6a80,transparent:true,opacity:.82,shininess:90,specular:0x9fd3e8});
 h.water.forEach(w=>{let shp;if(w.ell){const g=b.green;const c=[g.x+g.tx*w.gs+g.ty*w.d,g.y+g.ty*w.gs-g.tx*w.d];const geo2=new THREE.CircleGeometry(1,40);geo2.rotateX(-Math.PI/2);const m=new THREE.Mesh(geo2,wm);m.scale.set(w.ry,1,w.rx);m.position.set(c[0],elevYds(h,c[0],c[1])+.15,-c[1]);m.rotation.y=Math.atan2(g.tx,g.ty);grp.add(m);}
  else{const n=24;for(let i=0;i<n;i++){}const pts=[];for(let s=w.s0;s<=w.s1;s+=6){pts.push(toXY(h,s,(w.d0+w.d1)/2))}
   pts.forEach(p=>{const geo2=new THREE.CircleGeometry(1,24);geo2.rotateX(-Math.PI/2);const m=new THREE.Mesh(geo2,wm);m.scale.set((w.d1-w.d0)/2,1,5);m.position.set(p[0],elevYds(h,p[0],p[1])+.25,-p[1]);grp.add(m);});}});
 // trees
 const tpos=[];const rnd=mulberry(h.n*977);
 h.trees.forEach(t=>{for(let s=t.s0;s<=t.s1;s+=7+rnd()*5){const sg=t.side==='R'?1:-1;for(let r=0;r<3;r++){const d=sg*(t.d+4+r*7+rnd()*5);const p=toXY(h,s+rnd()*4,d);tpos.push([p[0],p[1],t.pine||rnd()<.3,.8+rnd()*.6]);}}});
 for(let s=-30;s<b.L+40;s+=9){for(const sg of[-1,1]){for(let r=0;r<2;r++){const d=sg*(64+r*10+rnd()*8);const p=toXY(h,s,d);tpos.push([p[0],p[1],rnd()<.4,.9+rnd()*.7]);}}}
 const g=b.green;for(let a=0;a<14;a++){const ang=a/14*Math.PI*1.1-Math.PI*.05;const r=48+rnd()*14;const p=[g.x+g.tx*Math.sin(ang)*r*.4+g.tx*30+g.ty*Math.cos(ang)*r,g.y+g.ty*30+g.ty*Math.sin(ang)*r*.4-g.tx*Math.cos(ang)*r];tpos.push([p[0],p[1],rnd()<.4,1+rnd()*.5]);}
 const keep=tpos.filter(t=>{const sf=surface(h,t[0],t[1]);return sf==='trees'||sf==='ob'||sf==='rough'&&Math.abs(lateral(h,t[0],t[1]))>30});
 const pine=keep.filter(t=>t[2]),dec=keep.filter(t=>!t[2]);
 const trunkG=new THREE.CylinderGeometry(.35,.5,4,6);trunkG.translate(0,2,0);
 const pineG=new THREE.ConeGeometry(3.2,13,7);pineG.translate(0,10,0);
 const decG=new THREE.IcosahedronGeometry(5.2,0);decG.translate(0,8.5,0);
 const tm=new THREE.MeshLambertMaterial({color:0x4a3826});
 const pm=new THREE.MeshLambertMaterial({color:0x1f3d22,flatShading:true});const dm=new THREE.MeshLambertMaterial({color:0x2e5426,flatShading:true});
 const inst=(geo,mat,list,ys)=>{const im=new THREE.InstancedMesh(geo,mat,list.length);const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),V=new THREE.Vector3(),Sc=new THREE.Vector3();
  list.forEach((t,i)=>{V.set(t[0],elevYds(h,t[0],t[1])-.3,-t[1]);Q.setFromAxisAngle(new THREE.Vector3(0,1,0),t[0]*7.1);const s=t[3]*(ys||1);Sc.set(s,s*(ys?1.05:1),s);M.compose(V,Q,Sc);im.setMatrixAt(i,M)});grp.add(im);return im;};
 inst(trunkG,tm,keep);inst(pineG,pm,pine,1);inst(decG,dm,dec,1);
 // flag
 const pin=pinXY(h,opt.pin||'middle');const pe=elevYds(h,pin[0],pin[1]);
 const pole=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,7,6),new THREE.MeshLambertMaterial({color:0xf2efe6}));pole.position.set(pin[0],pe+3.5,-pin[1]);grp.add(pole);
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.6),new THREE.MeshLambertMaterial({color:opt.flag||0xd6b26a,side:THREE.DoubleSide}));fl.position.set(pin[0]+1.3,pe+6.2,-pin[1]);grp.add(fl);grp.userData.flag=fl;
 const cup=new THREE.Mesh(new THREE.RingGeometry(.3,1.2,24),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5}));cup.rotation.x=-Math.PI/2;cup.position.set(pin[0],pe+.08,-pin[1]);grp.add(cup);
 // OB stakes
 if(h.ob){const o=h.ob;const sm=new THREE.MeshLambertMaterial({color:0xffffff});for(let s=(o.s0||0);s<b.L+10;s+=18){const p=toXY(h,s,(o.side==='R'?1:-1)*o.d);const st=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,2.2,5),sm);st.position.set(p[0],elevYds(h,p[0],p[1])+1.1,-p[1]);grp.add(st);}}
 grp.userData.pin=pin;return grp;}
function pinXY(h,where){const g=build(h).green;const a=where==='front'?-h.green.d*.28:where==='back'?h.green.d*.28:0;const l=h.n%2?-2:2;return [g.x+g.tx*a+g.ty*l,g.y+g.ty*a-g.tx*l];}
function mountains(THREE,R){const grp=new THREE.Group();const mat=new THREE.MeshLambertMaterial({color:0x5d7a8c,flatShading:true});
 for(let k=0;k<3;k++){const geo=new THREE.PlaneGeometry(R*3.2,120,90,8);geo.rotateX(-Math.PI/2);const p=geo.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);const t=(z+60)/120;const ridge=(Math.sin(x*.004+k*2)*.5+Math.sin(x*.011+k)*.3+Math.sin(x*.027)*.12+1)*(70+k*25);p.setY(i,(1-t)*ridge*1.0);}
  geo.computeVertexNormals();const m=new THREE.Mesh(geo,mat.clone());m.material.color.setHSL(.56,.16,.30+k*.07);m.position.set(0,-14,-R*.9-k*160);m.scale.y=.8-k*.1;grp.add(m);}
 return grp;}
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;}}

/* ---------- shot model + caddie ---------- */
const DEFAULT_BAG=[['Driver',245],['3 Wood',225],['5 Wood',210],['4 Hybrid',195],['5 Iron',182],['6 Iron',172],['7 Iron',161],['8 Iron',149],['9 Iron',137],['PW',125],['GW',110],['SW',92],['LW',72],['Putter',0]];
function windComp(wind,dirDeg){// wind {mph,from (deg, 0 = from target / into face)}; returns head(+)/cross(+ = pushes right)
 const r=(wind.from-dirDeg)*Math.PI/180;return {head:wind.mph*Math.cos(r),cross:-wind.mph*Math.sin(r)};}
function playsLike(raw,ctx){// ctx: {head, elev (yds, + = uphill), temp F, lie}
 const windAdj=ctx.head>0?raw*.01*ctx.head:raw*.005*ctx.head; const elevAdj=ctx.elev; const tempAdj=(70-ctx.temp)/10*raw*.01; const lieAdj=ctx.lie==='rough'?raw*.06:ctx.lie==='bunker'?raw*.08:ctx.lie==='trees'?raw*.12:0; const altAdj=-raw*.02; // Knoxville ~1,000 ft
 return {total:raw+windAdj+elevAdj+tempAdj+lieAdj+altAdj,windAdj,elevAdj,tempAdj,lieAdj,altAdj};}
function gauss(r){let u=0,v=0;while(!u)u=r();while(!v)v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);}
function simulate(h,from,club,carry,effort,aimDeg,cond,rand,skill){// returns landing + final position
 const r=rand||Math.random;const sk=skill==null?1:skill;const lie=surface(h,from[0],from[1]);
 const dirR=aimDeg*Math.PI/180;const w=windComp(cond.wind,aimDeg);
 let C=carry*effort; if(lie==='rough')C*=.94;if(lie==='bunker')C*=.9;if(lie==='trees')C=Math.min(C*.6,120);
 C=C*(1+(cond.temp-70)/10*.01)*1.02;C-= w.head>0?C*.01*w.head:C*.005*w.head;
 const sd=C*.045*sk,sl=C*.055*sk*(club==='Driver'?1.25:1);
 let dist=C+gauss(r)*sd;let lat=gauss(r)*sl+w.cross*.85*(C/150);
 let lx=from[0]+Math.sin(dirR)*dist+Math.cos(dirR)*lat,ly=from[1]+Math.cos(dirR)*dist-Math.sin(dirR)*lat;
 for(let it=0;it<2;it++){const dh=elevYds(h,lx,ly)-elevYds(h,from[0],from[1]);const adj=-dh*.95;dist=Math.max(5,dist+adj*(it?0:1));lx=from[0]+Math.sin(dirR)*dist+Math.cos(dirR)*lat;ly=from[1]+Math.cos(dirR)*dist-Math.sin(dirR)*lat;}
 const land=surface(h,lx,ly);let roll=0;const firm=cond.firm?1.4:1;
 if(land==='fairway'||land==='tee')roll=(club==='Driver'?18:club.includes('Wood')?12:club.includes('Hybrid')?8:4)*firm;else if(land==='rough'||land==='fringe')roll=2*firm;else if(land==='green')roll=(carry>150?6:3)*firm;
 let fx=lx+Math.sin(dirR)*roll,fy=ly+Math.cos(dirR)*roll;let fin=surface(h,fx,fy);
 if((land==='green'||land==='fringe')&&fin!=='green'&&fin!=='fringe'&&fin!=='water'){fx=lx;fy=ly;fin=land}
 if(land==='water'||land==='ob'||land==='bunker'){fx=lx;fy=ly;fin=land}
 return {land:[lx,ly],end:[fx,fy],lie:fin,carry:dist,apex:Math.min(45,10+dist*.13)};}
function strokesFrom(h,x,y,lie,pin){const D=Math.hypot(pin[0]-x,pin[1]-y);
 if(lie==='green')return D*3<3?1.04:D*3<8?1.3+(D*3-3)*.05:Math.min(2.3,1.55+(D*3-8)*.022);
 const base=D<10?2.15:2.3+D*.0068; const add={fairway:0,tee:0,fringe:-.1,rough:.22,bunker:.42,trees:.6}[lie]||0;return base+add;}
function expectedAfter(h,res,from,pin){if(res.lie==='ob')return 2+strokesFrom(h,from[0],from[1],surface(h,from[0],from[1]),pin);
 if(res.lie==='water'){const back=[res.land[0]-(res.land[0]-from[0])*.12,res.land[1]-(res.land[1]-from[1])*.12];return 1+strokesFrom(h,back[0],back[1],'rough',pin)+.15;}
 return strokesFrom(h,res.end[0],res.end[1],res.lie,pin);}
function bearing(a,b){return Math.atan2(b[0]-a[0],b[1]-a[1])*180/Math.PI;}
function advise(h,from,bag,cond,opt){opt=opt||{};const pin=opt.pin||pinXY(h,'middle');const lie=surface(h,from[0],from[1]);const sk=opt.skill==null?1:opt.skill;const B=build(h);
 const toPin=Math.hypot(pin[0]-from[0],pin[1]-from[1]);
 if(lie==='green'){return putt(h,from,pin,cond)}
 const q=locate(h,from[0],from[1]);const remaining=B.L-q.s;const rand=mulberry(Math.floor(from[0]*13+from[1]*7));
 const cands=[];
 bag.filter(c=>c[1]>0).forEach(([club,carry])=>{
  if(club==='Driver'&&lie!=='tee')return;
  if(lie==='tee'&&h.layup&&carry>h.layup)return;
  // target: pin if reachable, otherwise a point on the centreline at carry distance, shifted away from trouble
  const reach=carry*1.08>=toPin*.9;let tgt;
  if(reach)tgt=pin;else{const s=Math.min(B.L-25,q.s+carry+8,lie==='tee'&&h.layup?h.layup:1e9);let d=0;if(h.ob)d+=h.ob.side==='R'?-4:4;h.water.forEach(w=>{if(!w.ell&&s>w.s0-20&&s<w.s1+20)d+=w.d0>0?-4:4});tgt=toXY(h,s,d);}
  const need0=Math.hypot(tgt[0]-from[0],tgt[1]-from[1]);const effs=[1,.94,.88];if(reach&&carry<=125&&need0<carry*.86)effs.push(Math.max(.12,need0/carry));
  for(const eff of effs){const need=need0;if(reach&&carry*eff>need*1.18)continue;if(!reach&&eff<1)continue;
   let aim=bearing(from,tgt);const wc=windComp(cond.wind,aim);const driftY=wc.cross*.85*(carry*eff/150);aim-=Math.atan2(driftY,need)*180/Math.PI;
   let e=0,N=60,fw=0,wet=0,ob=0,sand=0,green=0;for(let i=0;i<N;i++){const r=simulate(h,from,club,carry,eff,aim,cond,rand,sk);e+=expectedAfter(h,r,from,pin);if(r.lie==='fairway')fw++;if(r.lie==='water')wet++;if(r.lie==='ob')ob++;if(r.lie==='bunker')sand++;if(r.lie==='green')green++;}
   cands.push({club,carry,eff,aim,tgt,exp:e/N+1,fw:fw/N,wet:wet/N,ob:ob/N,sand:sand/N,green:green/N,reach});}});
 cands.sort((a,b)=>a.exp-b.exp);const best=cands[0];if(!best)return null;
 const aimDir=bearing(from,best.tgt);const wc=windComp(cond.wind,aimDir);const dh=elevYds(h,best.tgt[0],best.tgt[1])-elevYds(h,from[0],from[1]);
 const raw=Math.hypot(best.tgt[0]-from[0],best.tgt[1]-from[1]);const pl=playsLike(raw,{head:wc.head,elev:dh,temp:cond.temp,lie});
 const off=(best.aim-aimDir);const offY=Math.tan(off*Math.PI/180)*raw;
 const trouble=[];if(h.ob)trouble.push('out of bounds '+(h.ob.side==='R'?'right':'left'));h.water.forEach(w=>trouble.push((w.name||'Water').toLowerCase()+(w.ell?' by the green':(w.d0>0?' right':' left'))));
 const safe=h.ob?(h.ob.side==='R'?'left':'right'):(h.water.find(w=>!w.ell)?((h.water.find(w=>!w.ell).d0>0)?'left':'right'):null);
 const effortTxt=best.eff>=.99?'Full, committed swing':best.eff>=.93?'Smooth swing, about 94%: shorten the finish':best.eff>=.85?'Three-quarter swing, about 88%: choke down an inch':best.eff>=.45?'Pitch: '+Math.round(best.eff*100)+'% swing, hands lead, accelerate through':'Chip: putting-style stroke, land it a yard on the green and let it release';
 return {type:'full',club:best.club,carry:best.carry,eff:best.eff,effortTxt,raw,pl,head:wc.head,cross:wc.cross,dh,aimOffset:offY,target:best.tgt,reach:best.reach,lie,
  stats:best,alts:cands.slice(1,4),trouble,safe,toPin,remaining};}
function greenRead(h,from,pin){const gf0=gframe(h,from[0],from[1]),gf1=gframe(h,pin[0],pin[1]);const dist=Math.hypot(pin[0]-from[0],pin[1]-from[1])*3;
 const sl=h.green.slope;const uphill=sl==='flat'?0:(gf1.a-gf0.a)*.028*3;// ft rise
 let side=0;if(sl==='bf'||sl==='tier'||sl==='bfrl')side+=(gf1.l-gf0.l)*-.0;if(sl==='bfrl')side+=1.6;if(sl==='turtle')side+=(gf0.l>0?-1:1)*1.2;
 const crossDir=Math.abs(gf1.l-gf0.l)>2?(gf1.l-gf0.l):0; // across the back-to-front slope
 let brk=(sl==='flat'?.6:2.2)*Math.min(1,dist/25)*Math.sign(crossDir||1)*(crossDir?1:.3)+side*Math.min(1,dist/30);
 return {dist,uphill,brk};}
function putt(h,from,pin,cond){const r=greenRead(h,from,pin);const speed=r.uphill>0.3?'Uphill: firm pace, aim to finish 18 inches past':r.uphill<-0.3?'Downhill and quick: die it at the hole':'Flat: pace it 12 inches past';
 const inches=Math.round(r.brk*6);
 return {type:'putt',dist:r.dist,uphill:r.uphill,brk:inches,speed,aimTxt:Math.abs(inches)<2?'Inside edge, straight':(Math.abs(inches)+' in. '+(inches>0?'left':'right')+' of the cup, breaks '+(inches>0?'right':'left'))};}


/* ---------- real terrain (USGS NAIP imagery + USGS 3DEP elevation) for the pilot holes ---------- */
function geoElev(g,x,y){const c=Math.max(0,Math.min(g.gx-.001,(x+g.W/2)/g.res)),r=Math.max(0,Math.min(g.gy-.001,(g.yb-y)/g.res));
 const c0=Math.floor(c),r0=Math.floor(r),fx=c-c0,fy=r-r0,n=g.gx+1,E=g.elev;
 return ((E[r0*n+c0]*(1-fx)+E[r0*n+c0+1]*fx)*(1-fy)+(E[(r0+1)*n+c0]*(1-fx)+E[(r0+1)*n+c0+1]*fx)*fy)/10;}
if(window.BB_GEO){H.forEach(h=>{const g=window.BB_GEO[h.n];if(g){h.geo=g;h.path=[[0,0],[0,h.y[0]]];h._b=null;}});}
function makeGeoHole(THREE,h,opt){opt=opt||{};const g=h.geo;const b=build(h);const grp=new THREE.Group();
 const geo=new THREE.PlaneGeometry(g.W,g.yb-g.ya,g.gx,g.gy);geo.rotateX(-Math.PI/2);geo.translate(0,0,-(g.ya+g.yb)/2);
 const pos=geo.attributes.position;let mn=1e9;for(let i=0;i<pos.count;i++){const e=g.elev[i]/10;if(e<mn)mn=e}const base=mn-3;
 for(let i=0;i<pos.count;i++){const c=i%(g.gx+1),r=(i/(g.gx+1))|0;const ed=Math.min(c,g.gx-c,r,g.gy-r);let e=g.elev[i]/10;if(ed<10){let t=ed/10;t=t*t*(3-2*t);e=base+(e-base)*t}pos.setY(i,e)}
 geo.computeVertexNormals();
 const tex=new THREE.TextureLoader().load(opt.base?opt.base+g.tex:g.tex,t=>{opt.onload&&opt.onload(t)});
 tex.anisotropy=opt.aniso||8;if(THREE.sRGBEncoding&&opt.srgb)tex.encoding=THREE.sRGBEncoding;
 const ground=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({map:tex}));grp.add(ground);
 // apron beyond the survey so the edge melts into the fog
 const ap=new THREE.Mesh(new THREE.PlaneGeometry(1600,1600),new THREE.MeshLambertMaterial({color:0x3f5c2e}));ap.rotation.x=-Math.PI/2;ap.position.set(0,base-.05,-(g.ya+g.yb)/2);grp.add(ap);
 // tree canopies placed where the aerial shows canopy, coloured from the aerial
 const L0=h.y[0];const T=g.trees.filter(t=>!((t[1]<18&&Math.abs(t[0])<24)||(t[1]<L0-10&&Math.abs(t[0])<9+t[2])||Math.hypot(t[0],t[1]-L0)<20)),N=T.length;const cg=new THREE.IcosahedronGeometry(1,opt.lod==null?1:opt.lod);{const p=cg.attributes.position;const r=mulberry(7);for(let i=0;i<p.count;i++){const k=.86+r()*.22;p.setXYZ(i,p.getX(i)*k,p.getY(i)*k,p.getZ(i)*k)}cg.computeVertexNormals();}
 const tg=new THREE.CylinderGeometry(.25,.4,1,5);tg.translate(0,.5,0);
 const cm=new THREE.InstancedMesh(cg,new THREE.MeshLambertMaterial({color:0xffffff}),N);const tm=new THREE.InstancedMesh(tg,new THREE.MeshLambertMaterial({color:0x4a3826}),N);
 const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),V=new THREE.Vector3(),S=new THREE.Vector3(),C=new THREE.Color(),up=new THREE.Vector3(0,1,0);
 T.forEach((t,i)=>{const e=geoElev(g,t[0],t[1]);const r=t[2],ht=t[3];Q.setFromAxisAngle(up,i*1.7);
  V.set(t[0],e+ht-r*1.05,-t[1]);S.set(r*1.05,r*1.3,r*1.05);M.compose(V,Q,S);cm.setMatrixAt(i,M);C.set('#'+t[4]);C.multiplyScalar(1.05);cm.setColorAt(i,C);
  V.set(t[0],e-.2,-t[1]);S.set(1,ht-r*.9,1);M.compose(V,Q,S);tm.setMatrixAt(i,M);});
 if(opt.trees!==false){grp.add(tm);grp.add(cm);}
 const pin=pinXY(h,opt.pin||'middle');const pe=geoElev(g,pin[0],pin[1]);
 const pole=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,7,6),new THREE.MeshLambertMaterial({color:0xf2efe6}));pole.position.set(pin[0],pe+3.5,-pin[1]);grp.add(pole);
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.6),new THREE.MeshLambertMaterial({color:opt.flag||0xd6b26a,side:THREE.DoubleSide}));fl.position.set(pin[0]+1.3,pe+6.2,-pin[1]);grp.add(fl);grp.userData.flag=fl;
 const cup=new THREE.Mesh(new THREE.RingGeometry(.3,1.2,24),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5}));cup.rotation.x=-Math.PI/2;cup.position.set(pin[0],pe+.08,-pin[1]);grp.add(cup);
 if(h.ob){const o=h.ob;const sm=new THREE.MeshLambertMaterial({color:0xffffff});for(let s=(o.s0||0);s<b.L+10;s+=18){const p=toXY(h,s,(o.side==='R'?1:-1)*o.d);const st=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,2.2,5),sm);st.position.set(p[0],geoElev(g,p[0],p[1])+1.1,-p[1]);grp.add(st);}}
 grp.userData.pin=pin;grp.userData.geo=true;return grp;}
const _mk=makeHole;makeHole=function(THREE,h,opt){return h.geo?makeGeoHole(THREE,h,opt):_mk(THREE,h,opt)};
window.BB={HOLES:H,TEES,build,locate,toXY,surface,elevYds,makeHole,mountains,pinXY,DEFAULT_BAG,windComp,playsLike,simulate,advise,putt,greenRead,bearing,mulberry,gauss,gframe,lateral,strokesFrom};
})();
