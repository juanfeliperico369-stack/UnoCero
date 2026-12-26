// Toca cada pieza sin parlantes y mide pico, volumen, graves y agudos. Uso: node musica.js <desde> <hasta>
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch();const [a0,a1]=process.argv.slice(2).map(Number);const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message,(e.stack||'').split('\n')[1]));
await p.goto('file://'+require('path').resolve(__dirname,'../../index.html'));await p.waitForTimeout(700);
const N=await p.evaluate(()=>MUXP.length);
for(let i=a0;i<Math.min(a1,N);i++){const r=await p.evaluate(async i=>{muxStop();const P=MUXP[i],seg=24,oc=new OfflineAudioContext(2,44100*seg,44100);AU=oc;MUX.ctx=null;MUX.out=null;MU.b.clear();const T=performance.now();muxArma();MUX.master.gain.cancelScheduledValues(0);MUX.master.gain.value=1;MUX.niv.gain.value=muNivel(P);
const L=muxLargo(P);let t=0.1,k=P.mel?L:0,err='';while(t<seg-1){try{(P.mel?muxPasoM:muxPaso)(P,t,k)}catch(e){err=e.message}t+=muxDurP(P);k++}
const ms=performance.now()-T,B=await oc.startRendering(),x=B.getChannelData(0),y=B.getChannelData(1);let pk=0,e=0,lr=0,a=0,g=0,l1=0,l2=0;for(let j=44100;j<x.length;j++){const v=(x[j]+y[j])/2;pk=Math.max(pk,Math.abs(x[j]),Math.abs(y[j]));e+=v*v;lr+=((x[j]-y[j])/2)**2;l1+=(v-l1)*0.035;l2+=(v-l2)*0.35;g+=l1*l1;a+=(v-l2)**2}
return[P.en,'|',P.tipo,'pk',pk.toFixed(2),'rms',(10*Math.log10(e/x.length)).toFixed(1),'lados',(lr/e).toFixed(2),'graves',(g/e).toFixed(2),'agudos',(a/e).toFixed(3),'ms',Math.round(ms),err]},i);console.log(i,r.join(' '))}
await b.close()})()
