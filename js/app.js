/* Comportamiento compartido: etapas con video, visor de documentos y formulario a WhatsApp */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const notes=["Observa cómo se organiza el nivel y se definen los elementos en planta.","Localiza el muro destacado en la vista tridimensional del edificio.","Examina la memoria y la lámina de documentación del ejemplo."];
window.setStage=i=>{const v=$('#cv');if(!v||v.dataset.cur==i)return;v.dataset.cur=i;$$('[data-s]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.s==i)));$('#note').textContent=notes[i];v.removeAttribute('poster');v.src='media/caso'+i+'.mp4';v.play().catch(()=>{})};
$$('[data-s]').forEach(b=>b.onclick=()=>setStage(b.dataset.s));
const dl=$('#dlg');
if(dl){const big=$('#big'),z=$('#zoom');
 $$('[data-img]').forEach(b=>b.onclick=()=>{big.src='media/'+b.dataset.img+'.jpg';big.alt=b.dataset.name;big.classList.remove('big');$('#cap').textContent=b.dataset.name;z.textContent='Ampliar 2×';dl.showModal()});
 z.onclick=()=>{z.textContent=big.classList.toggle('big')?'Ajustar imagen':'Ampliar 2×'};$('#close').onclick=()=>dl.close()}
const D={licencia:'Hola, Ing. Reynaldo. Vi EDIFICAD y quisiera conocer el precio y las condiciones de la licencia.',asesoria:'Hola, Ing. Reynaldo. Quisiera asesoramiento gratuito sobre EDIFICAD. Mi duda es ',seguimiento:'Hola, Ing. Reynaldo. Quisiera retomar nuestra consulta sobre '};
const sel=$('#m'),tx=$('#t'),dr={};let cur='asesoria';
function setM(v){dr[cur]=tx.value;cur=v;sel.value=v;tx.value=dr[v]??D[v]}
tx.value=D[cur];sel.onchange=()=>setM(sel.value);$$('[data-m]').forEach(a=>a.addEventListener('click',()=>setM(a.dataset.m)));
$('form').onsubmit=e=>{e.preventDefault();if(tx.value.trim())location.href='https://wa.me/59171161141?text='+encodeURIComponent(tx.value.trim())};
