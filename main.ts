import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),X=v=>v?.e!==undefined,VL='#VALUE!',DV='#DIV/0!',RF='#REF!',NM='#NAME?',NA='#N/A',NU='#NUM!',CI='#CIRC!';
const TOK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)],fl=Math.floor;
const E0=Date.UTC(1899,11,30);
function P(src){
const T=[];let m;TOK.lastIndex=0;
while(TOK.lastIndex<src.length){
if(/^\s*$/.test(src.slice(TOK.lastIndex)))break;
if(!(m=TOK.exec(src)))throw 0;
T.push(m);
}
let i=0;
const o=v=>T[i]&&T[i][5]===v;
const B=(nx,ops)=>()=>{let a=nx();while(ops.includes(T[i]?.[5]))a=['b',T[i++][5],a,nx()];return a;};
const p=()=>{
const t=T[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){
const[a,b]=t[3].replaceAll('$','').split(':').map(at);
return b?['g',a[0],a[1],b[0],b[1]]:['r',a[0],a[1]];
}
if(t[4]){
const w=t[4].toUpperCase();
if(o('(')){
i++;const a=[];
while(!o(')')){a.push(k());if(o(','))i++;}
i++;
return['f',w,a];
}
if(w==='TRUE'||w==='FALSE')return['l',w==='TRUE'];
return['w',w];
}
if(t[5]==='('){const e=k();i++;return e;}
throw 0;
};
const u=()=>(o('-')||o('+')?['n',T[i++][5],u()]:p());
const c=()=>{let a=u();while(o('%')){i++;a=['p',a];}return a;};
const k=B(B(B(B(B(c,'^'),'*/'),'+-'),'&'),['=','<>','<','>','<=','>=']);
return k();
}
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const F=x=>isFinite(x)?x:E(NU);
function W(t){
const c=[];
for(const line of t.split('\n').filter(Boolean)){
const k=line.indexOf('\t');
c.push({ref:line.slice(0,k),c:line.charCodeAt(0)-64,r:+line.slice(1,k),content:line.slice(k+1)});
}
const m=new Map();
for(const cell of c){
const s=cell.content,f=s[0]==='=';
m.set(cell.r*32+cell.c,{...cell,f,ast:f?P(s.slice(1)):null,val:f?undefined:s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s});
}
const w=[];
const V=(c,r)=>{
const x=m.get(r*32+c);
if(!x)return null;
if(!x.f)return x.val;
if(x.val!==undefined)return x.val;
if(w.includes(x))return E(CI);
w.push(x);
const v=U(x.ast);
w.pop();
return x.val=v===null?0:v;
};
const N=v=>{
if(typeof v=='number')return v;
if(v===null)return 0;
if(X(v))return v;
if(typeof v=='boolean')return v?1:0;
const q=NT.exec(v);
return q?q[2]?+q[1]/100:+q[1]:E(VL);
};
const T=v=>{
if(typeof v=='string')return v;
if(v===null)return'';
if(X(v))return v;
if(typeof v=='boolean')return v?'TRUE':'FALSE';
return String(+v.toPrecision(15));
};
const B=v=>{
if(typeof v=='boolean')return v;
if(X(v))return v;
if(v===null)return false;
if(typeof v=='number')return v!==0;
return(v=v.toUpperCase())==='TRUE'?true:v==='FALSE'?false:E(VL);
};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const nz=(v,o)=>v===null?(typeof o=='number'?0:typeof o=='string'?'':false):v;
const O=(a,b)=>{
a=nz(a,b);b=nz(b,a);
const ra=rk(a),rb=rk(b);
if(ra!==rb)return ra<rb?-1:1;
if(ra===1){a=a.toLowerCase();b=b.toLowerCase();}
return a<b?-1:a>b?1:0;
};
const R=n=>n[0]==='g'?n.slice(1):n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
const C=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o;};
const M=args=>{
const o=[];
for(const a of args){
const q=R(a);
if(q){
const t=w.at(-1);
if(t&&q[0]<=t.c&&t.c<=q[2]&&q[1]<=t.r&&t.r<=q[3])return E(CI);
for(const v of C(q)){if(X(v))return v;if(typeof v=='number')o.push(v);}
}
else{const v=N(U(a));if(X(v))return v;o.push(v);}
}
return o;
};
const L=(v,l,t)=>{
let f=-1;
for(let k=0;k<l.length;k++){
const x=l[k];
if(x===null||X(x)||rk(x)!==rk(v))continue;
const o=O(x,v);
if(t===0){if(o===0)return k;}
else if(t===1?o<=0:o>=0)f=k;
else break;
}
return f;
};
const H=v=>X(v)?v:Math.trunc(v);
const ri=x=>H(N(U(x)));
const S=(a,left)=>{
const t=T(U(a[0]));if(X(t))return t;
const n=a.length===2?ri(a[1]):1;if(X(n))return n;
if(n<0)return E(VL);
return left?t.slice(0,n):n===0?'':t.slice(-n);
};
const Y=(a,k)=>{
let n=N(U(a[0]));if(X(n))return n;
n=fl(n);
if(n<61||n>2958465)return E(NU);
const d=new Date(E0+n*864e5);
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];
};
const A={
SUM:a=>{const x=M(a);if(X(x))return x;return F(x.reduce((s,v)=>s+v,0));},
AVERAGE:a=>{const x=M(a);if(X(x))return x;if(!x.length)return E(DV);return F(x.reduce((s,v)=>s+v,0)/x.length);},
MIN:a=>{const x=M(a);if(X(x))return x;return x.length?Math.min(...x):0;},
MAX:a=>{const x=M(a);if(X(x))return x;return x.length?Math.max(...x):0;},
COUNT:a=>{
let n=0;
for(const x of a){
const q=R(x);
if(q){for(const v of C(q))if(typeof v=='number')n++;continue;}
const v=U(x);
if(typeof v=='number')n++;
else if(typeof v=='boolean'||(typeof v=='string'&&!X(N(v))))n++;
}
return n;
},
IF:a=>{
const c=B(U(a[0]));if(X(c))return c;
if(c)return U(a[1]);
return a.length===3?U(a[2]):false;
},
VLOOKUP:a=>{
const v=U(a[0]);if(X(v))return v;if(v===null)return E(NA);
const q=R(a[1]);if(!q)return E(VL);
const col=ri(a[2]);if(X(col))return col;
const ap=a.length===4?B(U(a[3])):true;if(X(ap))return ap;
if(col<1)return E(VL);
if(col>q[2]-q[0]+1)return E(RF);
const k=L(v,C([q[0],q[1],q[0],q[3]]),ap?1:0);
if(k<0)return E(NA);
return V(q[0]+col-1,q[1]+k);
},
INDEX:a=>{
const q=R(a[0]);if(!q)return E(VL);
let row=ri(a[1]);if(X(row))return row;
let col=1;
if(a.length===3){col=ri(a[2]);if(X(col))return col;}
else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1;}
if(row<1||col<1)return E(VL);
if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return E(RF);
return V(q[0]+col-1,q[1]+row-1);
},
MATCH:a=>{
const v=U(a[0]);if(X(v))return v;if(v===null)return E(NA);
const q=R(a[1]);if(!q)return E(VL);
let t=1;
if(a.length===3){t=ri(a[2]);if(X(t))return t;t=Math.sign(t);}
if(q[1]!==q[3]&&q[0]!==q[2])return E(NA);
const k=L(v,C(q),t);
return k<0?E(NA):k+1;
},
CONCAT:a=>{
let s='';
for(const x of a){
const q=R(x);
for(const v of q?C(q):[U(x)]){
const t=T(v);if(X(t))return t;s+=t;
}
}
return s;
},
LEFT:a=>S(a,1),
RIGHT:a=>S(a,0),
LEN:a=>{
const t=T(U(a[0]));return X(t)?t:t.length;
},
DATE:a=>{
const p=[];
for(const x of a){const v=ri(x);if(X(v))return v;p.push(v);}
const[y,mo,d]=p;
if(y<1900||y>9999)return E(NU);
const t=y*12+mo-1,yy=fl(t/12);
const s=(Date.UTC(yy,t-yy*12,1)-E0)/864e5+(d-1);
if(s<61||s>2958465)return E(NU);
return s;
},
YEAR:a=>Y(a,0),
MONTH:a=>Y(a,1),
DAY:a=>Y(a,2),
};
function U(n){
switch(n[0]){
case 'l':return n[1];
case 'r':return V(n[1],n[2]);
case 'g':return E(VL);
case 'w':return E(NM);
case 'n':{
const v=U(n[2]);
if(n[1]==='+')return v;
const x=N(v);
return X(x)?x:-x;
}
case 'p':{
const x=N(U(n[1]));
return X(x)?x:x/100;
}
case 'f':{
const f=A[n[1]];
return f?f(n[2]):E(NM);
}
case 'b':return K(n[1],U(n[2]),U(n[3]));
}
}
function K(op,a,b){
if(op==='&'){
const s=T(a),t=T(b);
return X(s)?s:X(t)?t:s+t;
}
if(!'+-*/^'.includes(op)){
if(X(a))return a;
if(X(b))return b;
const o=O(a,b);
return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0;
}
const x=N(a);if(X(x))return x;
const y=N(b);if(X(y))return y;
if(op==='/')return y===0?E(DV):F(x/y);
if(op!=='^')return F({'+':x+y,'-':x-y,'*':x*y}[op]);
if(x===0&&y<=0)return y===0?E(NU):E(DV);
const p=Math.pow(x,y);
return p!==p?E(NU):F(p);
}
const G=v=>X(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':String(v);
return c.filter(x=>x.content[0]==='=').map(x=>`${x.ref}\t${G(V(x.c,x.r))}\n`).join('');
}
for(const id of fs.readdirSync(I)){
fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
}
