import*as s from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const $=v=>typeof v;
const E=v=>v!==null&&$(v)==='object';
const VE={e:'#VALUE!'},NA={e:'#N/A'},RF={e:'#REF!'},NM={e:'#NAME?'},NU={e:'#NUM!'},DV={e:'#DIV/0!'},CI={e:'#CIRC!'};
const G=x=>isFinite(x)?x:NU,W=v=>E(v)?v:Math.trunc(v);
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const L=a=>[a.charCodeAt(0)-64,+a.slice(1)];
const K=a=>{const t=[];let m;TR.lastIndex=0;while(TR.lastIndex<a.length&&(m=TR.exec(a)))t.push([...m]);return t};
const R=a=>{const t=K(a);let i=0;
const op=v=>t[i]&&t[i][5]===v;
const bin=(n,o)=>()=>{let x=n();while(t[i]&&o.includes(t[i][5]))x=['b',t[i++][5],x,n()];return x};
const p=()=>{const m=t[i++];if(!m)throw 0;
if(m[1])return['l',+m[1]];
if(m[2])return['l',m[2].slice(1,-1).replaceAll('""','"')];
if(m[3]){const q=m[3].replaceAll('$','').split(':'),b=L(q[0]),c=q[1]?L(q[1]):b;return q[1]?['g',Math.min(b[0],c[0]),Math.min(b[1],c[1]),Math.max(b[0],c[0]),Math.max(b[1],c[1])]:['f',b[0],b[1]]}
if(m[4]){const w=m[4].toUpperCase();if(op('(')){i++;const A=[];if(!op(')')){A.push(e());while(op(',')){i++;A.push(e())}}if(!op(')'))throw 0;i++;return['c',w,A]}return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['m',w]}
if(m[5]==='('){const z=e();if(!op(')'))throw 0;i++;return z}
throw 0};
const u=()=>op('-')||op('+')?['u',t[i++][5],u()]:p();
const q=()=>{let a=u();while(op('%')){i++;a=['p',a]}return a};
const e=bin(bin(bin(bin(bin(q,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
const z=e();if(i<t.length)throw 0;return z};
const V=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if($(v)==='number')return v;if(v===null)return 0;if(E(v))return v;if($(v)==='boolean')return v?1:0;const m=V.exec(v);return m?m[2]==='%'?+m[1]/100:+m[1]:VE};
const T=v=>$(v)==='string'?v:v===null?'':E(v)?v:$(v)==='boolean'?(v?'TRUE':'FALSE'):String(+v.toPrecision(15));
const U=v=>{if($(v)==='boolean'||E(v))return v;if(v===null)return false;if($(v)==='number')return v!==0;v=v.toUpperCase();return v==='TRUE'?true:v==='FALSE'?false:VE};
const J=v=>$(v)==='number'?0:$(v)==='string'?1:2;
const Q=(a,b)=>{if(a===null)a=$(b)==='number'?0:$(b)==='string'?'':false;if(b===null)b=$(a)==='number'?0:$(a)==='string'?'':false;const x=J(a),y=J(b);if(x!==y)return x<y?-1:1;if(x===1){const l=a.toLowerCase(),m=b.toLowerCase();return l<m?-1:l>m?1:0}return a<b?-1:a>b?1:0};
const Y=v=>E(v)?v.e:$(v)==='boolean'?(v?'TRUE':'FALSE'):$(v)==='string'?JSON.stringify(v):String(v||0);
function H(text){const at=[],fs=[];for(const line of text.split('\n')){if(!line)continue;const b=line.indexOf('\t'),r=line.slice(0,b),c=r.charCodeAt(0)-64,n=+r.slice(1),s=line.slice(b+1),f=s[0]==='=';const o={c,r:n,f,ref:r};at[n*32+c]=o;if(f){o.a=R(s.slice(1));fs.push(o)}else o.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s}
const k=(c,r)=>r*32+c;
const vl=(c,r)=>{const o=at[k(c,r)];if(!o)return null;if(!o.f)return o.v;if(o.s)return CI;if(o.v!==undefined)return o.v;o.s=1;const v=ev(o.a);o.s=0;return o.v=v==null?0:v};
const rc=n=>n[0]==='g'?n:n[0]==='f'?['g',n[1],n[2],n[1],n[2]]:null;
const cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(vl(c,r));return o};
const ns=A=>{const o=[];for(const a of A){const q=rc(a);if(q){for(const v of cs(q)){if(E(v))return v;if($(v)==='number')o.push(v)}}else{const v=N(ev(a));if(E(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let x=0;x<l.length;x++){const z=l[x];if(z===null||E(z)||J(z)!==J(v))continue;const o=Q(z,v);if(t===0){if(o===0)return x}else if(t===1?o<=0:o>=0)f=x;else break}return f};
const fn=(m,A)=>{const n=A.length,cc=(a,b)=>n<a||n>b;
if(m==='SUM'||m==='AVERAGE'||m==='MIN'||m==='MAX'){const x=ns(A);if(!Array.isArray(x))return x;let s=0,l=x.length;x.forEach(v=>s+=v);if(m==='SUM')return G(s);if(m==='AVERAGE')return l?G(s/l):DV;return l?(m==='MIN'?Math.min(...x):Math.max(...x)):0}
if(m==='COUNT'){let n2=0;for(const a of A){const q=rc(a);if(q){for(const v of cs(q))if($(v)==='number')n2++;continue}const v=ev(a),t=$(v);if(t==='number')n2++;else if(t==='boolean'||t==='string'&&!E(N(v)))n2++}return n2}
if(m==='IF'){if(cc(2,3))return VE;const c=U(ev(A[0]));if(E(c))return c;return c?ev(A[1]):n===3?ev(A[2]):false}
if(m==='VLOOKUP'){if(cc(3,4))return VE;const v=ev(A[0]);if(E(v))return v;if(v===null)return NA;const q=rc(A[1]);if(!q)return VE;const c=W(N(ev(A[2])));if(E(c))return c;const p=n===4?U(ev(A[3])):true;if(E(p))return p;if(c<1)return VE;if(c>q[3]-q[1]+1)return RF;const j=lk(v,cs(['g',q[1],q[2],q[1],q[4]]),p?1:0);if(j<0)return NA;return vl(q[1]+c-1,q[2]+j)}
if(m==='INDEX'){if(cc(2,3))return VE;const q=rc(A[0]);if(!q)return VE;let r=W(N(ev(A[1])));if(E(r))return r;let c=1;if(n===3){c=W(N(ev(A[2])));if(E(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return VE;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return RF;return vl(q[1]+c-1,q[2]+r-1)}
if(m==='MATCH'){if(cc(2,3))return VE;const v=ev(A[0]);if(E(v))return v;if(v===null)return NA;const q=rc(A[1]);if(!q)return VE;let t=1;if(n===3){t=W(N(ev(A[2])));if(E(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return NA;const j=lk(v,cs(q),t);return j<0?NA:j+1}
if(m==='CONCAT'){let s2='';for(const a of A){const q=rc(a);for(const v of q?cs(q):[ev(a)]){const t=T(v);if(E(t))return t;s2+=t}}return s2}
if(m==='LEFT'||m==='RIGHT'){if(cc(1,2))return VE;const t=T(ev(A[0]));if(E(t))return t;const w=n===2?W(N(ev(A[1]))):1;if(E(w))return w;if(w<0)return VE;return m==='LEFT'?t.slice(0,w):w===0?'':t.slice(-w)}
if(m==='LEN'){if(cc(1,1))return VE;const t=T(ev(A[0]));return E(t)?t:t.length}
if(m==='DATE'){if(cc(3,3))return VE;const p=[];for(const a of A){const x=W(N(ev(a)));if(E(x))return x;p.push(x)}if(p[0]<1900||p[0]>9999)return NU;const z=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;if(z!==z||z<61||z>2958465)return NU;return z}
if(m==='YEAR'||m==='MONTH'||m==='DAY'){if(cc(1,1))return VE;let v=N(ev(A[0]));if(E(v))return v;v=Math.floor(v);if(v<61||v>2958465)return NU;const d=new Date(864e5*(v-25569));return m==='YEAR'?d.getUTCFullYear():m==='MONTH'?d.getUTCMonth()+1:d.getUTCDate()}
return NM};
const bn=(o,a,b)=>{if(o==='&'){const x=T(a);if(E(x))return x;const y=T(b);return E(y)?y:x+y}if(o==='='||o==='<>'||o==='<'||o==='>'||o==='<='||o==='>='){if(E(a))return a;if(E(b))return b;const q=Q(a,b);return{'=':q===0,'<>':q!==0,'<':q<0,'>':q>0,'<=':q<=0,'>=':q>=0}[o]}const x=N(a);if(E(x))return x;const y=N(b);if(E(y))return y;if(o==='+')return G(x+y);if(o==='-')return G(x-y);if(o==='*')return G(x*y);if(o==='/')return y===0?DV:G(x/y);if(x===0&&y===0)return NU;if(x===0&&y<0)return DV;const p=Math.pow(x,y);return p!==p?NU:G(p)};
function ev(n){switch(n[0]){case'l':return n[1];case'f':return vl(n[1],n[2]);case'g':return VE;case'm':return NM;case'u':{let x=ev(n[2]);if(n[1]==='+')return x;x=N(x);return E(x)?x:-x||0}case'p':{const x=N(ev(n[1]));return E(x)?x:x/100}case'c':return fn(n[1],n[2]);case'b':return bn(n[1],ev(n[2]),ev(n[3]))}}
return fs.map(o=>o.ref+'\t'+Y(vl(o.c,o.r))+'\n').join('')}
for(const id of s.readdirSync(I).sort()){const o=H(s.readFileSync(I+'/'+id+'/workbook.txt','utf8'));s.mkdirSync(O+'/'+id,{recursive:true});s.writeFileSync(O+'/'+id+'/values.txt',o)}
