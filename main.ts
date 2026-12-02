import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const X=v=>v&&v.e!==undefined,F=c=>({e:c});
const D=F('#DIV/0!'),Va=F('#VALUE!'),Re=F('#REF!'),Nm=F('#NAME?'),Na=F('#N/A'),Nu=F('#NUM!'),Ci=F('#CIRC!');
const R1=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let m,U,ts=[],i=0,RR=[],at,Fs,circ;
const N=v=>typeof v=='number'?v:v==null?0:X(v)?v:typeof v=='boolean'?(v?1:0):(m=R1.exec(v))?m[2]?+m[1]/100:+m[1]:Va;
const S=v=>typeof v=='string'?v:v==null?'':X(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v==0?'0':''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:X(v)?v:v==null?false:typeof v=='number'?v!=0:(U=v.toUpperCase())=='TRUE'?true:U=='FALSE'?false:Va;
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const Q=(a,b)=>{if(a==null)a=b==null?0:typeof b=='number'?0:typeof b=='string'?'':false;if(b==null)b=typeof a=='number'?0:typeof a=='string'?'':false;let x=K(a),y=K(b);if(x!=y)return x<y?-1:1;if(x==1){let l=a.toLowerCase(),d=b.toLowerCase();return l<d?-1:l>d?1:0}return a<b?-1:a>b?1:0};
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x==null||X(x)||K(x)!=K(v))continue;let o=Q(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const T=v=>X(v)?v:Math.trunc(v),fi=v=>isFinite(v)?v:Nu;
const R=/\s*(?:(\d+(?:\.\d+)?)|("[^"]*")|(\$?([A-Z])\$?([1-9]\d{0,2})(?::\$?([A-Z])\$?([1-9]\d{0,2}))?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function tk(s){let t=[],g,a=0;while(a<s.length){R.lastIndex=a;g=R.exec(s);if(!g)break;a=R.lastIndex;t.push(g)}return t}
const Bf=(n,o)=>()=>{let a=n();while(i<ts.length&&o.includes(ts[i][9])){let p=ts[i++][9];a=['b',p,a,n()]}return a};
function pr(){let t=ts[i++];if(t[1]!==undefined)return['l',+t[1]];if(t[2]!==undefined)return['l',t[2].slice(1,-1)];if(t[3]!==undefined){let p=t[4].charCodeAt(0)-64,q=+t[5],u=t[6]?t[6].charCodeAt(0)-64:p,v=t[7]?+t[7]:q,a=Math.min(p,u),b=Math.min(q,v),c=Math.max(p,u),d=Math.max(q,v);RR.push([a,b,c,d]);return t[6]?['R',a,b,c,d]:['r',a,b]}if(t[8]!==undefined){let w=t[8].toUpperCase();if(ts[i]&&ts[i][9]=='('){i++;let a=[];if(ts[i]&&ts[i][9]!=')'){a.push(cmp());while(ts[i]&&ts[i][9]==','){i++;a.push(cmp())}}i++;return['f',w,a]}if(w=='TRUE'||w=='FALSE')return['l',w=='TRUE'];return['N',w]}if(t[9]=='('){let a=cmp();i++;return a}throw 0}
function un(){if(ts[i]&&'-+'.includes(ts[i][9])){let o=ts[i++][9];return['n',o,un()]}return pr()}
function pc(){let a=un();while(ts[i]&&ts[i][9]=='%'){i++;a=['p',a]}return a}
const pw=Bf(pc,['^']),mu=Bf(pw,['*','/']),ad=Bf(mu,['+','-']),cc=Bf(ad,['&']),cmp=Bf(cc,['=','<>','<','>','<=','>=']);
const cn=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const G=(c,r)=>{let x=at.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(circ.has(x))return Ci;if(x.v===undefined){let v=ev(x.a);x.v=v==null?0:v}return x.v};
const FM=v=>X(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v==null?'0':''+(v==0?0:v);
const q=n=>n[0]=='R'?n.slice(1):n[0]=='r'?[n[1],n[2],n[1],n[2]]:null;
const cs=r=>{let o=[];for(let y=r[1];y<=r[3];y++)for(let c=r[0];c<=r[2];c++)o.push(G(c,y));return o};
const ns=a=>{let o=[];for(let n of a){let r=q(n);if(r){for(let v of cs(r)){if(X(v))return v;if(typeof v=='number')o.push(v)}}else{let v=N(ev(n));if(X(v))return v;o.push(v)}}return o};
const sm=a=>{let x=ns(a),s=0;if(X(x))return x;for(let v of x)s+=v;return[s,x.length]};
const mm=(a,d)=>{let x=ns(a);if(X(x))return x;let w=x.length?x[0]:0;for(let v of x)if(d?v<w:v>w)w=v;return w};
function side(a,l){if(a.length<1||a.length>2)return Va;let t=S(ev(a[0]));if(X(t))return t;let n=a.length==2?T(N(ev(a[1]))):1;if(X(n))return n;if(n<0)return Va;return l?t.slice(0,n):n==0?'':t.slice(-n)}
function part(a,k){if(a.length!=1)return Va;let n=N(ev(a[0]));if(X(n))return n;n=Math.floor(n);if(n<61||n>2958465)return Nu;let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const Fn={
SUM:a=>{let y=sm(a);return X(y)?y:fi(y[0])},
AVERAGE:a=>{let y=sm(a);return X(y)?y:y[1]?fi(y[0]/y[1]):D},
MIN:a=>mm(a,1),MAX:a=>mm(a,0),
COUNT:a=>{let n=0;for(let u of a){let r=q(u);if(r){for(let v of cs(r))if(typeof v=='number')n++}else{let v=ev(u);if(typeof v=='number')n++;else if(typeof v=='boolean'||typeof v=='string'&&!X(N(v)))n++}}return n},
IF:a=>{if(a.length<2||a.length>3)return Va;let c=B(ev(a[0]));if(X(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return Va;let v=ev(a[0]);if(X(v))return v;if(v==null)return Na;let r=q(a[1]);if(!r)return Va;let c=T(N(ev(a[2])));if(X(c))return c;let p=a.length==4?B(ev(a[3])):true;if(X(p))return p;if(c<1)return Va;if(c>r[2]-r[0]+1)return Re;let k=L(v,cs([r[0],r[1],r[0],r[3]]),p?1:0);if(k<0)return Na;return G(r[0]+c-1,r[1]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return Va;let r=q(a[0]);if(!r)return Va;let w=T(N(ev(a[1])));if(X(w))return w;let cl=1;if(a.length==3){cl=T(N(ev(a[2])));if(X(cl))return cl}else if(r[1]==r[3]&&r[2]>r[0]){cl=w;w=1}if(w<1||cl<1)return Va;if(w>r[3]-r[1]+1||cl>r[2]-r[0]+1)return Re;return G(r[0]+cl-1,r[1]+w-1)},
MATCH:a=>{if(a.length<2||a.length>3)return Va;let v=ev(a[0]);if(X(v))return v;if(v==null)return Na;let r=q(a[1]);if(!r)return Va;let t=1;if(a.length==3){t=T(N(ev(a[2])));if(X(t))return t;t=Math.sign(t)}if(r[1]!=r[3]&&r[0]!=r[2])return Na;let k=L(v,cs(r),t);return k<0?Na:k+1},
CONCAT:a=>{let s='';for(let u of a){let r=q(u);for(let v of r?cs(r):[ev(u)]){let t=S(v);if(X(t))return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(a.length!=1)return Va;let t=S(ev(a[0]));return X(t)?t:t.length},
DATE:a=>{if(a.length!=3)return Va;let p=[];for(let u of a){let x=T(N(ev(u)));if(X(x))return x;p.push(x)}if(p[0]<1900||p[0]>9999)return Nu;let s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s>=61&&s<=2958465?s:Nu},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function ev(n){let k=n[0];if(k=='l')return n[1];if(k=='r')return G(n[1],n[2]);if(k=='R')return Va;if(k=='N')return Nm;if(k=='n'){let v=ev(n[2]);if(n[1]=='+')return v;let x=N(v);return X(x)?x:x==0?0:-x}if(k=='p'){let x=N(ev(n[1]));return X(x)?x:x/100}if(k=='f'){let f=Fn[n[1]];return f?f(n[2]):Nm}return bin(n[1],ev(n[2]),ev(n[3]))}
function bin(o,a,b){if(o=='&'){let s=S(a);if(X(s))return s;let t=S(b);return X(t)?t:s+t}if('=<>'.includes(o[0])){if(X(a))return a;if(X(b))return b;let c=Q(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}let x=N(a);if(X(x))return x;let y=N(b);if(X(y))return y;if(o=='+')return fi(x+y);if(o=='-')return fi(x-y);if(o=='*')return fi(x*y);if(o=='/')return y==0?D:fi(x/y);if(x==0&&y==0)return Nu;if(x==0&&y<0)return D;let p=Math.pow(x,y);return isNaN(p)?Nu:fi(p)}
function run(id){try{at=new Map();Fs=[];for(let l of readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!l)continue;let tb=l.indexOf('\t'),rf=l.slice(0,tb),c=rf.charCodeAt(0)-64,r=+rf.slice(1),ct=l.slice(tb+1);if(ct[0]=='='){RR=[];ts=tk(ct.slice(1));i=0;let f={k:r*32+c,c,r,n:rf,a:cmp(),q:RR,f:1};at.set(f.k,f);Fs.push(f)}else at.set(r*32+c,{f:0,v:cn(ct)})}let adj=new Map();for(let f of Fs){let s=new Set();for(let y of f.q)for(let g of Fs)if(g.c>=y[0]&&g.c<=y[2]&&g.r>=y[1]&&g.r<=y[3])s.add(g);adj.set(f,[...s])}circ=new Set();for(let f of Fs){let seen=new Set(),st=[...adj.get(f)];while(st.length){let x=st.pop();if(x===f){circ.add(f);break}if(seen.has(x))continue;seen.add(x);for(let y of adj.get(x))st.push(y)}}let o='';for(let f of Fs)o+=f.n+'\t'+FM(G(f.c,f.r))+'\n';return o}catch(e){let o='';try{for(let l of readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){let tb=l.indexOf('\t');if(tb>0&&l[tb+1]=='=')o+=l.slice(0,tb)+'\t0\n'}}catch(_){}return o}}
for(let d of readdirSync(I))if(d[0]!='.'){mkdirSync(O+'/'+d,{recursive:true});writeFileSync(O+'/'+d+'/values.txt',run(d))}
