'use strict';
let labStream=null, labEpoch=0;
function hwLog(s){$('hardwareStatus').textContent=s;let l=$('labLog');l.textContent=(new Date().toLocaleTimeString()+' '+s+'\n'+l.textContent).slice(0,8000)}
function hwStop(){labEpoch++;labStream?.getTracks().forEach(t=>t.stop());labStream=null;$('labVideo').srcObject=null}
async function openVideo(v,rear=true){if(!navigator.mediaDevices?.getUserMedia)throw Error('Camera API unavailable; open HTTPS in Safari or Chrome');hwLog('Requesting camera permission; secure='+window.isSecureContext);let s;try{s=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:rear?'environment':'user'}},audio:false})}catch(e){if(!['OverconstrainedError','NotFoundError'].includes(e.name))throw e;s=await navigator.mediaDevices.getUserMedia({video:true,audio:false})}try{v.muted=true;v.playsInline=true;v.srcObject=s;hwLog('Camera permission granted; starting preview');await v.play();hwLog('Camera active: '+(s.getVideoTracks()[0].label||'camera'));return s}catch(e){s.getTracks().forEach(t=>t.stop());throw e}}
function closeVisual(){for(const [name,fn] of [['lab',()=>hwStop()],['QR',()=>stopQR()],['Quad',()=>stopQuad()],['camera',()=>stopCamera()],['matrix',()=>stopMatrix()]]){try{fn()}catch(e){hwLog('Cleanup '+name+': '+e.message)}}}
$('labStop').onclick=()=>{hwStop();hwLog('Hardware test stopped')};
$('labCam').onclick=async()=>{hwLog('Camera test requested');closeVisual();let epoch=labEpoch;try{let s=await openVideo($('labVideo'),false);if(epoch!==labEpoch)s.getTracks().forEach(t=>t.stop());else labStream=s}catch(e){hwLog(e.name+': '+e.message)}};
$('labTorch').onclick=async()=>{hwLog('Rear LED test requested');closeVisual();let epoch=labEpoch;try{let s=await openVideo($('labVideo'));if(epoch!==labEpoch){s.getTracks().forEach(t=>t.stop());return}labStream=s;let t=s.getVideoTracks()[0];hwLog('Camera capabilities: '+JSON.stringify(t.getCapabilities?.()||{}));if(!t.getCapabilities?.().torch)throw Error('Rear LED control not exposed by browser; use screen fallback');await t.applyConstraints({advanced:[{torch:true}]});hwLog('LED requested ON for 1 second');await wait(1000);await t.applyConstraints({advanced:[{torch:false}]});hwLog('LED requested OFF')}catch(e){hwLog(e.name+': '+e.message)}finally{if(epoch===labEpoch)hwStop()}};
$('labQuad').onclick=()=>{let c=$('labCanvas');c.width=c.height=300;let g=c.getContext('2d');['red','green','blue','white'].forEach((x,i)=>{g.fillStyle=x;g.fillRect(i%2*150,Math.floor(i/2)*150,150,150)});hwLog('QuadColor test pattern drawn')};
$('labQR').onclick=()=>{try{let q=new QRCode(-1,0);q.addData('RC01 TEST HELLO');q.make();let c=$('labCanvas'),n=q.getModuleCount();c.width=c.height=(n+8)*8;let g=c.getContext('2d');g.fillStyle='white';g.fillRect(0,0,c.width,c.height);g.fillStyle='black';for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(q.isDark(r,k))g.fillRect((k+4)*8,(r+4)*8,8,8);hwLog('Static QR generated: RC01 TEST HELLO')}catch(e){hwLog('QR generation: '+e.message)}};
// Use the proven Hardware Lab camera path for every receiver.
let receiverStarting=false;
for(const [id,video,read,active] of [['camera','optVideo','optRead',()=>opticalStream],['quadCamera','quadVideo','quadRead',()=>qs],['qrCamera','qrVideo','qrRead',()=>qrStream]]){
 const button=$(id),old=button.onclick;
 if(typeof old!=='function'){hwLog('Missing receiver handler: '+id);continue;}
 button.onclick=async()=>{
  if(receiverStarting){hwLog('Camera startup already in progress');return}
  if(tx||sending){hwLog('Stop transmission before opening camera');return}
  receiverStarting=true;hwLog(id+' requested');
  try{
   if(active()){await old();hwLog('Receiver stopped');return}
   closeVisual();
   $(read).textContent='Requesting camera permission';
   await old();
   hwLog($(video).srcObject?'Camera stream active · '+id:('Receiver failed: '+$(read).textContent));
  }catch(e){hwLog(id+' '+e.name+': '+e.message)}finally{receiverStarting=false}
 };
}
// Independent screen tap fallback; uses the existing tap alphabet and timing.
let ledSend=sendLetters;sendLetters=async function(){if($('tapSource')?.value!=='screen'){hwStop();return ledSend()}if(tx||sending)return;let text=$('message').value.toUpperCase();if(!/^[A-Z ]+$/.test(text)){hwLog('Letters and spaces only');return}if(!confirm('Send unencrypted screen tap code?'))return;closeVisual();let lamp=$('optLamp'),overlay=$('optOverlay'),u=+$('tapSpeed').value;tx=sending=true;opticalCancel=false;$('send').disabled=true;overlay.classList.remove('hidden');lamp.style.background='black';let group=async n=>{for(let i=0;i<n;i++){if(opticalCancel||document.hidden)throw Error('Stopped');lamp.style.background='white';await wait(u);lamp.style.background='black';if(i<n-1)await wait(u)}};try{await wait(8*u);for(let i=0;i<text.length;i++){let [r,c]=tapPair(text[i]);await group(r);await wait(3*u);await group(c);await wait(6*u);progress('tx',i+1,text.length,'Letter sent')}hwLog('Screen tap code sent; unconfirmed')}catch(e){hwLog(e.message)}finally{lamp.style.background='';overlay.classList.add('hidden');tx=sending=false;$('send').disabled=false}};

window.addEventListener('unhandledrejection',e=>hwLog('Unhandled: '+(e.reason?.message||e.reason)));window.addEventListener('error',e=>hwLog('Script error: '+e.message));
