/* Night walkthrough of the outdoor wedding venue.
   1 unit = 1 ft. x runs left to right on the site plan, z runs top (house side) to bottom, y is up. */
(()=>{
const $=i=>document.getElementById(i),stageEl=$('stage');
if(!stageEl)return;/* the page is paused */
if(!window.THREE||!THREE.OrbitControls){$('load').textContent='The 3D library could not load. Check your connection and reopen this page.';return}
let R;try{R=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'})}catch(e){$('load').textContent='This device cannot show 3D pages. Please open the link on another phone or computer.';return}
const PH=Math.min(innerWidth,innerHeight)<600;
let dpr=Math.min(devicePixelRatio||1,PH?1.6:1.8);R.setPixelRatio(dpr);
R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.12;
stageEl.prepend(R.domElement);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(60,1,.25,900);
scene.fog=new THREE.Fog(0x0a1230,150,520);
let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*rnd(),pick=a=>a[Math.floor(rnd()*a.length)];
const lin=c=>new THREE.Color(c).convertSRGBToLinear();
const MC={},lam=(c,o)=>{const k='l'+c+JSON.stringify(o||0);return MC[k]||(MC[k]=new THREE.MeshLambertMaterial(Object.assign({},o,{color:lin(c)})))},bas=(c,o)=>{const k='b'+c+JSON.stringify(o||0);return MC[k]||(MC[k]=new THREE.MeshBasicMaterial(Object.assign({},o,{color:lin(c)})))};
const GOLD=new THREE.MeshPhongMaterial({color:lin(0xd9a63a),specular:0xffe3a0,shininess:60,emissive:0x1c1002}),BRONZE=new THREE.MeshPhongMaterial({color:lin(0x33241a),specular:0x5a4624,shininess:26,emissive:0x050301});
let root=scene;
const add=(g,m,x=0,y=0,z=0,ry=0)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.rotation.y=ry;root.add(o);return o};
const box=(w,h,d,m,x,y,z,ry)=>add(new THREE.BoxGeometry(w,h,d),m,x,y+h/2,z,ry);
const cyl=(a,b,h,m,x,y,z,s=16)=>add(new THREE.CylinderGeometry(a,b,h,s),m,x,y+h/2,z);
const flat=(x1,z1,x2,z2,y,m)=>{const g=new THREE.PlaneGeometry(x2-x1,z2-z1);const o=add(g,m,(x1+x2)/2,y,(z1+z2)/2);o.rotation.x=-Math.PI/2;return o};
function ctex(w,h,f,rep){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1])}return t}
const loader=new THREE.TextureLoader(),waits=[];
const img=(n,rx,ry=1)=>{let t;waits.push(new Promise(r=>{t=loader.load('tex/'+n,r,undefined,r)}));t.encoding=THREE.sRGBEncoding;t.anisotropy=8;if(rx){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry)}return t};
/* one draw call for each kind of small repeated thing */
const D3=new THREE.Object3D(),COL=new THREE.Color();
function inst(g,m,list,cols){if(!list.length)return;const im=new THREE.InstancedMesh(g,m,list.length);list.forEach((p,i)=>{D3.position.set(p[0],p[1],p[2]);D3.rotation.set(p[5]||0,p[3]||0,0);D3.scale.setScalar(p[4]||1);D3.updateMatrix();im.setMatrixAt(i,D3.matrix);if(cols)im.setColorAt(i,COL.set(p[6]!==undefined?p[6]:pick(cols)).convertSRGBToLinear())});im.frustumCulled=false;root.add(im);return im}
const FL={};/* flowers gathered by colour group and drawn once at the end; v=[x,y,z,size,colour] in world feet */
const BALL=[],BUD=[],LEAF=[];const world=(x,y,z)=>{const v=new THREE.Vector3(x,y,z);if(root!==scene){root.updateMatrixWorld(true);v.applyMatrix4(root.matrixWorld)}return v};
const put=(L,x,y,z,s,c)=>{const v=world(x,y,z);L.push([v.x,v.y,v.z,rnd()*6,s,rnd()*3,c])};
const MARI=['#ff9d0a','#ffb81c','#ffc93a'],WHT=['#fffdf4','#fff6df'],YW=['#ffd21f','#ffc107','#fffdf4','#fff9e8','#ffdd4a'],RED='#c4122b',ROSE=['#f4a6b8','#fff4ee','#e8557f','#f9d1d9'];
function bunch(x,y,z,r,n,cols,h=r){for(let i=0;i<n;i++){const a=rnd()*6.28,q=r*Math.sqrt(rnd());put(i%5?BALL:LEAF,x+Math.cos(a)*q,y+(rnd()-.3)*h,z+Math.sin(a)*q,rr(.18,.3),i%5?pick(cols):pick(['#3f7d2b','#5a9a3a']))}}
function strand(x,y,z,len,red=1,s=.15){for(let d=0,i=0;d<len;d+=.23,i++)put(BUD,x+rr(-.02,.02),y-d,z,s*(red&&i%6>3?1.12:1),red&&i%6>3?RED:pick(WHT))}
function swag(a,b,drop,cols,s=.17,step=.26){const L=Math.hypot(b[0]-a[0],b[2]-a[2])+drop*1.2,n=Math.ceil(L/step);for(let i=0;i<=n;i++){const u=i/n;put(BUD,a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u-Math.sin(u*Math.PI)*drop,a[2]+(b[2]-a[2])*u,s,Array.isArray(cols)?pick(cols):cols)}}
const ROOF=[],GL=[],glow=(x,y,z,s,c)=>{const v=world(x,y,z);GL.push([v.x,v.y,v.z,s,c])},BULB=[];const bulb=(x,y,z,s=.1,c='#ffe2a0')=>{const v=world(x,y,z);BULB.push([v.x,v.y,v.z,0,s,0,c])};

/* ---------- sky, ground, surroundings ---------- */
add(new THREE.SphereGeometry(700,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;void main(){float h=clamp(p.y*1.5,0.,1.);vec3 c=mix(vec3(.085,.10,.22),vec3(.008,.014,.055),h);gl_FragColor=vec4(c,1.);}'}),55,0,75).renderOrder=-1;
{const p=[];for(let i=0;i<700;i++){const a=rnd()*6.28,e=rr(.12,1.5),r=560;p.push(55+Math.cos(a)*Math.cos(e)*r,Math.sin(e)*r,75+Math.sin(a)*Math.cos(e)*r)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));root.add(new THREE.Points(g,new THREE.PointsMaterial({color:0xcfdcff,size:1.6,sizeAttenuation:false,fog:false,transparent:true,opacity:.75})));
 add(new THREE.CircleGeometry(13,32),bas(0xfff6dc,{fog:false}),-150,250,-420).lookAt(55,0,75)}
flat(-400,-350,520,480,-.12,lam(0x3a5138));
flat(-34,-60,-14,240,-.05,lam(0x7d6450));flat(-34,-16,125,-3,-.04,lam(0x7d6450));flat(-34,103,1,117,-.03,lam(0x7d6450));
/* house on the top side */
box(74,22,34,lam(0x8f8573),50,0,-42);box(78,1.2,38,lam(0x6d6456),50,22,-42);
for(let f=0;f<2;f++)for(let i=0;i<8;i++){const lit=(i+f)%3;box(4,5,.3,bas(lit?0xffd58a:0x26303f),18+i*9.2,3.5+f*10,-24.9);if(lit)glow(20+i*0,0,-900,1,'#000')}
{const L=[];for(let x=13;x<=87;x+=1.1)bulb(x,22+Math.sin(x*1.4)*.35,-22.8,.13,'#ffcf70');for(let i=0;i<8;i++)for(let y=1;y<22;y+=1.2)bulb(13+i*10.6,y,-24.6,.09,'#ffcf70');
 const tr=[],lf=[];for(let i=0;i<70;i++){const side=i%4;let x,z;if(side===0){x=rr(135,240);z=rr(-60,220)}else if(side===1){x=rr(-150,-45);z=rr(-60,220)}else if(side===2){x=rr(-60,200);z=rr(172,260)}else{x=rr(-140,220);z=rr(-150,-75)}const s=rr(.8,1.7);tr.push([x,5*s,z,0,s]);for(let k=0;k<4;k++)lf.push([x+rr(-5,5)*s,rr(11,19)*s,z+rr(-5,5)*s,rnd()*6,s*rr(.7,1.2)])}
 inst(new THREE.CylinderGeometry(.5,.8,10,6),lam(0x2c2019),tr);inst(new THREE.IcosahedronGeometry(6,1),lam(0xffffff),lf,['#12241a','#16301f','#0f1f1c','#1b3521'])}

/* ---------- lights ---------- */
scene.add(new THREE.HemisphereLight(0xa9b8ff,0x4a3f38,.5));
{const m=new THREE.DirectionalLight(0xffe7c4,.34);m.position.set(140,120,60);scene.add(m)}
[[86,13,35,0xffd9a0,1.15,46],[35,8.6,5,0xffcf8a,.75,44],[100,12,64,0xffd9a0,.5,40],[80,25,77,0xf3f6ff,.8,105],[9,25,142,0xf3f6ff,.75,105],[101,25,142,0xf3f6ff,.75,105],[-10,9,6,0xffc98a,.7,34]].forEach(p=>{const l=new THREE.PointLight(p[3],p[4],p[5],1.4);l.position.set(p[0],p[1],p[2]);scene.add(l)});

/* ---------- carpets ---------- */
const green=ctex(256,256,(c,w)=>{c.fillStyle='#1f7a45';c.fillRect(0,0,w,w);for(let i=0;i<5200;i++){c.fillStyle=`rgba(${rnd()<.5?'8,50,26':'70,170,100'},.22)`;c.fillRect(rnd()*w,rnd()*w,1.6,3)}c.fillStyle='rgba(0,0,0,.10)';c.fillRect(0,0,2,w)},[11,8]);
const redc=ctex(256,256,(c,w)=>{c.fillStyle='#a3122a';c.fillRect(0,0,w,w);c.strokeStyle='#d9a441';c.lineWidth=2.4;for(let i=0;i<2;i++)for(let j=0;j<2;j++){const x=64+i*128,y=64+j*128;c.beginPath();c.arc(x,y,40,0,7);c.stroke();c.beginPath();c.arc(x,y,24,0,7);c.stroke();for(let k=0;k<8;k++){const a=k/8*6.28;c.beginPath();c.ellipse(x+Math.cos(a)*32,y+Math.sin(a)*32,7,3,a,0,7);c.stroke()}}c.fillStyle='rgba(0,0,0,.12)';for(let i=0;i<1500;i++)c.fillRect(rnd()*w,rnd()*w,2,2)});
const red=(x1,z1,x2,z2,y=.06)=>{const t=redc.clone();t.needsUpdate=true;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set((x2-x1)/7,(z2-z1)/7);flat(x1,z1,x2,z2,y,new THREE.MeshLambertMaterial({map:t}))};
flat(70,0,110,70,.02,new THREE.MeshLambertMaterial({map:green}));flat(0,70,95,90,.02,new THREE.MeshLambertMaterial({map:green}));flat(0,90,110,150,.02,new THREE.MeshLambertMaterial({map:green}));
red(-14,1.5,70,8.5);red(70,1,99.5,9,.05);red(90.6,1,99.4,69.8,.07);red(82,60,99,69.8,.08);red(84.5,69,93.5,104,.07);red(-10,106,93.5,114,.06);

/* ---------- cloth side walls with uplights ---------- */
const WH=11;
const wallT=ctex(1024,512,(c,w,h)=>{for(let x=0;x<w;x++){const u=x/w*6.2832,f=.86+.14*Math.sin(u*36+Math.sin(u*8)*2);c.fillStyle=`rgb(${250*f|0},${249*f|0},${246*f|0})`;c.fillRect(x,0,1,h)}
 for(let i=0;i<16;i++){const g=c.createLinearGradient(0,0,0,70);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#dcdad6');c.fillStyle=g;c.beginPath();c.arc(32+i*64,34,33,0,Math.PI);c.fill();c.fillRect(i*64,0,64,34);c.strokeStyle='rgba(120,116,110,.45)';c.lineWidth=2;c.beginPath();c.arc(32+i*64,34,32,0,Math.PI);c.stroke()}
 const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(22,26,48,.30)');g.addColorStop(.5,'rgba(22,24,44,.36)');g.addColorStop(1,'rgba(30,24,34,.16)');c.fillStyle=g;c.fillRect(0,0,w,h);
 c.globalCompositeOperation='lighter';for(let b=0;b<4;b++){const x=w/8+b*w/4,gr=c.createRadialGradient(x,h+30,10,x,h+30,h*.8);gr.addColorStop(0,'rgba(255,214,150,.42)');gr.addColorStop(.5,'rgba(150,110,70,.12)');gr.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gr;c.fillRect(0,0,w,h)}});
/* the cloth faces the side given by the walking direction (its left); both=1 dresses both faces */
function wall(x1,z1,x2,z2,o={}){const L=Math.hypot(x2-x1,z2-z1),h=o.h||WH,t=wallT.clone();t.needsUpdate=true;t.wrapS=THREE.RepeatWrapping;t.repeat.set(Math.max(.5,Math.round(L/10)/2),1);
 const m=new THREE.MeshBasicMaterial({map:t,side:o.both?THREE.DoubleSide:THREE.FrontSide}),a=Math.atan2(-(z2-z1),x2-x1);add(new THREE.PlaneGeometry(L,h),m,(x1+x2)/2,h/2,(z1+z2)/2,a);
 const nx=Math.sin(a),nz=Math.cos(a),n=Math.max(1,Math.round(L/10)),fs=o.both?[1,-1]:[1];
 fs.forEach(f=>{for(let i=0;i<n;i++){const u=i/n,v=(i+1)/n,A=[x1+(x2-x1)*u+nx*f*.3,h-.3,z1+(z2-z1)*u+nz*f*.3],B=[x1+(x2-x1)*v+nx*f*.3,h-.3,z1+(z2-z1)*v+nz*f*.3];swag(A,B,1.7,MARI,.2,.36);swag(A,B,1.15,WHT,.16,.36);bunch(A[0],A[1],A[2],.55,12,YW);strand(A[0],A[1]-.4,A[2],3.4);const mx=(A[0]+B[0])/2,mz=(A[2]+B[2])/2;box(.55,.5,.55,lam(0x15131a),mx+nx*f*.5,0,mz+nz*f*.5);glow(mx+nx*f*.5,.8,mz+nz*f*.5,3.4,i%2?'#ff9a3c':'#ffb95e')}})}
wall(70,0,110,0);wall(110,0,110,70);wall(110,70,95,70);wall(70,70,70,54.8);wall(70,15.2,70,10);
wall(84,70,70,70,{both:1});wall(95.2,70,94,70,{both:1});wall(0,70.2,70,70.2);
wall(95,70,95,90);wall(95,90,110,90);wall(110,90,110,122);wall(110,132,110,150);wall(110,150,0,150);wall(0,150,0,115);wall(0,105,0,70);
wall(-1.2,10.6,-1.2,22,{both:1});wall(-1.2,-12,-1.2,-.6,{both:1});
wall(-.8,70,-.8,105);wall(-.8,115,-.8,150);

/* ---------- arches ---------- */
function arch(x,z,w,h,ry,o={}){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;scene.add(g);root=g;g.updateMatrixWorld(true);
 [-1,1].forEach(s=>{const px=s*(w/2+.6);cyl(.55,.7,.9,GOLD,px,0,0);cyl(.42,.42,h,BRONZE,px,.9,0);[2.4,4.6,6.8].forEach(y=>cyl(.52,.52,.22,GOLD,px,y,0));for(let k=0;k<5;k++)strand(px+(k-2)*.24,h+.8,.55,h-.6-(k%2)*1.3);bunch(px,h+1,.1,1.15,46,o.cols||YW,1.2);bunch(px,1.1,.5,.8,30,o.cols||YW,.9);if(o.both)for(let k=0;k<4;k++)strand(px+(k-1.5)*.28,h+.8,-.55,h-.9)});
 box(w+3,1.1,1.1,BRONZE,0,h+.6,0);box(w+3.3,.2,1.3,GOLD,0,h+1.7,0);
 for(let i=0;i<w*17;i++){const u=rr(-w/2-1,w/2+1);put(i%6?BALL:LEAF,u,h+1.1+rr(-.6,.75),rr(.45,.85)*(o.both&&i%2?-1:1),rr(.2,.32),i%6?pick(o.cols||YW):'#4d8f32')}
 for(let k=0;k<3;k++)swag([-w/2+k*w/3,h+.4,.7],[-w/2+(k+1)*w/3,h+.4,.7],1.1,k%2?RED:WHT,.17);for(let u=-w/2+.6;u<w/2;u+=.8)strand(u,h+.3,.4,.9+Math.abs(u)/w*3.2,1,.12);
 if(o.text){const t=ctex(1024,200,(c,W,H)=>{c.fillStyle='#5d0d28';c.fillRect(0,0,W,H);c.strokeStyle='#e9c063';c.lineWidth=9;c.strokeRect(12,12,W-24,H-24);c.fillStyle='#ffe3a1';c.textAlign='center';c.textBaseline='middle';c.font='600 96px Georgia,serif';c.fillText(o.text,W/2,H/2+4)});add(new THREE.PlaneGeometry(w*.86,w*.168),bas(0xffffff,{map:t}),0,h+3.1,.3);glow(0,h+3,1,7,'#a8542a')}
 glow(-w/2,3,1,4,'#ff9f45');glow(w/2,3,1,4,'#ff9f45');root=scene}
arch(-1.6,5,8.6,8.6,-Math.PI/2,{text:'Shubha Vivaham'});arch(89,70,8.8,8.6,Math.PI,{both:1,text:'Dinner'});arch(0,110,9,8.6,Math.PI/2,{both:1,text:'Thank You'});
/* frame banners either side of the entry */
[-7,17].forEach((z,i)=>{const t=ctex(512,640,(c,W,H)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#7a1236');g.addColorStop(1,'#3b0720');c.fillStyle=g;c.fillRect(0,0,W,H);c.strokeStyle='#e9c063';c.lineWidth=10;c.strokeRect(20,20,W-40,H-40);c.lineWidth=3;c.strokeRect(36,36,W-72,H-72);
  c.save();c.translate(W/2,225);for(let k=0;k<16;k++){c.rotate(Math.PI/8);c.fillStyle=k%2?'#ffb81c':'#ffd98a';c.beginPath();c.ellipse(0,-82,19,48,0,0,7);c.fill()}c.fillStyle='#a3122a';c.beginPath();c.arc(0,0,42,0,7);c.fill();c.fillStyle='#ffe3a1';c.beginPath();c.arc(0,0,18,0,7);c.fill();c.restore();
  c.fillStyle='#ffe3a1';c.textAlign='center';c.font='600 74px Georgia,serif';c.fillText(i?'Wedding':'Welcome',W/2,450);c.font='34px Georgia,serif';c.fillText(i?'10 and 11 February 2027':'with our blessings',W/2,515)});
 box(.4,8.4,6.8,GOLD,-3.4,1,z);const p=add(new THREE.PlaneGeometry(6.2,7.8),bas(0xffffff,{map:t}),-3.68,5.2,z,-Math.PI/2);for(let k=0;k<110;k++){const e=k%4,u=rr(-3.5,3.5);put(k%5?BALL:LEAF,-3.9+rr(-.2,.2),e<2?(e?9.5:1.1)+rr(-.3,.3):5.3+u*1.2,z+(e<2?u:(e===2?3.5:-3.5)+rr(-.2,.2)),rr(.2,.32),k%5?pick(YW):'#4d8f32')}glow(-5,5,z,10,'#7a3518')});

/* ---------- closed runway ---------- */
{const cloth=ctex(512,512,(c,w,h)=>{for(let x=0;x<w;x++){const f=.8+.2*Math.sin(x*.19+Math.sin(x*.03)*3);c.fillStyle=`rgb(${252*f|0},${250*f|0},${246*f|0})`;c.fillRect(x,0,1,h)}const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(40,12,20,.42)');g.addColorStop(.6,'rgba(60,20,20,.2)');g.addColorStop(1,'rgba(255,150,50,.25)');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.fillRect(0,0,w,34);c.fillStyle='#d8d3ca';c.fillRect(0,32,w,4)},[14,1]);
 const cm=new THREE.MeshBasicMaterial({map:cloth,side:THREE.DoubleSide});add(new THREE.PlaneGeometry(70,9.6),cm,35,4.8,.25);add(new THREE.PlaneGeometry(70,9.6),cm,35,4.8,9.75,Math.PI);
 const cg=new THREE.PlaneGeometry(70,9.6,70,10),p=cg.attributes.position;for(let i=0;i<p.count;i++){const u=(p.getX(i)+35)%5/5;p.setZ(i,-Math.sin(u*Math.PI)*1.1+Math.cos(p.getY(i)/4.8*1.57)*.7)}const ct=cloth.clone();ct.needsUpdate=true;ct.repeat.set(14,.6);const cc=add(cg,new THREE.MeshBasicMaterial({map:ct,color:0xfff3e2,side:THREE.DoubleSide}),35,9.9,5);cc.rotation.x=-Math.PI/2;
 for(let i=0;i<=7;i++){const x=i*10;if(i)[.6,9.4].forEach(z=>{cyl(.22,.28,9.2,GOLD,x-.4,0,z);bunch(x-.4,8.6,z,.6,22,YW,.8);bunch(x-.4,4.6,z,.42,12,ROSE,.6);strand(x-.1,8.4,z+(z<5?.3:-.3),6.6);strand(x-.7,8.4,z+(z<5?.3:-.3),6.6)});
  if(i)for(let z=1.4;z<=8.6;z+=.6)strand(x-.4,9.1,z,.7+Math.pow(Math.abs(z-5)/3.6,2)*1.7,1,.12);
  if(i<7){const lx=x+5;cyl(.05,.05,1.2,GOLD,lx,8.3,5);add(new THREE.OctahedronGeometry(.62,1),bas(0xffd587),lx,7.9,5);glow(lx,7.9,5,5.5,'#c97a33');
   [1.1,8.9].forEach(z=>{cyl(.42,.3,1.15,GOLD,lx,0,z);bunch(lx,1.6,z,.62,30,i%2?YW:ROSE,.8);glow(lx,2.6,z,3.2,'#ff9a3c')})}}
 swag([0,9.2,.6],[70,9.2,.6],0,MARI,.2,.42);swag([0,9.2,9.4],[70,9.2,9.4],0,MARI,.2,.42)}

/* ---------- stage and mandap, dressed from the reference photo ---------- */
const flames=[];
{const g=new THREE.Group();g.position.set(70,0,35);g.rotation.y=Math.PI/2;scene.add(g);root=g;g.updateMatrixWorld(true);const SH=3.5;/* here x is along the stage, z is towards the guests */
 box(40,SH-.05,20,lam(0x3a2418),0,0,10);const sc=redc.clone();sc.needsUpdate=true;sc.wrapS=sc.wrapT=THREE.RepeatWrapping;sc.repeat.set(6,3);flat(-20,0,20,20,SH,new THREE.MeshLambertMaterial({map:sc}));
 const trim=ctex(512,64,(c,w,h)=>{c.fillStyle='#0f6d80';c.fillRect(0,0,w,h);for(let i=0;i<4;i++){const x=i*128;const gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#fffaf0');gr.addColorStop(1,'#d9cfc0');c.fillStyle=gr;c.beginPath();c.moveTo(x,0);c.lineTo(x,24);c.quadraticCurveTo(x+64,86,x+128,24);c.lineTo(x+128,0);c.fill();c.strokeStyle='#c9a24a';c.lineWidth=3;c.beginPath();c.moveTo(x,25);c.quadraticCurveTo(x+64,87,x+128,25);c.stroke()}},[5,1]);
 const skirt=(w,x,z,ry)=>{const e=img('elephant.jpg',w/6.4,1);add(new THREE.PlaneGeometry(w,2.6),new THREE.MeshBasicMaterial({map:e}),x,1.32,z,ry);const t=trim.clone();t.needsUpdate=true;t.repeat.set(w/8,1);add(new THREE.PlaneGeometry(w,.95),new THREE.MeshBasicMaterial({map:t}),x,3.06,z+(ry?0:.02),ry)};
 skirt(40,0,20.05,0);skirt(20,20.05,10,Math.PI/2);skirt(20,-20.05,10,-Math.PI/2);
 [-1,1].forEach(s=>{for(let k=0;k<4;k++){box(1.2,SH-.8*(k+1)+.7,5,lam(0x8e1032),s*(20.7+k*1.2),0,14);box(1.24,.08,5.02,GOLD,s*(20.7+k*1.2),SH-.8*(k+1)+.7,14)}});
 const F=SH,cor=(w1,w2,d1,d2,h,x,y,z,rep)=>{const T=n=>{const t=img('cornice.jpg',n,1);return new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide})};
  const quad=(a,b,c,d,m)=>{const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute([...a,...b,...c,...a,...c,...d],3));q.setAttribute('uv',new THREE.Float32BufferAttribute([0,1,1,1,1,0,0,1,1,0,0,0],2));q.computeVertexNormals();add(q,m,x,y,z)};
  quad([-w1/2,h,d1],[w1/2,h,d1],[w2/2,0,d2],[-w2/2,0,d2],T(rep));quad([w1/2,h,d1],[w1/2,h,0],[w2/2,0,0],[w2/2,0,d2],T(rep*d1/w1));quad([-w1/2,h,0],[-w1/2,h,d1],[-w2/2,0,d2],[-w2/2,0,0],T(rep*d1/w1));const top=box(w1,.15,d1,BRONZE,x,y+h,z+d1/2)};
 const back=(n,w,h,x,y,z,flip)=>{const t=img(n);if(flip){t.wrapS=THREE.RepeatWrapping;t.repeat.x=-1}return add(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,color:0xf4e9da}),x,y+h/2,z)};
 const cut=(n,w,h,x,y,z)=>add(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:img(n),alphaTest:.45,side:THREE.DoubleSide}),x,y+h/2,z);
 /* centre pavilion */
 cor(27,24.6,13.4,12,1.75,0,F+11.6,0,1);cut('crest.png',16.2,3.5,0,F+13.4,13);[-1,1].forEach(s=>{for(let k=0;k<2;k++){const d=cut('dome.png',2.1,2.65,s*10.4,F+13.4,12);d.rotation.y=k*Math.PI/2}});
 back('back.jpg',8.2,7.9,0,F,1.4);[-1,1].forEach(s=>{back('gold.jpg',4.6,9.6,s*6.5,F,1.6,s<0);box(.35,9.8,.35,BRONZE,s*4.15,F,1.7);box(.35,9.8,.35,BRONZE,s*8.85,F,1.7)});
 const rc=lam(0xd3262a,{emissive:0x2c0204,side:THREE.DoubleSide});flat(-12.2,.5,12.2,12,F+11.55,rc).rotation.x=Math.PI/2;add(new THREE.PlaneGeometry(17.6,2.1),rc,0,F+10.6,10.7);add(new THREE.PlaneGeometry(9.2,2.4),rc,0,F+9,1.35);
 const pillar=(x,z,h,r=.55)=>{box(1.7,.5,1.7,BRONZE,x,F,z);cyl(.72,.82,1.4,BRONZE,x,F+.5,z);cyl(.8,.8,.18,GOLD,x,F+1.9,z);cyl(r,r*1.08,h-3.4,BRONZE,x,F+2,z);for(let y=2.9;y<h-2;y+=1.35)cyl(r*1.22,r*1.22,.2,GOLD,x,F+y,z);cyl(.85,.55,.9,GOLD,x,F+h-1.5,z);box(1.7,.6,1.7,BRONZE,x,F+h-.6,z)};
 [-1,1].forEach(s=>{pillar(s*11,11,11.6);pillar(s*8.9,9.4,11.6);pillar(s*9.4,2.4,11.6);[[11.7,11.9],[10.9,12],[10.1,11.9],[8.9,10.3],[8.1,10.6],[7.6,10.8]].forEach(([x,z],i)=>strand(s*x,F+10.4,z,9-(i%3)*.8,1,.19));[[6.9,3.2],[5.2,3.2]].forEach(([x,z])=>strand(s*x,F+9.4,z,7));for(let z=1.5;z<11;z+=1.3)strand(s*12.1,F+10.2,z,4.6+(z%2.6>1.3?1:0),1,.15);
  bunch(s*10.9,F+5.2,11.7,.7,38,YW,1.1);bunch(s*8.9,F+3.6,10.1,.7,38,YW,1.1)});
 for(let i=0;i<1150;i++){const u=rr(-12.5,12.5);put(i%8?BALL:LEAF,u,F+10.9+rr(-.75,.75),12.25+rr(-.15,.35),rr(.2,.33),i%8?pick(YW):'#4d8f32')}
 for(let i=0;i<520;i++){const s=i%2?1:-1;put(i%8?BALL:LEAF,s*(12.3+rr(-.1,.25)),F+10.9+rr(-.7,.7),rr(.3,12),rr(.2,.32),i%8?pick(YW):'#4d8f32')}
 for(let k=0;k<6;k++){const a=-7+k*2.333,b=a+2.333;swag([a,F+10.6,11.1],[b,F+10.6,11.1],1.35,WHT,.21,.24);swag([a,F+10.4,11.15],[b,F+10.4,11.15],1.75,RED,.17,.24);strand(b-(k===5?0:0),F+10.4,11.2,1.9,1,.17)}
 for(let k=0;k<4;k++)swag([-7,F+9.2-k*.2,8.5-k*2],[7,F+9.2-k*.2,8.5-k*2],1+k*.15,WHT,.08,.17);
 /* side wings */
 [-1,1].forEach(s=>{const x=s*16;back('wing.jpg',7.4,8.8,x,F,1.2,s<0);cor(8.6,7.8,5,4.2,1.25,x,F+9.2,0,.36);cut('crest2.png',6.4,1.75,x,F+10.5,4.6);const d=cut('dome.png',1.5,1.9,s*19.4,F+10.5,4.4);pillar(s*19.3,3.7,9.2,.45);for(let i=0;i<260;i++)put(i%8?BALL:LEAF,x+rr(-4,4),F+8.7+rr(-.5,.5),4.4+rr(-.1,.3),rr(.19,.3),i%8?pick(YW):'#4d8f32');[13,14.6,16.4,18.2].forEach((q,i)=>strand(s*q,F+8.4,4.4,1.6+(i%2)*3.6,1,.15));bunch(s*19.3,F+4.4,4.2,.65,28,YW,.9)});
 /* flower pots along the front */
 [-11.5,-8.2,-5,-1.8,1.8,5,8.2,11.5].forEach(x=>{for(let i=0;i<34;i++)put(LEAF,x+rr(-.75,.75),F+rr(.1,1.7),18.7+rr(-.5,.5),rr(.2,.4),pick(['#2f6f27','#4d8f32','#3f7d2b']));for(let i=0;i<34;i++)put(BUD,x+rr(-.85,.85),F+rr(.6,2.1),18.8+rr(-.5,.6),rr(.12,.19),pick(YW))});
 /* sofa */
 const sf=lam(0xf3f1f4,{emissive:0x3a3438});box(6.4,1.1,2.2,sf,0,F+.35,3.1);box(6.4,.35,2.3,lam(0xd8d3da),0,F,3.1);[-3.1,3.1].forEach(x=>{const c=add(new THREE.CylinderGeometry(.42,.42,2.2,14),sf,x,F+1.9,3.1);c.rotation.x=Math.PI/2;box(.6,1.4,2.1,sf,x,F+.5,3.1)});for(let k=0;k<9;k++){const u=(k-4)/4;add(new THREE.SphereGeometry(.62,12,8),sf,u*2.8,F+3.35-u*u*.9,2.25).scale.set(1,1.1,.4)}box(6,2,.45,sf,0,F+1.2,2.2);
 /* lamps, homam and seats for the ceremony */
 [-13.4,13.4].forEach(x=>{cyl(.6,.8,.3,GOLD,x,F,15.5);cyl(.09,.12,4.4,GOLD,x,F+.3,15.5);[1.7,2.9,4].forEach((y,i)=>{cyl(.75-i*.17,.3,.18,GOLD,x,F+y,15.5);for(let k=0;k<6;k++){const a=k/6*6.28;bulb(x+Math.cos(a)*(.7-i*.17),F+y+.33,15.5+Math.sin(a)*(.7-i*.17),.09,'#ffd070')}});glow(x,F+3.4,15.5,5,'#d9822e')});
 box(2.4,.7,2.4,lam(0x9c4a2a),0,F,14.6);box(1.7,.12,1.7,bas(0xff7a1a),0,F+.68,14.6);for(let k=0;k<5;k++){const f=add(new THREE.ConeGeometry(.3-.03*k,1.5,7),new THREE.MeshBasicMaterial({color:k%2?0xe08a18:0xc8480a,transparent:true,opacity:.7,blending:THREE.AdditiveBlending,depthWrite:false}),rr(-.4,.4),F+1.4,14.6+rr(-.4,.4));f.userData.p=rnd()*6;flames.push(f)}glow(0,F+1.3,14.7,3.6,'#ff8a2a');
 [-1.5,1.5].forEach(x=>{box(1.9,.55,1.7,lam(0x7a3a1c),x,F,11.6);box(2,.1,1.8,GOLD,x,F+.55,11.6)});
 [[-3,13.6],[3,13.6],[-2.6,15.8],[2.6,15.8]].forEach(([x,z],i)=>{cyl(.35,.25,.55,GOLD,x,F,z,12);if(i>1)bunch(x,F+.75,z,.3,10,MARI,.3);else add(new THREE.SphereGeometry(.28,10,8),lam(0x6b8f3a),x,F+.75,z)});
 /* garlands and headwear for the couple */
 [-1.5,1.5].forEach((x,j)=>{const y=F-1.05;for(let k=0;k<=16;k++){const u=k/16*Math.PI;put(BUD,x-Math.cos(u)*.42,y+3.95-Math.sin(u)*1.35,11.6+.34+Math.sin(u)*.22,.12,k%4===2?RED:pick(j?MARI:WHT))}if(j){cyl(.4,.42,.4,GOLD,x,y+4.72,11.55);put(BUD,x,y+5.25,11.9,.12,RED)}else{for(let k=0;k<9;k++){const a=k/8*Math.PI;put(BUD,x+Math.cos(a)*.4,y+4.5+Math.sin(a)*.36,11.62,.09,pick(WHT))}add(new THREE.SphereGeometry(.07,8,6),GOLD,x,y+4.72,11.96)}});
 [-6,6].forEach(x=>glow(x,F+9,6,8,'#8a4a22'));glow(0,F+13.8,13.6,16,'#5a3512');[-18,-9,0,9,18].forEach(x=>glow(x,2.2,21,6,'#7a4a20'));root=scene}

/* ---------- water with lamps and a barricade ---------- */
const waterU={t:{value:0}};
add(new THREE.PlaneGeometry(69,59),new THREE.ShaderMaterial({uniforms:waterU,vertexShader:'varying vec2 u;void main(){u=uv*vec2(69.,59.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform float t;void main(){float w=sin(u.x*1.1+t*.8+sin(u.y*.7+t*.5)*1.6)*sin(u.y*1.7-t*.9+sin(u.x*.5)*1.4);vec3 c=vec3(.012,.045,.11)+vec3(.03,.07,.13)*w*.5;float e=min(min(u.x,69.-u.x),min(u.y,59.-u.y));c+=vec3(.55,.30,.10)*exp(-e*.33)*(.45+.55*smoothstep(-.1,.9,w));gl_FragColor=vec4(pow(c,vec3(.75)),1.);}'}),35,-.02,40).rotation.x=-Math.PI/2;
{const lot=[];for(let i=0;i<30;i++){const x=rr(5,65),z=rr(15,65);cyl(.55,.35,.14,lam(0x9a4a22),x,0,z,10);bulb(x,.32,z,.13,'#ffc05a');glow(x,.45,z,3.6,'#ff8f2e');if(i%3===0)for(let k=0;k<9;k++){const a=k/9*6.28;lot.push([x+2.2+Math.cos(a)*.42,.18,z+Math.sin(a)*.42,a,.42,.5,pick(['#ff9fc0','#ffd3e2'])])}}inst(new THREE.OctahedronGeometry(1,0),lam(0xffffff,{emissive:0x301018}),lot,['#fff']);
 const po=[],ra=lam(0xd9d2c4);const fence=(x1,z1,x2,z2)=>{const L=Math.hypot(x2-x1,z2-z1),n=Math.round(L/5);for(let i=0;i<=n;i++){const x=x1+(x2-x1)*i/n,z=z1+(z2-z1)*i/n;po.push([x,2,z])}[1.1,2.4,3.8].forEach(y=>{const m=box(L,.14,.14,ra,(x1+x2)/2,y,(z1+z2)/2,Math.atan2(-(z2-z1),x2-x1))});for(let d=0;d<L;d+=.75){const u=d/L;bulb(x1+(x2-x1)*u,3.95-Math.abs(Math.sin(d*.63))*.5,z1+(z2-z1)*u,.09,'#ffd98a')}};
 fence(1,11,1,69);fence(1,11,69,11);fence(69,11,69,69);fence(1,69,69,69);inst(new THREE.CylinderGeometry(.13,.13,4,8),ra,po)}

/* ---------- seating ---------- */
const PEOPLE=[],seat=[],backs=[],bows=[];
const chair=(x,z,ry)=>{const s=Math.sin(ry),c=Math.cos(ry);seat.push([x,.85,z,ry]);backs.push([x-s*.75,2.35,z-c*.75,ry]);bows.push([x-s*.9,2.2,z-c*.9,ry])};
const SARI=['#c2185b','#d81b60','#8e24aa','#00897b','#ef6c00','#c62828','#fbc02d','#1565c0','#ad1457','#2e7d32','#6a1b9a','#e64a19'],KURTA=['#f5efe0','#fff8e6','#e8d9b5','#90a4c8','#b3564a','#f2e3c0','#7a93b0','#d7c08a'];
const someone=(x,z,ry,sit,y=0)=>{const f=rnd()<.55;PEOPLE.push({f,sit,x,y,z,ry,s:rr(.93,1.06),c:pick(f?SARI:KURTA)})};
for(let r=0;r<3;r++)for(let i=0;i<20;i++){const x=101.6+r*3,z=25+i*2.02;chair(x,z,-Math.PI/2);if(rnd()<.88)someone(x,z,-Math.PI/2,1)}
for(let r=0;r<23;r++)for(let i=0;i<13;i++){const x=13+r*2.85,z=74.4+i*1.72+(i>5?2.4:0);chair(x,z,-Math.PI/2);if(rnd()<.66)someone(x,z,-Math.PI/2,1)}
/* ---------- LED screen ---------- */
const rt=new THREE.WebGLRenderTarget(768,512);rt.texture.encoding=THREE.sRGBEncoding;const ledM=new THREE.MeshBasicMaterial({map:rt.texture,toneMapped:false});
box(.8,9.4,13.6,lam(0x111114),1.6,4,86);[-6,6].forEach(z=>box(.7,4,.7,lam(0x555a63),1.6,0,86+z));const led=add(new THREE.PlaneGeometry(12.6,8.4),ledM,2.05,8.7,86,Math.PI/2);glow(3.2,8.6,86,17,'#4a2a2a');
[-8.4,8.4].forEach(z=>{box(1.8,5,1.8,lam(0x18181c),2.4,0,86+z);bunch(2.4,5.4,86+z,.9,34,YW,.8)});
/* ---------- dining ---------- */
{const tb=[],top=[],cen=[];const T=[];[38,54,70].forEach(x=>T.push([x,101.6]));[18,34,50,66,82,98].forEach(x=>[121.5,134].forEach(z=>T.push([x,z])));T.push([102,101.5]);
 T.forEach(([x,z],n)=>{top.push([x,2.65,z]);tb.push([x,1.3,z]);bunch(x,2.95,z,.55,20,n%2?YW:ROSE,.6);bulb(x+.75,3,z,.09);bulb(x-.75,3,z,.09);glow(x,3.3,z,2.6,'#c9742e');for(let k=0;k<8;k++){const a=k/8*6.28+.2,X=x+Math.cos(a)*4,Z=z+Math.sin(a)*4,ry=Math.atan2(x-X,z-Z);if(Z<99.6&&X<78)continue;chair(X,Z,ry);if(rnd()<.68)someone(X,Z,ry,1)}});
 inst(new THREE.CylinderGeometry(2.7,2.7,.14,24),lam(0xfff8e8),top);inst(new THREE.CylinderGeometry(2.7,2.95,2.6,24,1,true),lam(0xffffff,{side:THREE.DoubleSide}),tb,['#8e1032','#e9b52c']);
 box(84,3,3,lam(0x8e1032),54,0,144.5);box(84.6,.2,3.5,GOLD,54,3,144.5);const di=[],lid=[];for(let i=0;i<22;i++){const x=15+i*3.7;di.push([x,3.55,144.5]);lid.push([x,3.95,144.5]);if(i%3===0)PEOPLE.push({f:false,sit:0,x:x+1.6,y:0,z:147.4,ry:Math.PI,s:1,c:'#ffffff',cap:1})}
 inst(new THREE.BoxGeometry(2.3,.7,1.6),new THREE.MeshPhongMaterial({color:0xb9bdc6,specular:0xffffff,shininess:80}),di);const lg=new THREE.SphereGeometry(1,14,8,0,6.3,0,1.57);lg.scale(1.1,.6,.75);inst(lg,new THREE.MeshPhongMaterial({color:0xd6d9df,specular:0xffffff,shininess:90}),lid);
 for(let x=12;x<96;x+=10.5){cyl(.16,.16,9.2,GOLD,x,0,142.4,10);swag([x,9,142.4],[x+10.5,9,142.4],1.4,MARI,.2,.34);swag([x,9,142.4],[x+10.5,9,142.4],.9,WHT,.16,.34);bunch(x,9,142.4,.6,18,YW)}cyl(.16,.16,9.2,GOLD,96,0,142.4,10);const cn=add(new THREE.PlaneGeometry(84,7.6),lam(0xf0b92d,{side:THREE.DoubleSide,emissive:0x4a2c05}),54,9.5,146.1);cn.rotation.x=-Math.PI/2+.1;cn.material.transparent=true;ROOF.push(cn.material);
 for(let i=0;i<34;i++)someone(rr(16,94),rr(139.2,141.2),rr(-.5,.5),0);
 const pm=lam(0xf3d58a,{side:THREE.DoubleSide,emissive:0x4a2a08});add(new THREE.PlaneGeometry(70,6.5),new THREE.MeshBasicMaterial({map:(()=>{const t=wallT.clone();t.needsUpdate=true;t.wrapS=THREE.RepeatWrapping;t.repeat.set(3.5,1);return t})(),side:THREE.DoubleSide}),0,-50,0)}
/* emergency exit sign */
{const t=ctex(512,128,(c,w,h)=>{c.fillStyle='#0b7a3c';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='700 58px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('EMERGENCY EXIT',w/2,h/2+3)});add(new THREE.PlaneGeometry(8,2),bas(0xffffff,{map:t}),109.6,9,127,-Math.PI/2);[122,132].forEach(z=>cyl(.2,.2,10,lam(0xd9d2c4),109.8,0,z));glow(108.8,9,127,7,'#0f5a34')}
/* ---------- light canopy over the seating and dining ---------- */
{const pl=[],line=(a,b,drop)=>{const L=Math.hypot(b[0]-a[0],b[2]-a[2]),n=Math.round(L/1.9);for(let i=0;i<=n;i++){const u=i/n;bulb(a[0]+(b[0]-a[0])*u,a[1]-Math.sin(u*Math.PI)*drop,a[2]+(b[2]-a[2])*u,.12)}};
 const px=[.6,28,55,82,109.4];[70.8,97,123,149.4].forEach(z=>px.forEach(x=>{if(x>100&&z<80)return;pl.push([x>100||x<2?x:x,8.5,z])}));inst(new THREE.CylinderGeometry(.18,.22,17,8),lam(0xd9b45a),pl.filter(p=>!(p[2]===97&&p[0]>20&&p[0]<60)));
 for(let z=71;z<150;z+=6.6)line([.6,16.8,z],[z<90?94.5:109.4,16.8,z],3);
 const sw=(x1,x2,z,c)=>{const g=new THREE.PlaneGeometry(x2-x1,5,30,4),p=g.attributes.position,H=(x2-x1)/2;for(let i=0;i<p.count;i++){const u=(p.getX(i)+H)/(2*H)*3%1;p.setZ(i,-Math.sin(u*Math.PI)*2.4-Math.cos(p.getY(i)/2.5*1.57)*.6)}g.computeVertexNormals();const m=add(g,lam(c,{side:THREE.DoubleSide,transparent:true,emissive:c===0xffffff?0x2c2216:0x331b01}),(x1+x2)/2,16.4,z);m.rotation.x=-Math.PI/2;if(!ROOF.includes(m.material))ROOF.push(m.material)};
 [76,89,102,115,128,141].forEach((z,i)=>sw(1,z<91?94:109,z,i%2?0xf5b91f:0xffffff));
 for(let z=2;z<70;z+=6.8)line([90.5,15.8,z],[109.6,12.4,z],1.2);[1,24,47,69.5].forEach(z=>cyl(.18,.22,12.8,lam(0xd9b45a),109.5,0,z,8))}
/* ---------- flood light towers and wall flood lights ---------- */
{const ST=new THREE.MeshPhongMaterial({color:lin(0x9aa0a8),specular:0x888888,shininess:50}),BK=lam(0x1a1c20),LAMP=new THREE.MeshBasicMaterial({color:0xffffff,toneMapped:false}),UP=new THREE.Vector3(0,1,0);
 const rods=[],rod=(a,b,t=.07)=>rods.push([new THREE.Vector3(...a),new THREE.Vector3(...b),t]);
 const pool=ctex(128,128,c=>{const g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,.55)');g.addColorStop(.5,'rgba(255,255,255,.2)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,128,128)});
 const pools=(x,z,w,o)=>{const p=add(new THREE.PlaneGeometry(w,w),new THREE.MeshBasicMaterial({map:pool,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,color:0xdfe8ff}),x,.12,z);p.rotation.x=-Math.PI/2};
 const beamT=ctex(4,128,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.32)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,w,h)});
 const beam=(a,b,r2,o)=>{const A=new THREE.Vector3(...a),B2=new THREE.Vector3(...b),L=A.distanceTo(B2),m=add(new THREE.CylinderGeometry(.5,r2,L,20,1,true),new THREE.MeshBasicMaterial({map:beamT,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,color:0xdce6ff}));m.position.copy(A).add(B2).multiplyScalar(.5);m.quaternion.setFromUnitVectors(UP,A.clone().sub(B2).normalize())};
 const lampBox=(x,y,z,ry,s=1)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.set(0,ry,0);scene.add(g);const h=new THREE.Group();h.rotation.x=.6;g.add(h);const b=new THREE.Mesh(new THREE.BoxGeometry(1.5*s,1.15*s,.4),BK),f=new THREE.Mesh(new THREE.PlaneGeometry(1.3*s,.95*s),LAMP);f.position.z=.21;h.add(b,f)};
 const TW=24;
 const tower=(x,z,tx,tz)=>{const q=.95,c=[[-q,-q],[q,-q],[q,q],[-q,q]].map(p=>[x+p[0],z+p[1]]);box(3.4,.4,3.4,BK,x,0,z);c.forEach(p=>rod([p[0],.3,p[1]],[p[0],TW,p[1]],.12));for(let y=.6,k=0;y<TW-.5;y+=2.35,k++)for(let i=0;i<4;i++){const a=c[i],b=c[(i+1)%4],y2=Math.min(TW,y+2.35);rod([a[0],y,a[1]],[b[0],y,b[1]]);rod(k%2?[a[0],y,a[1]]:[b[0],y,b[1]],k%2?[b[0],y2,b[1]]:[a[0],y2,a[1]])}
  const ry=Math.atan2(tx-x,tz-z),ux=Math.cos(ry),uz=-Math.sin(ry),fx=Math.sin(ry),fz=Math.cos(ry);[TW+.3,TW+2].forEach(y=>rod([x-ux*3.4,y,z-uz*3.4],[x+ux*3.4,y,z+uz*3.4],.11));[-1,1].forEach(s=>rod([x+ux*s*.9,TW-.4,z+uz*s*.9],[x+ux*s*.9,TW+2.4,z+uz*s*.9],.11));
  [TW+.3,TW+2].forEach(y=>[-2.5,-.85,.85,2.5].forEach(o=>{lampBox(x+ux*o+fx*.5,y,z+uz*o+fz*.5,ry);glow(x+ux*o+fx*1,y,z+uz*o+fz*1,4.4,'#dfe8ff')}));glow(x+fx,TW+1,z+fz,15,'#7f93c4');
  beam([x+fx,TW+.8,z+fz],[x+(tx-x)*.62,0,z+(tz-z)*.62],17,.10);pools(x+(tx-x)*.62,z+(tz-z)*.62,62,.24)};
 tower(80,72.2,50,118);tower(5,146,52,106);tower(105,146,60,106);
 /* fixed to the side walls, 14 ft from the ground */
 const wf=(x,z,nx,nz)=>{rod([x,0,z],[x,14.2,z],.13);rod([x,13.6,z],[x+nx*1.3,14,z+nz*1.3],.08);const ry=Math.atan2(nx,nz);lampBox(x+nx*1.4,14,z+nz*1.4,ry,1.15);glow(x+nx*1.9,13.9,z+nz*1.9,5.2,'#eaf0ff');beam([x+nx*1.6,13.8,z+nz*1.6],[x+nx*13,0,z+nz*13],7,.07);pools(x+nx*12,z+nz*12,27,.17)};
 [12,34,58].forEach(x=>wf(x,70.6,0,1));[76,98,126].forEach(z=>wf(.5,z,1,0));[24,52,80].forEach(x=>wf(x,149.5,0,-1));[97,116,137].forEach(z=>wf(109.5,z,-1,0));[9,26,44,62].forEach(z=>wf(109.5,z,-1,0));
 const im=new THREE.InstancedMesh(new THREE.CylinderGeometry(1,1,1,6),ST,rods.length),d=new THREE.Vector3();rods.forEach(([a,b,t],i)=>{D3.position.copy(a).add(b).multiplyScalar(.5);d.copy(b).sub(a);const L=d.length();D3.quaternion.setFromUnitVectors(UP,d.normalize());D3.scale.set(t,L,t);D3.updateMatrix();im.setMatrixAt(i,D3.matrix)});im.frustumCulled=false;scene.add(im);
}
/* parked cars, power generator outside */
[[-26,40,0x8f949c],[-26,58,0xe8e8ea],[-26,-34,0x7a1f28],[-26,76,0x2f3e57]].forEach(([x,z,c])=>{box(5.8,2.1,14,lam(c),x,1,z);box(5,1.9,7.5,lam(0x1b222c),x,3.1,z-.5);[-2.6,2.6].forEach(a=>[-4.4,4.4].forEach(b=>{const w=add(new THREE.CylinderGeometry(1.05,1.05,.7,14),lam(0x0c0c0e),x+a,1.05,z+b);w.rotation.z=Math.PI/2}))});

/* ---------- people on and around the stage ---------- */
const S=(x,z,ry,f,c,sit=0,s=1,y=3.5)=>PEOPLE.push({f,sit,x:70+z,y,z:35-x,ry:ry+Math.PI/2,s,c});
S(-1.5,11.6,0,true,'#c4122b',2);S(1.5,11.6,0,false,'#fff6dc',2);S(-4.4,13.8,1.2,false,'#ffb347',2);S(4.6,14,-1.3,false,'#ffe0b0',2);
[[-4.4,9.6,.4,1,'#00897b'],[-6,10.2,.5,0,'#fff8e6'],[4.4,9.6,-.4,1,'#8e24aa'],[6,10.2,-.5,0,'#e8d9b5'],[-3,8.8,.2,1,'#ef6c00'],[3,8.8,-.2,1,'#1565c0'],[-7.4,14,1.1,1,'#d81b60'],[7.6,14,-1.1,0,'#f5efe0'],[9,15.4,-1.4,1,'#fbc02d'],[-9.2,15.4,1.4,0,'#90a4c8']].forEach(a=>S(a[0],a[1],a[2],!!a[3],a[4]));
[-17.6,-15.4].forEach((x,i)=>S(x,11,.5,false,'#fff6dc',2));{root=scene;const d=add(new THREE.CylinderGeometry(.55,.55,1.7,16),lam(0x7a3a1c),82.6,4.6,52.4);d.rotation.x=Math.PI/2}
[[94,12,2.4],[96.6,14,2.6],[-9,2,1.6],[-8,8.6,1.4],[-12,5.8,1.5],[-5.6,.6,1.7],[73,63,1],[76,64,-.8],[74,60,2.2],[79,95,2],[81,80,2.6],[97,96,-1],[104,111,2],[100,113,-1],[12,127,1],[8,103,1.2],[28,112,2.4],[45,111,-1]].forEach(p=>someone(p[0],p[1],p[2],0));
const cg=(parts)=>{const P=[],N=[];parts.forEach(g=>{const q=g.index?g.toNonIndexed():g;P.push(...q.attributes.position.array);N.push(...q.attributes.normal.array)});const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(P,3));o.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));return o};
const C=(a,b,h,x,y,z,rx=0,rz=0,n=9)=>{const g=new THREE.CylinderGeometry(a,b,h,n);g.rotateX(rx);g.rotateZ(rz);g.translate(x,y,z);return g},B=(r,x,y,z,sx=1,sy=1,sz=1)=>{const g=new THREE.SphereGeometry(r,10,8);g.scale(sx,sy,sz);g.translate(x,y,z);return g},Q=(w,h,d,x,y,z,rx=0,rz=0)=>{const g=new THREE.BoxGeometry(w,h,d);g.rotateX(rx);g.rotateZ(rz);g.translate(x,y,z);return g};
/* four body types; each part takes its own colour */
const head=y=>({skin:[B(.36,0,y,.02,.88,1.1,.95),C(.13,.15,.3,0,y-.42,0)]});
const BODY={
 f0:{cloth:[C(.42,.82,3,0,1.5,0),C(.44,.4,1.35,0,3.6,0),B(.45,0,4.2,0,1.05,.5,.75),Q(.6,2.5,.08,.16,2.9,-.52,.14)],gold:[Q(.26,1.25,.07,-.04,3.65,.43,0,.5),C(.84,.84,.16,0,.12,0),Q(.62,.14,.1,.16,1.62,-.68,.14)],skin:[...head(5).skin,C(.1,.1,1.5,-.55,3.5,.22,-.35,-.16),C(.1,.1,1.5,.55,3.5,.22,-.35,.16)],hair:[B(.39,0,5.07,-.09,.95,1.05,.9),B(.2,0,4.85,-.42)],white:[B(.13,0,5,-.56,1.4,.6,.5)]},
 m0:{cloth:[C(.5,.58,2.6,0,3.1,0),B(.52,0,4.35,0,1.12,.45,.75),C(.17,.14,1.5,-.66,3.6,.06,-.12,-.1),C(.17,.14,1.5,.66,3.6,.06,-.12,.1)],gold:[C(.17,.18,.12,0,4.6,0),Q(.1,1.3,.06,0,3.9,.52)],white:[C(.24,.2,2,-.26,1,0),C(.24,.2,2,.26,1,0)],skin:[...head(5.15).skin,B(.13,-.74,2.85,.15),B(.13,.74,2.85,.15)],hair:[B(.38,0,5.28,-.06,.92,.95,.95)]},
 f1:{cloth:[Q(1.05,.6,1.6,0,1.95,.5),C(.5,.62,1.9,0,.95,1.15),C(.44,.42,1.5,0,2.9,-.05),B(.45,0,3.6,0,1.05,.5,.75)],gold:[Q(.26,1.1,.07,-.04,3.05,.42,0,.5)],skin:[...head(4.4).skin,C(.1,.1,1.2,-.5,2.8,.35,-.8,0),C(.1,.1,1.2,.5,2.8,.35,-.8,0)],hair:[B(.39,0,4.47,-.09,.95,1.05,.9),B(.2,0,4.25,-.42)],white:[B(.13,0,4.4,-.56,1.4,.6,.5)]},
 m1:{cloth:[C(.5,.55,1.9,0,2.8,0),Q(1.15,.5,1.2,0,1.95,.4),B(.52,0,3.75,0,1.12,.45,.75),C(.17,.14,1.4,-.64,3,.2,-.5,0),C(.17,.14,1.4,.64,3,.2,-.5,0)],gold:[C(.17,.18,.12,0,4,0)],white:[C(.2,.18,1.8,-.3,.9,1),C(.2,.18,1.8,.3,.9,1)],skin:head(4.55).skin,hair:[B(.38,0,4.68,-.06,.92,.95,.95)]}};
const SK=['#d9a57e','#c98f66','#e3b48f','#b57d58'],WHO={cloth:lam(0xffffff),gold:lam(0xe0b14c,{emissive:0x33210a}),white:lam(0xfff8ea),hair:lam(0x33261f),skin:lam(0xffffff)};
function crowd(list){const out=[];Object.keys(BODY).forEach(k=>{const L=list.filter(p=>(p.f?'f':'m')+(p.sit?1:0)===k);if(!L.length)return;const ms=Object.entries(BODY[k]).map(([part,g])=>{const im=new THREE.InstancedMesh(cg(g),WHO[part],L.length);im.frustumCulled=false;L.forEach((p,i)=>{if(part==='cloth')im.setColorAt(i,COL.set(p.c).convertSRGBToLinear());if(part==='skin')im.setColorAt(i,COL.set(SK[i%4]).convertSRGBToLinear())});scene.add(im);return im});out.push([L,ms])});return out}
const place=(L,ms)=>{L.forEach((p,i)=>{D3.position.set(p.x,p.y-(p.sit===2?1.05:0),p.z);D3.rotation.set(0,p.ry,0);D3.scale.setScalar(p.s);D3.updateMatrix();ms.forEach(m=>m.setMatrixAt(i,D3.matrix))});ms.forEach(m=>m.instanceMatrix.needsUpdate=true)};
crowd(PEOPLE).forEach(([L,ms])=>place(L,ms));
/* guests walking the route */
const ROUTE=[[-20,5],[2,5],[72,5],[92,6],[96.6,14],[96.4,58],[89,66],[89,82],[86,103],[70,110.5],[2,110],[-22,110]].map(p=>new THREE.Vector3(p[0],0,p[1])),RC=new THREE.CatmullRomCurve3(ROUTE,false,'catmullrom',.2);
const RL=RC.getLength(),WALK=[];for(let i=0;i<30;i++){const f=rnd()<.5;WALK.push({f,sit:0,x:0,y:0,z:0,ry:0,s:rr(.94,1.05),c:pick(f?SARI:KURTA),u:i/30+rr(0,.012),o:rr(-2.6,2.6),v:rr(2,2.7)})}
const WM=crowd(WALK),tv=new THREE.Vector3(),tg=new THREE.Vector3();
/* ---------- flush the gathered instances ---------- */
{const cg2=new THREE.BoxGeometry(1.5,.18,1.5);const wc=lam(0xfff7ea);inst(cg([Q(1.5,1.7,1.5,0,0,0)]),wc,seat);inst(new THREE.BoxGeometry(1.5,1.9,.2),wc,backs);inst(new THREE.BoxGeometry(1.56,.55,.26),lam(0xe0a526,{emissive:0x3a2405}),bows)}
const fm=(e)=>new THREE.MeshLambertMaterial({color:0xffffff,emissive:e});
const pom=()=>{const g=new THREE.IcosahedronGeometry(1,0);g.setAttribute('normal',g.attributes.position.clone());return g};inst(pom(),fm(0x120a03),BALL,['#fff']);inst(pom(),fm(0x0e0603),BUD,['#fff']);{const l=new THREE.OctahedronGeometry(1,0);l.scale(.35,1.5,.8);inst(l,fm(0x08140a),LEAF,['#4d8f32'])}
inst(new THREE.OctahedronGeometry(1,0),new THREE.MeshBasicMaterial({color:0xffffff}),BULB,['#ffe2a0']);
{const t=ctex(64,64,(c)=>{const g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.42)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,64,64)});
 BULB.forEach((b,i)=>{if(i%2===0)GL.push([b[0],b[1],b[2],1.1,'#a8742e'])});const n=GL.length,p=new Float32Array(n*3),c=new Float32Array(n*3),s=new Float32Array(n);GL.forEach((q,i)=>{p.set(q.slice(0,3),i*3);COL.set(q[4]);c.set([COL.r,COL.g,COL.b],i*3);s[i]=q[3]});
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('col',new THREE.BufferAttribute(c,3));g.setAttribute('sz',new THREE.BufferAttribute(s,1));
 const m=new THREE.ShaderMaterial({uniforms:{m:{value:t},h:{value:600}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:'attribute vec3 col;attribute float sz;varying vec3 c;uniform float h;void main(){c=col;vec4 v=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;gl_PointSize=min(sz*h*projectionMatrix[1][1]/gl_Position.w,h*.9);}',fragmentShader:'uniform sampler2D m;varying vec3 c;void main(){gl_FragColor=vec4(c*pow(texture2D(m,gl_PointCoord).a,1.5)*.5,1.);}'});var glowM=m;const o=new THREE.Points(g,m);o.frustumCulled=false;scene.add(o)}
/* falling petals over the couple */
const PET=[];for(let i=0;i<90;i++)PET.push([84.5+rr(-3.5,3.5),rr(3.6,13),35+rr(-5,5),rnd()*6,.085,0]);const petal=inst(new THREE.OctahedronGeometry(1,0),fm(0x4a2a10),PET,['#ffb81c','#fff6df','#e8557f']);

/* ---------- moving around ---------- */
const orb=new THREE.OrbitControls(cam,R.domElement);orb.enableDamping=true;orb.dampingFactor=.08;orb.maxPolarAngle=1.5;orb.minDistance=12;orb.maxDistance=330;orb.enabled=false;
/* the guided walk: position, look-at point, caption */
const E=5.7,TOUR=[
 [[-32,7.5,5],[0,7,5],'Entrance','Entrance arch with fresh flowers, and a framed banner on each side'],
 [[-9,E,5],[14,6,5],'Entrance','Entrance arch with fresh flowers, and a framed banner on each side'],
 [[12,E,5],[40,6,5],'Runway','Closed runway: draped walls, flower pillars, hanging strings and red carpet'],
 [[44,E,5],[72,6,5],'Runway','Closed runway: draped walls, flower pillars, hanging strings and red carpet'],
 [[71,E,5],[86,7,17],'Walkway','The runway opens to the stage and the mandap'],
 [[90,6.4,7.5],[83,9,30],'Mandap','Mandap as per the reference photo, with the ceremony going on'],
 [[100.4,7.8,22],[80,9.8,35],'Mandap','Mandap as per the reference photo, with the ceremony going on'],
 [[100.6,8.2,35],[80,10.2,35],'Mandap','Mandap as per the reference photo, with the ceremony going on'],
 [[97,6.6,50],[82,8.6,36],'Family seating','Chairs for family opposite the stage, with a clear walkway between'],
 [[95.5,E,60],[89,6,72],'Arch','Flower arch from the stage side to seating and dinner'],
 [[89,E,73],[60,7,88],'Main seating','Main seating with a large screen that shows the stage live'],
 [[80.5,6.8,92],[2,8,86],'Main seating','Main seating with a large screen that shows the stage live'],
 [[86,E,103],[60,6,125],'Dining','Dining area with round tables, a draped canopy and flood lights'],
 [[88,6.6,117],[45,4.6,137],'Dining','Dining area with round tables, a draped canopy and flood lights'],
 [[74,6.4,128],[30,4.5,144],'Buffet','Buffet counters along the far side'],
 [[44,6,127.8],[14,5,122],'Buffet','Buffet counters along the far side'],
 [[22,E,111],[0,6.6,110],'Exit','Separate exit arch, so guests move one way'],
 [[-6,E,110],[-22,6,100],'Exit','Separate exit arch, so guests move one way'],
 [[-24,9,84],[35,3,42],'Water side','Lamps on the water, with a lit barricade all around it'],
 [[-22,20,58],[38,2,42],'Water side','Lamps on the water, with a lit barricade all around it'],
 [[-22,62,150],[55,0,72],'Full view','The full venue at night'],
 [[60,92,205],[55,0,70],'Full view','The full venue at night']];
const PC=new THREE.CatmullRomCurve3(TOUR.map(t=>new THREE.Vector3(...t[0])),false,'centripetal'),TT=TOUR.map(t=>new THREE.Vector3(...t[1]));
const DUR=TOUR.map((t,i)=>{if(!i)return 0;const a=TOUR[i-1];const d=Math.hypot(t[0][0]-a[0][0],t[0][1]-a[0][1],t[0][2]-a[0][2]);return i>17?Math.max(4,d/12):Math.max(3.4,d/6.2)});const CUM=[];DUR.reduce((s,d,i)=>CUM[i]=s+d,0);const TOT=CUM[CUM.length-1];
let mode='tour',play=true,T=0,yaw=0,pitch=0,fly=null,labelsOn=true;const pos=new THREE.Vector3(),look=new THREE.Vector3();
const sm=u=>u*u*(3-2*u);
function tourAt(t,p,l){let i=1;while(i<CUM.length-1&&CUM[i]<t)i++;const u=Math.min(1,Math.max(0,(t-CUM[i-1])/DUR[i])),n=TOUR.length-1;p.copy(PC.getPoint((i-1+u)/n));l.lerpVectors(TT[i-1],TT[i],sm(u));return u>.55?i:i-1}
/* places a visitor may stand while walking freely: x1,z1,x2,z2 */
const FREE=[[-30,.8,0,9.2],[-30,-10,-6,120],[-1,1.2,71,8.8],[70,1,108.6,22.6],[90.8,1,100.2,69],[71.2,59.5,109,69],[84.9,68,93.1,72],[78.5,70.9,94.2,149],[1,99.9,94.5,141.5],[1,99.9,109,141.5],[95.5,90.8,109,141.5],[-30,105.8,2,114.2]];
const free=(x,z)=>FREE.some(r=>x>=r[0]&&x<=r[2]&&z>=r[1]&&z<=r[3])&&!(x>94.5&&z>69.9&&z<90.5);
const cap=$('cap'),capT=$('capT'),bar=$('bar'),chips=[...document.querySelectorAll('[data-go]')];let shown='';
function say(i){const t=TOUR[i];if(shown===t[2])return;shown=t[2];capT.textContent=t[2];cap.textContent=t[3];chips.forEach(b=>b.setAttribute('aria-pressed',b.dataset.go===t[2]))}
function ui(){$('play').setAttribute('aria-pressed',mode==='tour'&&play);$('playT').textContent=mode==='tour'&&play?'Pause':(T>=TOT?'Start again':'Play tour');$('playI').setAttribute('d',mode==='tour'&&play?'M8 5v14M16 5v14':'M8 5l11 7-11 7z');$('walk').setAttribute('aria-pressed',mode==='walk');$('top').setAttribute('aria-pressed',mode==='orbit');$('pad').hidden=mode!=='walk';$('hint').textContent=mode==='orbit'?'Drag to turn, pinch or scroll to zoom':mode==='walk'?(matchMedia('(pointer:coarse)').matches?'Use the round pad to walk. Drag anywhere to look around':'Use arrow keys or W A S D to walk. Drag to look around'):'Drag at any time to stop and look around';lab.hidden=mode!=='orbit'}
function faceFrom(l,p){const d=l.clone().sub(p);yaw=Math.atan2(d.x,d.z);pitch=Math.atan2(d.y,Math.hypot(d.x,d.z))}
function toWalk(){if(mode==='walk')return;const p=cam.position.clone();const l=new THREE.Vector3();cam.getWorldDirection(l);if(mode==='orbit'||p.y>9||!free(p.x,p.z)){const q=mode==='orbit'?[96.5,30]:null;let best=q,bd=1e9;if(!q)for(const r of FREE){const x=Math.min(r[2],Math.max(r[0],p.x)),z=Math.min(r[3],Math.max(r[1],p.z)),d=Math.hypot(x-p.x,z-p.z);if(d<bd&&free(x,z)){bd=d;best=[x,z]}}cam.position.set(best[0],E,best[1]);if(q){yaw=-Math.PI/2;pitch=.12}else faceFrom(cam.position.clone().add(l),cam.position)}else faceFrom(p.clone().add(l),p);orb.enabled=false;mode='walk';play=false;ui()}
function toOrbit(){mode='orbit';play=false;orb.enabled=true;const ar=cam.aspect;ar<1?cam.position.set(96,132,168):cam.position.set(143,100,184);orb.target.set(54,0,74);orb.update();capT.textContent='Full view';cap.textContent='The full venue at night. Sizes are to be confirmed on site';shown='';chips.forEach(b=>b.setAttribute('aria-pressed',b.dataset.go==='Full view'));ui()}
function goTour(t,p){orb.enabled=false;mode='tour';play=p;T=t;ui()}
$('play').onclick=()=>{if(mode==='tour'&&play){play=false;ui()}else goTour(T>=TOT-.05?0:T,true)};
$('walk').onclick=()=>mode==='walk'?goTour(T,true):toWalk();$('top').onclick=()=>mode==='orbit'?goTour(T,false):toOrbit();
chips.forEach(b=>b.onclick=()=>{if(b.dataset.go==='Full view'){toOrbit();return}const ks=TOUR.map((t,i)=>t[2]===b.dataset.go?i:-1).filter(i=>i>=0);shown='';goTour(CUM[ks[b.dataset.go==='Exit'?0:ks.length>2?ks.length-1:Math.min(1,ks.length-1)]],false);b.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})});
$('seek').oninput=e=>{shown='';goTour(e.target.value/1000*TOT,false)};
$('full').onclick=()=>{const on=stageEl.classList.toggle('full');document.body.classList.toggle('lock',on);$('full').setAttribute('aria-pressed',on);size()};
/* drag to look */
const K={};let dragId=null,lx=0,ly=0,moved=0;const el=R.domElement;
el.addEventListener('pointerdown',e=>{if(mode==='orbit')return;dragId=e.pointerId;lx=e.clientX;ly=e.clientY;moved=0;try{el.setPointerCapture(dragId)}catch(x){}});
el.addEventListener('pointermove',e=>{if(e.pointerId!==dragId||mode==='orbit')return;const dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);if(moved<6)return;if(mode==='tour')toWalk();yaw+=dx*.0045;pitch=Math.max(-1.1,Math.min(1.1,pitch+dy*.0038))});
['pointerup','pointercancel'].forEach(n=>el.addEventListener(n,e=>{if(e.pointerId===dragId)dragId=null}));
const KEY={arrowup:'f',w:'f',arrowdown:'b',s:'b',arrowleft:'l',a:'l',arrowright:'r',d:'r'};
addEventListener('keydown',e=>{const k=KEY[e.key.toLowerCase()];if(e.key==='Escape'&&stageEl.classList.contains('full'))$('full').click();if(!k||e.ctrlKey||e.metaKey||/INPUT/.test(e.target.tagName))return;if(mode!=='walk'&&!stageEl.classList.contains('full')&&!stageEl.matches(':hover'))return;e.preventDefault();if(mode!=='walk')toWalk();K[k]=1});addEventListener('keyup',e=>{const k=KEY[e.key.toLowerCase()];if(k)K[k]=0});addEventListener('blur',()=>{for(const k in K)K[k]=0});
const pad=$('pad'),nub=$('nub');let jx=0,jy=0,pid=null;const pm=e=>{const r=pad.getBoundingClientRect(),h=r.width/2;let x=(e.clientX-r.left-h)/h,y=(e.clientY-r.top-h)/h;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}jx=x;jy=y;nub.style.transform=`translate(${x*h*.6}px,${y*h*.6}px)`};
pad.addEventListener('pointerdown',e=>{pid=e.pointerId;pad.setPointerCapture(pid);pm(e);e.preventDefault()});pad.addEventListener('pointermove',e=>{if(e.pointerId===pid)pm(e)});['pointerup','pointercancel'].forEach(n=>pad.addEventListener(n,()=>{pid=null;jx=jy=0;nub.style.transform=''}));
/* labels, only in the full view */
const lab=$('lab'),LB=[['Mandap and stage',80,20,35],['Flood light tower',80,29,72],['Flood light tower',5,29,146],['Flood light tower',105,29,146],['Entrance',-3,14,5],['Exit',-1,14,110],['Closed runway',35,12,5],['Family seating',104,6,44],['Water with lamps',35,2,42],['Main seating',46,6,86],['Large screen',2,15,86],['Dining',60,8,120],['Buffet',54,12,146],['Emergency exit',110,12,127]].map(l=>{const d=document.createElement('span');d.textContent=l[0];lab.append(d);return[d,new THREE.Vector3(l[1],l[2],l[3])]});
let W=1,H=1;function size(){W=stageEl.clientWidth;H=stageEl.clientHeight;R.setSize(W,H,false);cam.aspect=W/H;const hf=64*Math.PI/180;cam.fov=Math.min(86,Math.max(56,2*Math.atan(Math.tan(hf/2)/cam.aspect)*180/Math.PI));cam.updateProjectionMatrix();glowM.uniforms.h.value=H*dpr*.5}
new ResizeObserver(size).observe(stageEl);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;if(reduce)play=false;
let last=0,ft=0,fc=0,vis=true;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(stageEl);
function step(dt,now){
 if(mode==='tour'){if(play){T+=dt;if(T>=TOT){T=TOT;play=false;ui()}}const i=tourAt(T,pos,look);cam.position.copy(pos);cam.lookAt(look);say(i);if(document.activeElement!==$('seek')||play)$('seek').value=T/TOT*1000}
 else if(mode==='walk'){const f=(K.f?1:0)-(K.b?1:0)-jy,s=(K.r?1:0)-(K.l?1:0)+jx,v=9*dt,x=(Math.sin(yaw)*f-Math.cos(yaw)*s)*v,z=(Math.cos(yaw)*f+Math.sin(yaw)*s)*v,p=cam.position;if(free(p.x+x,p.z+z)){p.x+=x;p.z+=z}else if(free(p.x+x,p.z))p.x+=x;else if(free(p.x,p.z+z))p.z+=z;p.y+=(E-p.y)*Math.min(1,dt*3);cam.lookAt(p.x+Math.sin(yaw)*Math.cos(pitch),p.y+Math.sin(pitch),p.z+Math.cos(yaw)*Math.cos(pitch))}
 else{orb.update();const used=[];LB.forEach(([d,v])=>{tv.copy(v).project(cam);const x=(tv.x+1)/2*W,y=(1-tv.y)/2*H,hw=d.textContent.length*3.6+12,ok=tv.z<1&&!used.some(u=>Math.abs(u[0]-x)<u[2]+hw&&Math.abs(u[1]-y)<25);if(ok)used.push([x,y,hw]);d.style.transform=`translate(-50%,-50%) translate(${x}px,${y}px)`;d.style.visibility=ok?'':'hidden'})}
 ROOF.forEach(m=>{m.opacity=cam.position.y>17?.22:1;m.depthWrite=m.opacity===1});
 const t=now/1000;waterU.t.value=t;flames.forEach((f,i)=>{const s=1+Math.sin(t*9+f.userData.p)*.22;f.scale.set(1,s,1);f.rotation.z=Math.sin(t*5+f.userData.p)*.12});
 const m=reduce?0:t;WALK.forEach(w=>{const u=(w.u+m*w.v/RL)%1;RC.getPointAt(u,tv);RC.getTangentAt(u,tg);w.x=tv.x+tg.z*w.o;w.z=tv.z-tg.x*w.o;w.y=Math.abs(Math.sin(m*4.4+w.o*5))*.07;w.ry=Math.atan2(tg.x,tg.z);if(Math.hypot(w.x-cam.position.x,w.z-cam.position.z)<5.5)w.y=-20});WM.forEach(([L,ms])=>place(L,ms));
 PET.forEach((p,i)=>{let y=p[1]-(m*1.5+i*.37)%9.6;if(y<3.6)y+=9.6;D3.position.set(p[0]+Math.sin(m+i)*.4,y,p[2]);D3.rotation.set(m*2+i,i,m);D3.scale.set(.09,.03,.09);D3.updateMatrix();petal.setMatrixAt(i,D3.matrix)});petal.instanceMatrix.needsUpdate=true}
function loop(now){requestAnimationFrame(loop);const dt=Math.min(.06,(now-last)/1000||0);last=now;if(!vis||document.hidden)return;step(dt,now);R.render(scene,cam);
 ft+=dt;if(++fc===50){if(ft/50>.042&&dpr>.8){dpr=Math.max(.8,dpr*.78);R.setPixelRatio(dpr);size()}ft=fc=0}}
function screenShot(){const c=new THREE.PerspectiveCamera(50,1.5,.5,300);c.position.set(103,8.4,35);c.lookAt(80,9.6,35);led.visible=false;const h=glowM.uniforms.h.value;glowM.uniforms.h.value=256;R.setRenderTarget(rt);R.render(scene,c);R.setRenderTarget(null);glowM.uniforms.h.value=h;led.visible=true}
const go=()=>{size();step(0,performance.now());screenShot();$('load').hidden=true;ui();requestAnimationFrame(loop)};
let started=false;const once=()=>{if(!started){started=true;go()}};Promise.all(waits).then(once);setTimeout(once,15000);
window.VENUE={R,scene,cam,at:(t,p=false)=>goTour(t*TOT,p),orbit:toOrbit,walk:toWalk,CUM,TOT,TOUR,frame:()=>{step(0,performance.now());R.render(scene,cam)},counts:()=>({flowers:BALL.length+BUD.length+LEAF.length,bulbs:BULB.length,people:PEOPLE.length+WALK.length,chairs:seat.length,tri:R.info.render.triangles,calls:R.info.render.calls})};
})();
