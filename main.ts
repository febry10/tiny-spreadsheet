import{readFileSync as R,writeFileSync as W}from'fs';
const[VE,NA,RF,NM,NU,DV,CI]='#VALUE! #N/A #REF! #NAME? #NUM! #DIV/0! #CIRC!'.split(' ').map(e=>({e})),
E=v=>!!v?.e,
G=v=>isFinite(v)?v:NU,
N=v=>v===+v?v:v==null?0:E(v)?v:v===!!v?+v:(v=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v))?v[2]?+v[1]/100:+v[1]:VE,
T=v=>v===v+''?v:v==null?'':E(v)?v:v===!!v?v?'TRUE':'FALSE':v==0?'0':String(+v.toPrecision(15)),
U=v=>v===!!v?v:E(v)?v:v==null?!1:v===+v?!!v:({TRUE:!0,FALSE:!1})[v.toUpperCase()]??VE,
J=v=>v===+v?0:v===v+''?1:2,
D=(v,o)=>v==null?o===+o?0:o===o+''?'':!1:v,
Q=(a,b)=>{a=D(a,b);b=D(b,a);let x=J(a),y=J(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0},
H=a=>(a=N(V(a)),E(a)?a:Math.trunc(a)),
Z=(a,l,h)=>a.length<l||a.length>h,
TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,
K=s=>{let t=[],m;TR.lastIndex=0;while(TR.lastIndex<s.length&&(m=TR.exec(s)))t.push(m[1]?[0,+m[1]]:m[2]?[1,m[2].slice(1,-1).replaceAll('""','"')]:m[3]?[2,...m[3].replaceAll('$','').split(':').flatMap(x=>[x.charCodeAt(0)-64,+x.slice(1)])]:m[4]?[3,m[4].toUpperCase()]:m[5]);return t},
O={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},
P=s=>{let t=K(s),i=0,
e=m=>{let x=u();for(;;){let o=t[i],w=o&&O[o];if(!w||w<m)return x;i++;x=['b',o,x,e(w+1)]}},
u=()=>{if(t[i]=='-'||t[i]=='+'){let o=t[i++];return['u',o,u()]}let a=p();while(t[i]=='%'){i++;a=['p',a]}return a},
p=()=>{let a=t[i++];if(a=='('){let x=e(1);i++;return x}if(a[0]<2)return['l',a[1]];if(a[0]==2)return a.length>3?['g',a[1],a[2],a[3],a[4]]:['f',a[1],a[2]];if(t[i]=='('){i++;let r=[];if(t[i]!=')'){r.push(e(1));while(t[i]==','){i++;r.push(e(1))}}i++;return['c',a[1],r]}return a[1]=='TRUE'?['l',!0]:a[1]=='FALSE'?['l',!1]:['n']};return e(1)},
V=n=>n[0]=='l'?n[1]:n[0]=='f'?M(n[1],n[2]):n[0]=='g'?VE:n[0]=='n'?NM:n[0]=='u'?(x=>n[1]=='+'?x:(x=N(x),E(x)?x:-x||0))(V(n[2])):n[0]=='p'?(x=>E(x)?x:x/100)(N(V(n[1]))):n[0]=='c'?fn(n[1],n[2]):bn(n[1],V(n[2]),V(n[3])),
bn=(o,a,b)=>o=='&'?(a=T(a),E(a)?a:(b=T(b),E(b)?b:a+b)):'+-*/^'.includes(o)?(a=N(a),E(a)?a:(b=N(b),E(b)?b:o=='+'?G(a+b):o=='-'?G(a-b):o=='*'?G(a*b):o=='/'?b==0?DV:G(a/b):a==0&&b==0?NU:a==0&&b<0?DV:isNaN(a=Math.pow(a,b))?NU:G(a))):E(a)?a:E(b)?b:(a=Q(a,b),o=='='?a==0:o=='<>'?a!=0:o=='<'?a<0:o=='>'?a>0:o=='<='?a<=0:a>=0);
let S;
const M=(c,r)=>{let o=S.get(r*32+c);if(!o)return null;if(o.a===void 0)return o.v;if(o.s){o.t=1;return CI}if(o.v===void 0){o.s=1;o.v=V(o.a);o.s=0;if(o.t)o.v=CI;else if(o.v==null)o.v=0}return o.v},
cs=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(M(c,r));return o},
X=n=>!n?null:n[0]=='g'?n:n[0]=='f'?['g',n[1],n[2],n[1],n[2]]:null,
ns=a=>{let o=[],w;for(let x of a){let q=X(x);if(q)for(let v of cs(q)){if(E(v))w??=v;else if(v===+v)o.push(v)}else{let v=N(V(x));if(E(v))w??=v;else o.push(v)}}return w??o},
lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x==null||E(x)||J(x)!=J(v))continue;let o=Q(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f},
fn=(n,A)=>{let q;
if('SUM AVERAGE MIN MAX'.includes(n)){let x=ns(A);if(E(x))return x;let s=0;for(let v of x)s+=v;return n=='SUM'?G(s):n=='AVERAGE'?x.length?G(s/x.length):DV:x.length?n=='MIN'?Math.min(...x):Math.max(...x):0}
if(n=='COUNT'){let c=0;for(let a of A)if(q=X(a))for(let v of cs(q))v===+v&&c++;else{let v=V(a);if(v===+v||v===!!v||v===v+''&&!E(N(v)))c++}return c}
if(n=='IF'){if(Z(A,2,3))return VE;let c=U(V(A[0]));return E(c)?c:c?V(A[1]):A.length>2?V(A[2]):!1}
if(n=='VLOOKUP'){if(Z(A,3,4))return VE;let v=V(A[0]);if(E(v))return v;if(v==null)return NA;q=X(A[1]);if(!q)return VE;let c=H(A[2]);if(E(c))return c;let p=A.length>3?U(V(A[3])):!0;if(E(p))return p;if(c<1)return VE;if(c>q[3]-q[1]+1)return RF;let k=lk(v,cs(['g',q[1],q[2],q[1],q[4]]),p?1:0);return k<0?NA:M(q[1]+c-1,q[2]+k)}
if(n=='INDEX'){if(Z(A,2,3))return VE;q=X(A[0]);if(!q)return VE;let r=H(A[1]);if(E(r))return r;let c=1;if(A.length>2){c=H(A[2]);if(E(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return VE;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return RF;return M(q[1]+c-1,q[2]+r-1)}
if(n=='MATCH'){if(Z(A,2,3))return VE;let v=V(A[0]);if(E(v))return v;if(v==null)return NA;q=X(A[1]);if(!q)return VE;let t=1;if(A.length>2){t=H(A[2]);if(E(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return NA;let k=lk(v,cs(q),t);return k<0?NA:k+1}
if(n=='CONCAT'){let s='',w;for(let a of A)if(q=X(a))for(let v of cs(q)){let t=T(v);if(E(t))w??=t;else s+=t}else{let t=T(V(a));if(E(t))w??=t;else s+=t}return w??s}
if(n=='LEFT'||n=='RIGHT'){if(Z(A,1,2))return VE;let t=T(V(A[0]));if(E(t))return t;let c=A.length>1?H(A[1]):1;if(E(c))return c;if(c<0)return VE;return n=='LEFT'?t.slice(0,c):c?t.slice(-c):''}
if(n=='LEN'){if(Z(A,1,1))return VE;let t=T(V(A[0]));return E(t)?t:t.length}
if(n=='DATE'){if(Z(A,3,3))return VE;let p=[];for(let a of A){let x=H(a);if(E(x))return x;p.push(x)}if(p[0]<1900||p[0]>9999)return NU;let s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s<61||s>2958465?NU:s}
if('YEAR MONTH DAY'.includes(n)){if(Z(A,1,1))return VE;let v=N(V(A[0]));if(E(v))return v;v=Math.floor(v);if(v<61||v>2958465)return NU;let d=new Date(864e5*(v-25569));return n=='YEAR'?d.getUTCFullYear():n=='MONTH'?d.getUTCMonth()+1:d.getUTCDate()}
return NM},
run=s=>{S=new Map();let F=[],o=[];
for(let l of s.split('\n')){if(!l)continue;let[r,c]=l.split('\t'),C=r.charCodeAt(0)-64,R2=+r.slice(1),f=c[0]=='=';S.set(R2*32+C,f?{a:P(c.slice(1))}:{v:c[0]=="'"?c.slice(1):c=='TRUE'?!0:c=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(c)?+c:c});if(f)F.push([r,C,R2])}
for(let x of F){let v=M(x[1],x[2]);o.push(x[0]+'\t'+(E(v)?v.e:v===!!v?v?'TRUE':'FALSE':v===v+''?JSON.stringify(v):String(v||0)))}return o.join('\n')+(o.length?'\n':'')};
let d='/input';try{R(d+'/seed.json')}catch{d='.'}
let ids='i001 i002 i003 i004 i005 i006 i007 i008 i009 i010'.split(' ');try{ids=JSON.parse(R(d+'/instances.json')).instances.map(x=>x.id)}catch{}
for(let id of ids)W('/output/'+id+'/values.txt',run(R(d+'/'+id+'/workbook.txt','utf8')));
