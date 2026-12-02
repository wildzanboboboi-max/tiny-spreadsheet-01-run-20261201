import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[V,N,D,R,A,M,C]='VALUE! NUM! DIV/0! REF! N/A NAME? CIRC!'.split(' ').map(s=>({e:'#'+s}));
const E=v=>v?.e?.[0]==='#',T=v=>typeof v,{floor:f,min:mn,max:mx,pow:pw,sign:sg,trunc:tc}=Math,th=e=>{throw e},et=v=>{E(v)&&th(v)},F=x=>isFinite(x)?x:th(N);
const K=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const P=s=>{const t=[],G=[],R=[];let p=0;for(;p<s.length&&s.slice(p).trim();){K.lastIndex=p;const m=K.exec(s);m||th(0);p=K.lastIndex;const k=m.findIndex((g,j)=>j>0&&g!=null);t.push([k,m[k]])}
let i=0;const op=v=>t[i]?.[0]===5&&t[i][1]===v,H={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},ex=m=>{let a=un();while(op('%'))a=[5,a],i++;while(t[i]?.[0]===5&&H[t[i][1]]>=m){const o=t[i++][1];a=[6,o,a,ex(H[o]+1)]}return a},un=()=>op('-')||op('+')?[4,t[i++][1],un()]:pr(),pr=()=>{const x=t[i++];if(x[0]<3)return[0,x[0]===1?+x[1]:x[1].slice(1,-1).replaceAll('""','"')];
if(x[0]===3){const c=x[1].replaceAll('$','').split(':').map(q=>[q.charCodeAt(0)-64,+q.slice(1)]),[[a,b],[d,e]=[a,b]]=c;if(c[1]){const nd=[2,a,b,d,e];R.push(nd);return nd}G.push(b*32+a);return[1,a,b,a,b]}
if(x[0]===4){const w=x[1].toUpperCase();if(op('(')){i++;const a=[];for(;!op(')');op(',')&&i++)a.push(ex(1));i++;return[7,w,a]}return w==='TRUE'||w==='FALSE'?[0,w==='TRUE']:[3]}
const y=ex(1);return i++,y};
return[ex(1),G,R]};
const W=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,co=(v,kd)=>{et(v);if(kd===0){if(T(v)==='number')return v;if(v===null)return 0;if(T(v)==='boolean')return+v;const m=W.exec(v)||th(V);return m[2]?+m[1]/100:+m[1]}if(kd===1){if(v===v+'')return v;if(v===null)return'';if(T(v)==='boolean')return v?'TRUE':'FALSE';return v===0?'0':''+ +v.toPrecision(15)}if(T(v)==='boolean')return v;if(v===null)return false;if(T(v)==='number')return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:th(V)},k=v=>T(v)==='number'?0:v===v+''?1:2,o=(a,b)=>{const z=v=>T(v)==='number'?0:T(v)==='string'?'':false;a=a===null?b===null?0:z(b):a;b=b===null?z(a):b;const x=k(a),y=k(b);if(x!==y)return x<y?-1:1;const p=x===1?a.toLowerCase():+a,q=x===1?b.toLowerCase():+b;return p<q?-1:p>q?1:0};
const U=tx=>{const S=new Map(),Q=[];
for(const ln of tx.split('\n')){const j=ln.indexOf('\t');if(j>0){const s=ln.slice(j+1),c=ln.charCodeAt(0)-64,r=+ln.slice(1,j);let x;
if(s[0]==='='){let a;try{a=P(s.slice(1))}catch{a=[[0,V],[],[]]}Q.push(x={f:1,c,r,a:a[0],d:0,v:0,q:ln.slice(0,j),s:a[1],t:a[2]})}
else x={f:0,c,r,v:s[0]==="'"?s.slice(1):s==='TRUE'||s==='FALSE'?s==='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s};
S.set(r*32+c,x)}}
for(const x of Q){const e=new Set();for(const h of x.s)S.get(h)?.f&&e.add(S.get(h));for(const z of x.t)for(const y of Q)!(y.c<z[1]||y.c>z[3]||y.r<z[2]||y.r>z[4])&&e.add(y);x.p=e}
for(const x of Q){const sn=new Set(),go=y=>{for(const z of y.p)z===x?x.g=1:sn.has(z)||(sn.add(z),go(z))};go(x)}
const g=(c,r)=>{const x=S.get(r*32+c);if(!x)return null;if(x.g)return C;if(!x.f)return x.v;if(!x.d){x.d=1;try{x.v=v(x.a)??0}catch(z){x.v=E(z)?z:V}}return x.v},q=d=>d[0]>0&&d[0]<3?d.slice(1):null,l=w=>{const o=[];for(let r=w[1];r<=w[3];r++)for(let c=w[0];c<=w[2];c++)o.push(g(c,r));return o},u=(v,l,t)=>{let fd=-1;for(const[i,x]of l.entries())if(x!==null&&!E(x)&&k(x)===k(v)){const s=o(x,v);if(!t){if(!s)return i}else if(t===1?s<=0:s>=0)fd=i;else break}return fd},j=d=>tc(co(v(d),0)),ea=(a,fr,fv)=>{for(const d of a){const w=q(d);if(w)for(const z of l(w))fr(z);else fv(d)}};
const bin=d=>{const op=d[1];
if(op==='&')return co(v(d[2]),1)+co(v(d[3]),1);
if('=<>'.includes(op[0])){const a=v(d[2]),b=E(a)?th(a):v(d[3]);et(b);return!!([22,49,42][o(a,b)+1]>>'= <> < > <= >='.split(' ').indexOf(op)&1)}
const x=co(v(d[2]),0),y=co(v(d[3]),0);
if(op==='/')return y===0?th(D):F(x/y);
if(op==='^'){x===0&&(y===0?th(N):y<0&&th(D));const p=pw(x,y);p!==p&&th(N);return F(p)}
return F(op==='+'?x+y:op==='-'?x-y:x*y)};
const v=d=>[d=>d[1],d=>g(d[1],d[2]),()=>th(V),()=>th(M),d=>-co(v(d[2]),0)||0,d=>co(v(d[1]),0)/100,bin,d=>c(d[1],d[2])][d[0]](d);
const c=(nm,a)=>{switch(nm){
case'SUM':case'AVERAGE':case'MIN':case'MAX':{const x=[];ea(a,z=>{et(z);z===+z&&z===z&&x.push(z)},d=>x.push(co(v(d),0)));
if(nm[0]==='M')return x.length?x.reduce((p,z)=>nm[1]==='I'?mn(p,z):mx(p,z)):0;
const s=x.reduce((p,z)=>p+z,0);return nm[0]==='S'?F(s):x.length?F(s/x.length):th(D)}
case'COUNT':{let nn=0;ea(a,z=>z===+z&&z===z&&nn++,d=>{let z;try{z=v(d)}catch{z=null}(z===+z&&z===z||T(z)==='boolean'||W.test(z))&&nn++});return nn}
case'IF':return co(v(a[0]),2)?v(a[1]):v(a[2]);
case'VLOOKUP':case'INDEX':case'MATCH':{let qq,r,cc;
if(nm[0]==='I'){qq=q(a[0]);r=j(a[1]);cc=a[2]!=null?j(a[2]):1;r<1&&th(V);r>qq[3]-qq[1]+1&&th(R)}
else{const vv=v(a[0]);qq=q(a[1]);
if(nm[0]==='V'){cc=j(a[2]);const ap=a[3]!=null?co(v(a[3]),2):true;cc>qq[2]-qq[0]+1&&th(R);const kk=u(vv,l([qq[0],qq[1],qq[0],qq[3]]),ap?1:0);kk<0&&th(A);r=kk+1}
else{const tt=a[2]!=null?sg(j(a[2])):1;const kk=u(vv,l(qq),tt);kk<0&&th(A);return kk+1}}
return g(qq[0]+cc-1,qq[1]+r-1)}
case'CONCAT':{let s='';ea(a,z=>s+=co(z,1),d=>s+=co(v(d),1));return s}
case'LEFT':case'RIGHT':case'LEN':{const s=co(v(a[0]),1);if(nm[2]==='N')return s.length;const nn=a[1]!=null?j(a[1]):1;return nm[0]==='L'?s.slice(0,nn):s.slice(-nn)}
case'DATE':{const[y0,m0,d0]=a.map(j);y0<1900&&th(N);return Date.UTC(y0,m0-1,d0)/864e5+25569}
case'YEAR':case'MONTH':case'DAY':{const dt=new Date((f(co(v(a[0]),0))-25569)*864e5);return nm[0]==='Y'?dt.getUTCFullYear():nm[0]==='M'?dt.getUTCMonth()+1:dt.getUTCDate()}
}th(M)};
return Q.map(x=>x.q+'\t'+(z=>E(z)?z.e:T(z)==='boolean'?z?'TRUE':'FALSE':z===z+''?JSON.stringify(z):z===null||z===0?'0':''+z)(g(x.c,x.r))+'\n').join('')};
for(const id of fs.readdirSync(I))try{fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',U(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}catch{}
