/* Versión Vensa One: edificio 3D con el scroll, etapas ligadas al scroll, frase que se ilumina, documentos que se revelan */
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),hero=$('.hero'),cv=$('#c3'),ui=[$('.lv'),$('.cue')],N=6,H=3,F=[];
let R,S,C;
if(window.THREE){S=new THREE.Scene();C=new THREE.PerspectiveCamera(32,1,.1,200);R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,2));
 S.add(new THREE.GridHelper(30,30,0x7a6a3a,0x2a2415));
 const mS=new THREE.MeshBasicMaterial({color:0xc9a45c,transparent:true,opacity:.18}),mC=new THREE.MeshBasicMaterial({color:0xd9c28a}),mR=new THREE.MeshBasicMaterial({color:0xe5383b}),mL=new THREE.LineBasicMaterial({color:0xf0e2b8});
 for(let i=0;i<N;i++){const g=new THREE.Group();g.position.y=i*H;const s=new THREE.Mesh(new THREE.BoxGeometry(12.6,.25,8.6),mS);s.position.y=H-.125;g.add(s);const e=new THREE.LineSegments(new THREE.EdgesGeometry(s.geometry),mL);e.position.copy(s.position);g.add(e);
  [-6,-2,2,6].forEach(x=>[-4,0,4].forEach(z=>{const c=new THREE.Mesh(new THREE.BoxGeometry(.45,H,.45),mC);c.position.set(x,H/2,z);g.add(c)}));
  const w=new THREE.Mesh(new THREE.BoxGeometry(.4,H,2.6),mR);w.position.set(-6,H/2,2);g.add(w);S.add(g);F.push(g)}}
const words=$('#frase');words.innerHTML=words.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');const W=$$('#frase span');
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
function tick(){const vh=innerHeight,p=reduce?1:clamp(scrollY/(hero.offsetHeight-vh)),on=scrollY<hero.offsetHeight;
 cv.style.visibility=ui[0].style.visibility=ui[1].style.visibility=on?'visible':'hidden';
 if(R&&on){const w=innerWidth;R.setSize(w,vh,false);C.aspect=w/vh;C.updateProjectionMatrix();const t=clamp((p-.08)/.8)*N;let n=0;
  F.forEach((g,i)=>{const k=clamp(t-i);g.scale.y=Math.max(k,.001);g.visible=k>0||i==0;if(k>0)n=i+1});
  const a=.7+p*1.5,r=w<800?46:34;C.position.set(Math.sin(a)*r,32-clamp(p*3)*20,Math.cos(a)*r);C.lookAt(w<800?0:8,p*N*H*.35,0);R.render(S,C);$('#lv').textContent=Math.max(1,n)}
 const k=$('.caso').getBoundingClientRect(),q=clamp(-k.top/(k.height-vh));setStage(Math.min(2,Math.floor(q*3)));$('#bar').style.transform=`scaleX(${q})`;
 const pr=$('.people').getBoundingClientRect(),z=clamp((vh*.85-pr.top)/(vh*.9));W.forEach((s,i)=>s.classList.toggle('on',i<z*W.length))}
addEventListener('scroll',tick,{passive:true});addEventListener('resize',tick);tick();
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.25});$$('.rv').forEach(e=>io.observe(e));
