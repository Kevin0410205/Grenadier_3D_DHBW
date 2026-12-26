const G={hB:.503,hS:.675,mB:.55,mS:1.62,eB:.85,eS:1.11,lB:.0195,lS:.25,gG:.06,gS:.167,zu:.161,Lm:.00855,vE:.216,tp:714,an:.245,ab:.847,ex:.38,norm:.628,tur:.00882,mo:.434,zp:.107,nf:900,rg:1.4},TAU=2*Math.PI,klemm=(v,a,b)=>v<a?a:v>b?b:v,weich=(a,b,x)=>{x=klemm((x-a)/(b-a),0,1);return x*x*(3-2*x)};
class Filter{constructor(){this.a=this.b=0}setze(f,q){let g=Math.tan(Math.PI*Math.min(f,sampleRate*.45)/sampleRate),k=1/q;this.k=k;this.a1=1/(1+g*(g+k));this.a2=g*this.a1;this.a3=g*this.a2;return this}
lauf(v){let c=v-this.b,x=this.a1*this.a+this.a2*c,y=this.b+this.a2*this.a+this.a3*c;this.a=2*x-this.a;this.b=2*y-this.b;this.bp=x*this.k;this.lp=y;return this}}
class Motorklang extends AudioWorkletProcessor{
static get parameterDescriptors(){return[{name:"rpm",defaultValue:0,minValue:0,maxValue:7000,automationRate:"k-rate"},{name:"last",defaultValue:.2,minValue:0,maxValue:1,automationRate:"k-rate"}]}
constructor(){super();this.B=null;this.r=0;this.l=.2;this.lm=.2;this.ph=0;this.z=0;this.K=[];this.P=[];this.tip=0;this.boost=0;this.tw=0;this.t=0;this.s=22222;this.w1=this.w2=0;this.an=0;this.zyl=[1,.9,1.07,.93,1.1,.95];
let R=[[52,1.1,.9],[98,1.9,.75],[176,2.4,.62],[262,2.6,.4],[395,2.6,.26],[560,2.2,.13]];this.R=R.map(([f,q,g])=>({f:new Filter().setze(f,q),g}));this.lp=new Filter().setze(G.tp,.6);this.nl=new Filter().setze(820,.55);this.nh=new Filter().setze(2600,.7);this.ng=new Filter().setze(G.nf,.6);
this.port.onmessage=e=>{let d=e.data;if(d.baenke)this.B=d.baenke.map(b=>({...b,i:0}));if(d.ende)this.aus=!0}}
zufall(){let s=this.s;s^=s<<13;s^=s>>>17;s^=s<<5;this.s=s;return(s>>>0)/4294967296}
zuende(){let r=this.r,T=sampleRate*20/r,c=this.z++%6,w=weich(880,1330,r),B=this.B;
for(let q=0;q<2;q++){let g=q?w:1-w;if(g<.02)continue;let b=B[q];if(c===0&&this.zufall()<.3)b.i=6*Math.floor(this.zufall()*b.m.length/6);let m=b.m[(b.i+c)%b.m.length];c===5&&(b.i=(b.i+6)%b.m.length);
let L=Math.max(Math.min(T,b.T*1.12),sampleRate*G.Lm),v=Math.pow(klemm(r/b.r,.6,4),G.vE),a=Math.pow(T/L,G.norm)*g*(1+(this.zufall()-.5)*G.zu);this.K.push({b,x:m-L*v,v,n:0,N:2*L,a})}
this.P.push({n:0,T,a:this.zyl[c]*(1+(this.zufall()-.5)*G.zp)});this.P.length>5&&this.P.shift()}
process(_,aus,p){let o=aus[0],A=o[0],E=o[1]||o[0],n=A.length;if(this.aus)return!1;if(!this.B){return!0}
let zr=p.rpm[p.rpm.length-1],zl=p.last[p.last.length-1],dt=n/sampleRate,k=1-Math.exp(-dt/.03);this.t+=dt;this.r+=(zr-this.r)*k;this.l+=(zl-this.l)*(1-Math.exp(-dt/.05));let r=Math.max(1,this.r),l=this.l;
this.tip=Math.max(this.tip*Math.exp(-dt/.28),klemm((l-this.lm)*2.2,0,1));this.lm+=(l-this.lm)*(1-Math.exp(-dt/.16));
let bz=l*weich(1100,2500,r);this.boost+=(bz-this.boost)*(1-Math.exp(-dt/(bz>this.boost?.42:.8)));
let x=klemm((r-680)/3520,0,1),leer=1-weich(800,1500,r),lz=.4+.6*l,laeuft=weich(300,620,r);
let gM=laeuft*(G.mB+G.mS*Math.pow(x,.75)*(.5+.5*l))*(.72+.28*lz)*(1+.18*this.tip),gH=laeuft*(G.hB+G.hS*Math.pow(x,.9))*(.3+.7*l+.42*leer)*(1+.55*this.tip),gE=laeuft*(G.eB+G.eS*Math.pow(x,.8))*(.42+.58*l),gL=laeuft*(G.lB+G.lS*Math.pow(x,1.5)*(.3+.7*l)),gG=G.gG+G.gS*x*lz,gT=G.tur*this.boost*this.boost;
let ruhe=1+leer*(.0045*Math.sin(this.t*4.4)+.0035*Math.sin(this.t*7.1+1));let dph=r*ruhe/120/sampleRate,ft=(520+2300*Math.pow(this.boost,.8)*(.55+.45*x))/sampleRate;
for(let i=0;i<n;i++){let a=this.ph;this.ph+=dph;if(Math.floor(this.ph*6)!==Math.floor(a*6)&&r>60)this.zuende();if(this.ph>=1)this.ph-=1;
let m=0,h=0;for(let q of this.K){let X=q.x,j=X|0,f=X-j,M=q.b.M,H=q.b.H;if(j>=0&&j+1<M.length){let w=.5-.5*Math.cos(TAU*q.n/q.N),u=q.a*w;m+=(M[j]+(M[j+1]-M[j])*f)*u;h+=(H[j]+(H[j+1]-H[j])*f)*u}q.x+=q.v;q.n++}
if(this.K.length&&this.K[0].n>=this.K[0].N)this.K=this.K.filter(q=>q.n<q.N);
let s=0,hu=0;for(let q of this.P){let u=q.n/q.T;if(u<2.6){let y=u/G.an,e=y<1?y*y*(3-2*y):Math.exp(-(y-1)*G.ab);s+=e*q.a;hu+=e}q.n++}
let w=this.zufall()*2-1;this.gm=(this.gm||0)+(s-(this.gm||0))*.0009;s-=this.gm;let ex=this.lp.lauf(s).lp*.5;for(let q of this.R)ex+=q.f.lauf(s).bp*q.g*G.rg;
let fl=this.ng.lauf(w).lp*(1-G.mo+G.mo*Math.min(1.4,hu)),nl=this.nl.lauf(w).bp,nh=this.nh.lauf(w).bp;this.tw+=ft;if(this.tw>1)this.tw-=1;
let eng=m*gM+h*gH+(nl*.9+nh*.5)*gL*(.75+.25*Math.min(1.5,hu))+Math.sin(TAU*this.tw)*gT+nh*gT*1.6,exh=ex*gE*G.ex+fl*gG*gE;
A[i]=eng/(1+Math.abs(eng)*.35);E[i]=exh/(1+Math.abs(exh)*.35)}
return!0}}
registerProcessor("grenadier-motor",Motorklang);
