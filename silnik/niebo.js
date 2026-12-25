
import * as T from '../lib/three.module.js';

export const PORY = {
  rano: {az: 52, wys: 27, slonce: [1, .80, .58], moc: 6.4, zenit: [.22, .38, .70], horyzont: [.80, .80, .78], luna: [1.6, 1.15, .7], niebo: .80, eks: .98, odbicie: [.30, .28, .20], chmury: .45, noc: 0},
  poludnie: {az: 62, wys: 50, slonce: [1, .92, .80], moc: 6.6, zenit: [.20, .40, .80], horyzont: [.74, .84, .95], luna: [.7, .7, .6], niebo: .72, eks: .9, odbicie: [.30, .30, .22], chmury: .5, noc: 0},
  zlota: {az: 28, wys: 13, slonce: [1, .68, .41], moc: 6.4, zenit: [.24, .33, .56], horyzont: [.92, .78, .64], luna: [2.4, 1.4, .7], niebo: .62, eks: 1.38, odbicie: [.30, .22, .13], chmury: .5, noc: .12},
  wieczor: {az: 196, wys: 16, slonce: [.62, .66, .95], moc: .55, zenit: [.075, .125, .30], horyzont: [.34, .28, .33], luna: [.55, .30, .18], niebo: .85, eks: 1.75, odbicie: [.05, .05, .06], chmury: .3, noc: 1}
};
export const kierunek = (az, wys, c = new T.Vector3()) => { const a = az * Math.PI / 180, h = wys * Math.PI / 180; return c.set(Math.cos(h) * Math.cos(a), Math.sin(h), -Math.cos(h) * Math.sin(a)); };

export function niebo(P, d, s, w = [0, 0, 0]) { const y = Math.max(0, d.y), h = Math.pow(1 - y, 3.2), k = Math.max(0, d.dot(s)), g = Math.pow(k, 5) * .55 * (1 - y * .6) + Math.pow(k, 40) * .8; for (let i = 0; i < 3; i++) w[i] = (P.zenit[i] * (1 - h) + P.horyzont[i] * h + P.luna[i] * g + .10 * P.chmury * (P.horyzont[i] + .2)) * P.niebo; return w; }
const FS = `varying vec3 vD; uniform vec3 uS, uZen, uHor, uLun, uOdb; uniform float uMoc, uChm;
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);} float sz(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*sz(p);p=p*2.07+3.1;a*=.5;}return s;}
void main(){ vec3 d=normalize(vD); float y=max(d.y,0.), h=pow(1.-y,3.2), k=max(dot(d,uS),0.); vec3 c=mix(uZen,uHor,h)+uLun*(pow(k,5.)*.55*(1.-y*.6)+pow(k,40.)*.8);
 vec3 q=d/(y+.18); float ch=smoothstep(.50,.78,fbm(vec3(q.x*1.1,q.z*1.1,3.)))*smoothstep(.0,.25,y); c=mix(c,(uHor*1.15+uLun*pow(k,3.)*.6+.1)*(.75+.5*fbm(vec3(q.xz*2.,9.))),ch*uChm*1.2); c*=uMoc;
 c=mix(c,uOdb,smoothstep(.02,-.10,d.y)); gl_FragColor=vec4(c,1.); }`;
export function mapaNieba(r, P, s) { const m = new T.ShaderMaterial({side: T.BackSide, depthWrite: false, uniforms: {uS: {value: s}, uZen: {value: new T.Vector3(...P.zenit)}, uHor: {value: new T.Vector3(...P.horyzont)}, uLun: {value: new T.Vector3(...P.luna)}, uOdb: {value: new T.Vector3(...P.odbicie)}, uMoc: {value: P.niebo}, uChm: {value: P.chmury}}, vertexShader: 'varying vec3 vD; void main(){vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: FS}), sc = new T.Scene(); sc.add(new T.Mesh(new T.SphereGeometry(10, 48, 32), m)); const g = new T.PMREMGenerator(r), t = g.fromScene(sc, 0, .1, 50); g.dispose(); return t.texture; }
