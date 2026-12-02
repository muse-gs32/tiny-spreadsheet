import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const V='#VALUE!',H='#NUM!',J='#N/A',K='#REF!',L='#DIV/0!';
const E=c=>{throw{e:c};};
let cells,cyc;
const tn=v=>{if(typeof v==='number')return v;if(typeof v==='boolean')return v?1:0;if(v===null)return 0;const t=v.trim();if(!/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?%?$/.test(t))E(V);return Number(t.replace('%',''))/(t.endsWith('%')?100:1);};
const tt=v=>typeof v==='string'?v:v===null?'':typeof v==='boolean'?v?'TRUE':'FALSE':String(+v.toPrecision(15));
const tb=v=>{if(typeof v==='boolean')return v;if(typeof v==='number')return v!==0;if(v===null)return false;return{true:true,false:false}[v.toLowerCase()]??E(V);};
const tk=s=>s.match(/"([^"]|"")*"|[\d.]+|[A-Za-z$][A-Za-z0-9_$]*|<>|<=|>=|[^\s]/g)||[];
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const rr=w=>{const m=/^\$?([A-Z])\$?([1-9]\d{0,2})$/.exec(w);return m?[m[1].charCodeAt(0)-65,+m[2]]:0;};
const ps=s=>{const U=tk(s);let p=0;const pk=()=>U[p],nx=()=>U[p++];
const ex=bp=>{let t=nx(),l;
if(!t)throw 0;
if(!isNaN(+t))l=+t;
else if(t[0]==='"')l=t.slice(1,-1).replace(/""/g,'"');
else if(t==='('){l=ex(0);if(nx()!==')')throw 0;}
else if(t==='-'||t==='+'){const e=ex(6);l=t==='-'?['~',e]:e;}
else if(/^[A-Za-z$]/.test(t)){
if(t==='TRUE'||t==='FALSE')l=t==='TRUE';
else if(pk()==='('){nx();const a=[];if(pk()!==')'){for(;;){a.push(ex(0));if(pk()===','){nx();continue;}break;}}if(nx()!==')')throw 0;l=['C',t.toUpperCase(),a];}
else{const m=rr(t);if(m){l=['R',m[0],m[1]];if(pk()===':'){nx();const n=rr(nx());if(!n)throw 0;l=['G',Math.min(m[0],n[0]),Math.min(m[1],n[1]),Math.max(m[0],n[0]),Math.max(m[1],n[1])];}}else l=['E'];}}
else throw 0;
for(;;){const t=pk();if(t==='%'){nx();l=['%',l];continue;}if(!t)break;const b=BP[t];if(!(b>=bp))break;nx();l=[t,l,ex(b+1)];}
return l;};
const e=ex(0);if(p!==U.length)throw 0;return e;};
const cv=k=>{if(cyc.has(k))E('#CIRC!');const c=cells.get(k);if(!c)return null;if(c.f){if(!c.a)E(V);const v=ev(c.a);c.v=v;c.f=0;return v;}return c.v;};
const ev=n=>{if(!Array.isArray(n))return n;const t=n[0];if(t==='R')return cv(n[2]*26+n[1]);if(t==='G')E(V);if(t==='E')E('#NAME?');if(t==='~'||t==='%'){const x=tn(ev(n[1])),y=t==='~'?-x:x/100;if(!isFinite(y))E(H);return y;}if(t==='C')return cl(n);return bn(n);};
const ar=(op,a,b)=>{a=tn(a);b=tn(b);let v;if(op==='/'){if(b===0)E(L);v=a/b;}else if(op==='^'){if(a===0&&b===0)E(H);if(a===0&&b<0)E(L);v=Math.pow(a,b);if(v!==v)E(H);}else v=op==='+'?a+b:op==='-'?a-b:a*b;if(!isFinite(v))E(H);return v;};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const cvv=(a,b)=>{const ra=rk(a),rb=rk(b);if(ra!==rb)return ra<rb?-1:1;if(typeof a==='number')return a<b?-1:a>b?1:0;if(typeof a==='string'){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0;}return a===b?0:a?1:-1;};
const bz=(v,o)=>v===null?(typeof o==='number'?0:typeof o==='string'?'':false):v;
const cp=(op,l,r)=>{l=bz(l,r);r=bz(r,l);const c=cvv(l,r);return op==='='?c===0:op==='<>'?c!==0:op==='<'?c<0:op==='>'?c>0:op==='<='?c<=0:c>=0;};
const bn=n=>{const op=n[0],l=ev(n[1]),r=ev(n[2]);if(op==='&')return tt(l)+tt(r);if('+-*/^'.includes(op))return ar(op,l,r);return cp(op,l,r);};
const rB=a=>Array.isArray(a)?a[0]==='R'?[a[1],a[2],a[1],a[2]]:a[0]==='G'?[a[1],a[2],a[3],a[4]]:null:null;
const kB=b=>{const k=[];for(let r=b[1];r<=b[3];r++)for(let c=b[0];c<=b[2];c++)k.push(r*26+c);return k;};
const lk=(v,vs,t)=>{let b=-1;for(let i=0;i<vs.length;i++){const x=vs[i];if(typeof x!==typeof v)continue;const c=cvv(x,v);if(t===0){if(c===0)return i;}else if(t===1){if(c<=0)b=i;else break;}else{if(c>=0)b=i;else break;}}return b;};
const ea=(A,f)=>{for(const a of A){const b=rB(a);if(b){for(const k of kB(b))f(cv(k),1);}else f(ev(a),0);}};
const se=f=>{try{return f()}catch{}};
const ia=a=>Math.trunc(tn(ev(a)));
const cl=n=>{const nm=n[1],A=n[2];
if(nm==='SUM'||nm==='AVERAGE'||nm==='MIN'||nm==='MAX'){if(!A.length)E(V);let s=0,c=0,mn=1/0,mx=-1/0;ea(A,(v,r)=>{let x;if(r){if(typeof v!=='number')return;x=v;}else x=tn(v);s+=x;c++;if(x<mn)mn=x;if(x>mx)mx=x;});const q=nm==='SUM'?s:nm==='AVERAGE'?c?s/c:E(L):!c?0:nm==='MIN'?mn:mx;if(!isFinite(q))E(H);return q;}
if(nm==='COUNT'){if(!A.length)E(V);let c=0;for(const a of A){const b=rB(a);if(b){for(const k of kB(b)){if(typeof se(()=>cv(k))==='number')c++;}}else{const v=se(()=>ev(a));if(v!=null&&se(()=>tn(v))!=null)c++;}}return c;}
if(nm==='CONCAT'){if(!A.length)E(V);let o='';ea(A,v=>{o+=tt(v);});return o;}
if(nm==='IF'){if(A.length<2||A.length>3)E(V);if(tb(ev(A[0])))return ev(A[1]);return A.length===3?ev(A[2]):false;}
if(nm==='VLOOKUP'){if(A.length<3||A.length>4)E(V);const v=ev(A[0]);if(v===null)E(J);const b=rB(A[1]);if(!b)E(V);const ci=ia(A[2]);let ap=true;if(A.length===4)ap=tb(ev(A[3]));const w=b[2]-b[0]+1;if(ci<1)E(V);if(ci>w)E(K);const p=lk(v,kB([b[0],b[1],b[0],b[3]]).map(k=>se(()=>cv(k))),ap?1:0);if(p<0)E(J);return cv((b[1]+p)*26+b[0]+ci-1);}
if(nm==='INDEX'){if(A.length<2||A.length>3)E(V);const b=rB(A[0]);if(!b)E(V);let ri=1,ci=1;if(A.length===2){const k=ia(A[1]);if(b[1]===b[3]&&b[2]>b[0])ci=k;else ri=k;}else{ri=ia(A[1]);ci=ia(A[2]);}if(ri<1||ci<1)E(V);if(ri>b[3]-b[1]+1||ci>b[2]-b[0]+1)E(K);return cv((b[1]+ri-1)*26+b[0]+ci-1);}
if(nm==='MATCH'){if(A.length<2||A.length>3)E(V);const v=ev(A[0]);if(v===null)E(J);const b=rB(A[1]);if(!b)E(V);let t=1;if(A.length===3)t=Math.sign(ia(A[2]));if(b[3]>b[1]&&b[2]>b[0])E(J);const p=lk(v,kB(b).map(k=>se(()=>cv(k))),t);if(p<0)E(J);return p+1;}
if(nm==='LEFT'||nm==='RIGHT'){if(!A.length||A.length>2)E(V);const t=tt(ev(A[0]));let k=1;if(A.length===2)k=ia(A[1]);if(k<0)E(V);return nm==='LEFT'?t.slice(0,k):k===0?'':t.slice(-k);}
if(nm==='LEN'){if(A.length!==1)E(V);return tt(ev(A[0])).length;}
if(nm==='DATE'){if(A.length!==3)E(V);const Y=ia(A[0]),Mo=ia(A[1]),D=ia(A[2]);if(Y<1900||Y>9999)E(H);const f=Date.UTC(Y,Mo-1,D)/864e5,s=f+25569-(f<-25508?1:0);if(!(s>=61&&s<=2958465))E(H);return s;}
if(nm==='YEAR'||nm==='MONTH'||nm==='DAY'){if(A.length!==1)E(V);const s=Math.floor(tn(ev(A[0])));if(s<61||s>2958465)E(H);const g=new Date((-25569+s)*864e5);return nm==='YEAR'?g.getUTCFullYear():nm==='MONTH'?g.getUTCMonth()+1:g.getUTCDate();}
return E('#NAME?');};
const rf=n=>{if(!Array.isArray(n))return[];const t=n[0];if(t==='R')return[n[2]*26+n[1]];if(t==='G')return kB([n[1],n[2],n[3],n[4]]);if(t==='C')return n[2].flatMap(rf);if(t==='~'||t==='%')return rf(n[1]);if(n.length===3)return rf(n[1]).concat(rf(n[2]));return[];};
const fm=v=>v&&v.e?v.e:v===null?'0':typeof v==='string'?JSON.stringify(v):typeof v==='boolean'?v?'TRUE':'FALSE':String(v);
const rS=k=>String.fromCharCode(65+k%26)+Math.floor(k/26);
const rn=t=>{cells=new Map();const ord=[];for(const ln of t.split('\n')){if(!ln)continue;const i=ln.indexOf('\t'),c=ln.charCodeAt(0)-65,r=+ln.slice(1,i),k=r*26+c,ct=ln.slice(i+1);if(ct[0]==='='){let a=null;try{a=ps(ct.slice(1));}catch{}cells.set(k,{f:1,a});ord.push(k);}else cells.set(k,{v:ct[0]==="'"?ct.slice(1):{TRUE:true,FALSE:false}[ct]??(ct&&!isNaN(+ct)?+ct:ct)});}const ed=new Map();for(const[k,x]of cells)if(x.f&&x.a){const o=rf(x.a);ed.set(k,o.filter(y=>cells.get(y)?.f));}cyc=new Set();for(const k of ed.keys()){const seen=new Set(),st=[...ed.get(k)];let f=0;while(st.length){const x=st.pop();if(x===k){f=1;break;}if(seen.has(x))continue;seen.add(x);for(const y of ed.get(x))st.push(y);}if(f)cyc.add(k);}let o='';for(const k of ord){let v;try{v=cv(k);}catch(x){v=x&&x.e?x:{e:V};}o+=rS(k)+'\t'+fm(v)+'\n';}return o;};
for(const id of readdirSync(I).sort()){mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',rn(readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
