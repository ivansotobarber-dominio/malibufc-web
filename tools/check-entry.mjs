import { readFileSync, existsSync, statSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';
import { createCrest, CREST_MOTION } from '../js/entrada-crest.js';
import { Box3 } from '../assets/vendor/three/three.module.min.js';

const root=resolve(import.meta.dirname,'..');
const read=p=>readFileSync(resolve(root,p),'utf8');
const files=['index.html','inicio/index.html','calendario/index.html','plantilla/index.html','estadisticas/index.html','tienda/index.html','noticias/preseleccion-tenerife-2027/index.html','aviso-legal.html','privacidad.html','cookies.html','condiciones-pedido.html','404.html'];
const route=read('js/entrada-route.js');
for(const hash of ['', '#', '#club', '#cronica-2026-10-19-tumberos']) {
  let redirected;
  runInNewContext(route,{location:{hash,search:'?test=1',replace:url=>redirected=url}});
  assert.equal(redirected,hash.length>1?'/inicio/?test=1'+hash:undefined);
}
assert(!/sessionStorage|localStorage|document\.cookie/.test(route+read('js/entrada.js')));
assert.match(read('index.html'),/href="\/inicio\/" aria-label="Entrar/);
assert(!read('inicio/index.html').includes('entrada-route.js'));
assert.match(read('inicio/index.html'),/canonical" href="https:\/\/malibufc.es\/inicio\/"/);
assert.match(read('robots.txt'),/Disallow: \//);
assert.match(read('js/entrada.js'),/prefers-reduced-motion/);
assert.match(read('js/entrada-scene.js'),/webglcontextlost/);
assert.match(read('js/entrada-scene.js'),/document.hidden/);
let links=0;
for(const file of files) {
  const html=read(file);
  for(const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url=match[1]; assert(!/[<>]/.test(url),`${file}: malformed attribute ${url}`);
    if(/^(https?:|mailto:|tel:|data:)/.test(url))continue;
    const [beforeHash,hash]=url.split('#'); const pathname=beforeHash.split('?')[0];
    let target=pathname?resolve(pathname.startsWith('/')?root:dirname(resolve(root,file)),pathname.replace(/^\//,'')):resolve(root,file);
    assert(existsSync(target),`${file}: missing ${url}`);
    if(statSync(target).isDirectory())target=resolve(target,'index.html');
    assert(existsSync(target),`${file}: missing index ${url}`);
    // Some content anchors are generated from config at runtime.
    if(hash&&!hash.startsWith('cronica-'))assert(readFileSync(target,'utf8').includes(`id="${hash}"`),`${file}: missing anchor ${url}`);
    links++;
  }
}
const ctx={window:{}};runInNewContext(read('js/config.js'),ctx);
for(const event of ctx.window.MALIBU_CONFIG.calendar.events)if(event.reportAnchor)assert(event.reportAnchor.startsWith('/inicio/#'));
assert.equal(ctx.window.MALIBU_CONFIG.siteReady,false);
// Exercise reduced-motion and explicit opt-in without loading the GPU module.
const elements=new Map();
const element=selector=>{
  if(!elements.has(selector))elements.set(selector,{dataset:{},listeners:{},attributes:{},addEventListener(name,fn){this.listeners[name]=fn;},setAttribute(name,value){this.attributes[name]=value;}});
  return elements.get(selector);
};
const preference={matches:true,addEventListener(name,fn){this.change=fn;}};
runInNewContext(read('js/entrada.js'),{
  document:{querySelector:element},window:{MALIBU_CONFIG:ctx.window.MALIBU_CONFIG},
  matchMedia:()=>preference,requestIdleCallback(){},setTimeout(){},navigator:{}
});
preference.change();
assert.equal(element('#motion-toggle').textContent,'Activar movimiento');
assert.equal(element('#motion-toggle').attributes['aria-pressed'],'true');
element('#motion-toggle').listeners.click();
assert.equal(element('#motion-toggle').textContent,'Pausar movimiento');
const sculpted=createCrest();
assert.equal(sculpted.children.filter(item=>item.name.startsWith('letter-')).length,6);
for(const name of ['gold-die','black-die']) {
  const die=sculpted.getObjectByName(name);
  assert(die,`Missing solid ${name}`);
  const cube=die.children.find(item=>item.isMesh);
  cube.geometry.computeBoundingBox();
  const box=cube.geometry.boundingBox;
  assert(box.max.z-box.min.z>.8,'Dice must have real depth, not a plane');
  assert.equal(die.children.filter(item=>item.isGroup).length,6,'Six decorated die faces');
}
for(const letter of sculpted.children.filter(item=>item.name.startsWith('letter-')))assert(letter.geometry.parameters.options.depth>=.09);
let minimumGap=Infinity;
for(let iy=0;iy<=60;iy++)for(let ix=0;ix<=20;ix++){
  const range=CREST_MOTION.pointerYaw+CREST_MOTION.swayYaw;
  sculpted.rotation.set(CREST_MOTION.pitch+(ix/20*2-1)*CREST_MOTION.pointerPitch,CREST_MOTION.yaw+(iy/60*2-1)*range,0);
  sculpted.updateMatrixWorld(true);
  const left=new Box3().setFromObject(sculpted.getObjectByName('gold-die'));
  const right=new Box3().setFromObject(sculpted.getObjectByName('black-die'));
  minimumGap=Math.min(minimumGap,right.min.x-left.max.x);
}
assert(minimumGap>.07,`Dice overlap or insufficient gap under tilt: ${minimumGap}`);
console.log(`PASS: sculpted letters and six-faced dice, minimum projected gap ${minimumGap.toFixed(3)} across 1281 tilt combinations.`);
console.log(`PASS: ${files.length} public pages, ${links} local links/assets, legacy hash routing, direct entry, no visit storage, unchanged launch controls.`);
