import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import * as THREE from 'three';

// ==========================================
// 1. DATASETS
// ==========================================
const TECH_STACK = [
  { name: "After Effects", icon: "🎬" },
  { name: "Photoshop", icon: "🖌️" },
  { name: "Illustrator", icon: "📐" },
  { name: "Cinema 4D", icon: "💎" },
  { name: "Blender 3D", icon: "🌀" },
  { name: "Premiere Pro", icon: "🎞️" },
  { name: "Figma", icon: "✒️" },
  { name: "InDesign", icon: "📖" },
  { name: "Lightroom", icon: "☀️" },
  { name: "CorelDRAW", icon: "🎨" },
  { name: "Motion Graphics", icon: "✨" },
  { name: "DaVinci Resolve", icon: "🎬" }
];

const SKILLS_DATA = [
  { name: "Motion Design & VFX", pct: 95, emoji: "🎬", desc: "Expert in high-end keyframe animation, fluid dynamics, camera tracking, and custom particle systems." },
  { name: "Graphic & Poster Art", pct: 93, emoji: "🎨", desc: "Designing cinematic movie posters and commercial ads using advanced photocomposition and typography." },
  { name: "3D Product Mockups", pct: 88, emoji: "💎", desc: "Modeling and rendering photorealistic packaging mockups, stationery kits, and industrial designs." },
  { name: "Branding & Visual Identity", pct: 92, emoji: "📐", desc: "Creating unified brand guidelines, vector logos, corporate brochures, and digital collateral." },
  { name: "Video Production", pct: 85, emoji: "🎞️", desc: "Cinematic video editing, sound design, color grading, and social media promotional spots." },
  { name: "Print & Page Layouts", pct: 90, emoji: "📖", desc: "Designing multi-page booklets, magazine covers, event flyers, and print-ready vector formats." }
];

const PROJECTS_DATA = [
  { id: 1, title: "Puma Logo Motion Reveal", category: "Video", tags: ["Logo Animation", "Fluid FX", "Branding"], desc: "A premium, dynamic particle and fluid simulation logo reveal motion graphic designed for Puma.", video: "vidoes/PUMA LOGO.mp4", bg: "linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)" },
  { id: 2, title: "Car Game Promo Animation", category: "Video", tags: ["3D Animation", "Promo Video", "Cinematics"], desc: "High-octane commercial game trailer animation showcasing advanced camera tracking and particle systems.", video: "vidoes/CAR GAME ANI.mp4", bg: "linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)" },
  { id: 3, title: "Snack Bar Packaging Identity", category: "Mockup", tags: ["3D Packaging", "Mockup", "Identity"], desc: "Sophisticated modern packaging design and photorealistic product mockups for a premium snack brand.", image: "Snack Bar Mockup.png", bg: "linear-gradient(135deg, #10b981 0%, #06b6d4 100%)" },
  { id: 4, title: "Kantara Movie Poster Art", category: "Poster", tags: ["Digital Illustration", "Art Direction", "Cinema"], desc: "Custom stylized poster illustration capturing the raw energy and folklore essence of Kantara.", image: "kantar movie poster.jpg", bg: "linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)" },
  { id: 5, title: "Vikram Movie Poster Art", category: "Poster", tags: ["Poster Design", "Photo Editing", "Cinematic"], desc: "Dramatic high-contrast key art poster design featuring deep shadow styling and gritty composition.", image: "vikram move poster.jpg", bg: "linear-gradient(135deg, #f59e0b 0%, #e11d48 100%)" },
  { id: 6, title: "Corporate Brochure Layout", category: "Print", tags: ["Print Design", "Typography", "Editorial"], desc: "Elegant double-sided business brochure layout showcasing strict typographic grids and clean geometric spatial design.", image: "Brochure design-01.jpg", bg: "linear-gradient(135deg, #ef4444 0%, #ec4899 100%)" },
  { id: 7, title: "Corporate Identity Stationery", category: "Mockup", tags: ["Stationery", "Mockup", "Branding"], desc: "Comprehensive brand identity system showcase consisting of unified letterheads, cards, and envelopes.", image: "STATIONARY.jpg", bg: "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)" },
  { id: 8, title: "Luxury Watch Ad Campaign", category: "Mockup", tags: ["Advertising", "Graphic Design", "Creative"], desc: "Commercial visual branding design for high-end mechanical watches, blending premium textures with sleek product layouts.", image: "WATCH AD.jpg", bg: "linear-gradient(135deg, #3b82f6 0%, #10b981 100%)" },
  { id: 9, title: "Cafe Launch Event Flyer", category: "Print", tags: ["Flyer", "Print Layout", "Typography"], desc: "Creative promotional poster design for a local artisanal cafe grand opening event.", image: "flyer cafe-01.jpg", bg: "linear-gradient(135deg, #f43f5e 0%, #e11d48 100%)" },
  { id: 10, title: "Fruit Network Motion Graphics", category: "Video", tags: ["Motion Design", "3D Rendering", "Abstract"], desc: "Hypnotic motion graphics short rendering complex network nodes morphing into organic fruit configurations.", video: "vidoes/fruit network.mp4", bg: "linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)" },
  { id: 11, title: "Low-Poly Arnold Portrait", category: "Poster", tags: ["Vector Art", "Low Poly", "Illustration"], desc: "Complex geometric vector artwork rendering the iconic Arnold Schwarzenegger in low-poly style.", image: "LOW POLY ARNOLD.jpg", bg: "linear-gradient(135deg, #0ea5e9 0%, #10b981 100%)" },
  { id: 12, title: "Live Music Event Flyer", category: "Print", tags: ["Flyer Design", "Typography", "Concert"], desc: "Vibrant cyber-punk neon event poster layout designed for a live electronic music performance by DJ Karthik.", image: "DJ KARTHIK.jpg", bg: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)" }
];

const EXPERIENCES_DATA = [
  { year: "2023 - Present", company: "Studio Agni", role: "Lead Motion Designer",
    desc: "Directing high-end motion graphics and video promo campaigns for international retail and entertainment brands.",
    bullets: ["Spearheaded brand identity revamps leading to a 35% increase in visual engagement.", "Designed and animated logo reveals, corporate promo materials, and cinematic key art.", "Coordinated with art directors to deliver cross-platform social media and print marketing campaigns."] },
  { year: "2021 - 2023", company: "PixelKraft Media", role: "Senior Graphic Designer",
    desc: "Created promotional print collaterals, movie posters, and high-fidelity packaging mockups.",
    bullets: ["Crafted award-winning cinematic fan posters and promotional graphics.", "Produced 3D product renders and snack packaging designs for regional consumer brands.", "Automated vector printing processes reducing prepress layout error rates by 25%."] },
  { year: "2019 - 2021", company: "Aura Creative Co.", role: "Graphic Artist",
    desc: "Designed event banners, flyers, restaurant brand kits, and corporate brochures.",
    bullets: ["Authored 50+ custom brochure layouts and multi-page marketing documents.", "Delivered engaging neon flyer designs for live concerts and performance stages.", "Developed brand guidelines and logo vectors for local startups and cafes."] },
  { year: "2017 - 2019", company: "Independent Studio", role: "Freelance Creative Designer",
    desc: "Provided bespoke poster designs, photo edits, and logo vectorizations directly to clients.",
    bullets: ["Delivered 100+ freelance print assets with extremely high client satisfaction ratings.", "Created custom low-poly portraits and digital vector illustrations.", "Designed stationery templates and corporate identity folders for consulting agencies."] }
];

const TESTIMONIALS_DATA = [
  { quote: "Amar operates at a high level. They bring a rare combination of absolute creative precision and outstanding visual taste. The motion assets they delivered left our leadership team absolutely spellbound.", name: "Sarah Jenkins", role: "Creative Director, NovaBrand", initials: "SJ" },
  { quote: "Working with Amar was a total game-changer. They didn't just translate our ideas into templates; they elevated the design, adding gorgeous, organic movements that made our logo feel alive.", name: "Marcus Vance", role: "Art Director, Studio Agni", initials: "MV" },
  { quote: "Amar is an exceptional designer. The corporate brochure and stationery package they designed helped us double our sales conversion rates while maintaining a premium brand perception.", name: "Elena Rostova", role: "Founder, Terroir Boutique", initials: "ER" }
];

// ==========================================
// 2. ANIMATION HELPERS
// ==========================================
const fadeUp = {
  hidden: { opacity: 0, y: 45 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" } }
};
const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.05 } }
};

function Counter({ target, duration = 1.8 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  useEffect(() => {
    if (!isInView) return;
    const end = parseInt(target);
    const steps = Math.ceil(duration * 1000 / 30);
    const step = end / steps;
    let cur = 0;
    const t = setInterval(() => {
      cur++;
      if (cur >= steps) { setCount(end); clearInterval(t); }
      else setCount(Math.floor(step * cur));
    }, 30);
    return () => clearInterval(t);
  }, [isInView, target, duration]);
  return <span ref={ref}>{count}</span>;
}

// ==========================================
// 3. LIQUID ETHER BACKGROUND COMPONENT
// ==========================================
function LiquidEther({
  mouseForce = 20, cursorSize = 100, isViscous = false, viscous = 30,
  iterationsViscous = 32, iterationsPoisson = 32, dt = 0.014, BFECC = true,
  resolution = 0.5, isBounce = false,
  colors = ['#5227FF', '#FF9FFC', '#B497CF'],
  style = {}, className = '',
  autoDemo = true, autoSpeed = 0.5, autoIntensity = 2.2,
  takeoverDuration = 0.25, autoResumeDelay = 1000, autoRampDuration = 0.6
}) {
  const mountRef = useRef(null);
  const webglRef = useRef(null);
  const resizeObserverRef = useRef(null);
  const rafRef = useRef(null);
  const intersectionObserverRef = useRef(null);
  const isVisibleRef = useRef(true);
  const resizeRafRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current) return;

    function makePaletteTexture(stops) {
      const arr = (Array.isArray(stops) && stops.length > 0)
        ? (stops.length === 1 ? [stops[0], stops[0]] : stops)
        : ['#ffffff', '#ffffff'];
      const data = new Uint8Array(arr.length * 4);
      for (let i = 0; i < arr.length; i++) {
        const c = new THREE.Color(arr[i]);
        data[i*4]=Math.round(c.r*255); data[i*4+1]=Math.round(c.g*255);
        data[i*4+2]=Math.round(c.b*255); data[i*4+3]=255;
      }
      const tex = new THREE.DataTexture(data, arr.length, 1, THREE.RGBAFormat);
      tex.magFilter = tex.minFilter = THREE.LinearFilter;
      tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
      tex.generateMipmaps = false; tex.needsUpdate = true;
      return tex;
    }
    const paletteTex = makePaletteTexture(colors);
    const bgVec4 = new THREE.Vector4(0,0,0,0);

    const face_vert = `attribute vec3 position;uniform vec2 px;uniform vec2 boundarySpace;varying vec2 uv;precision highp float;void main(){vec3 pos=position;vec2 scale=1.0-boundarySpace*2.0;pos.xy=pos.xy*scale;uv=vec2(0.5)+(pos.xy)*0.5;gl_Position=vec4(pos,1.0);}`;
    const line_vert = `attribute vec3 position;uniform vec2 px;precision highp float;varying vec2 uv;void main(){vec3 pos=position;uv=0.5+pos.xy*0.5;vec2 n=sign(pos.xy);pos.xy=abs(pos.xy)-px*1.0;pos.xy*=n;gl_Position=vec4(pos,1.0);}`;
    const mouse_vert = `precision highp float;attribute vec3 position;attribute vec2 uv;uniform vec2 center;uniform vec2 scale;uniform vec2 px;varying vec2 vUv;void main(){vec2 pos=position.xy*scale*2.0*px+center;vUv=uv;gl_Position=vec4(pos,0.0,1.0);}`;
    const advection_frag = `precision highp float;uniform sampler2D velocity;uniform float dt;uniform bool isBFECC;uniform vec2 fboSize;uniform vec2 px;varying vec2 uv;void main(){vec2 ratio=max(fboSize.x,fboSize.y)/fboSize;if(isBFECC==false){vec2 vel=texture2D(velocity,uv).xy;vec2 uv2=uv-vel*dt*ratio;vec2 newVel=texture2D(velocity,uv2).xy;gl_FragColor=vec4(newVel,0.0,0.0);}else{vec2 spot_new=uv;vec2 vel_old=texture2D(velocity,uv).xy;vec2 spot_old=spot_new-vel_old*dt*ratio;vec2 vel_new1=texture2D(velocity,spot_old).xy;vec2 spot_new2=spot_old+vel_new1*dt*ratio;vec2 error=spot_new2-spot_new;vec2 spot_new3=spot_new-error/2.0;vec2 vel_2=texture2D(velocity,spot_new3).xy;vec2 spot_old2=spot_new3-vel_2*dt*ratio;vec2 newVel2=texture2D(velocity,spot_old2).xy;gl_FragColor=vec4(newVel2,0.0,0.0);}}`;
    const color_frag = `precision highp float;uniform sampler2D velocity;uniform sampler2D palette;uniform vec4 bgColor;varying vec2 uv;void main(){vec2 vel=texture2D(velocity,uv).xy;float lenv=clamp(length(vel),0.0,1.0);vec3 c=texture2D(palette,vec2(lenv,0.5)).rgb;vec3 outRGB=mix(bgColor.rgb,c,lenv);float outA=mix(bgColor.a,1.0,lenv);gl_FragColor=vec4(outRGB,outA);}`;
    const divergence_frag = `precision highp float;uniform sampler2D velocity;uniform float dt;uniform vec2 px;varying vec2 uv;void main(){float x0=texture2D(velocity,uv-vec2(px.x,0.0)).x;float x1=texture2D(velocity,uv+vec2(px.x,0.0)).x;float y0=texture2D(velocity,uv-vec2(0.0,px.y)).y;float y1=texture2D(velocity,uv+vec2(0.0,px.y)).y;float divergence=(x1-x0+y1-y0)/2.0;gl_FragColor=vec4(divergence/dt);}`;
    const externalForce_frag = `precision highp float;uniform vec2 force;uniform vec2 center;uniform vec2 scale;uniform vec2 px;varying vec2 vUv;void main(){vec2 circle=(vUv-0.5)*2.0;float d=1.0-min(length(circle),1.0);d*=d;gl_FragColor=vec4(force*d,0.0,1.0);}`;
    const poisson_frag = `precision highp float;uniform sampler2D pressure;uniform sampler2D divergence;uniform vec2 px;varying vec2 uv;void main(){float p0=texture2D(pressure,uv+vec2(px.x*2.0,0.0)).r;float p1=texture2D(pressure,uv-vec2(px.x*2.0,0.0)).r;float p2=texture2D(pressure,uv+vec2(0.0,px.y*2.0)).r;float p3=texture2D(pressure,uv-vec2(0.0,px.y*2.0)).r;float div=texture2D(divergence,uv).r;float newP=(p0+p1+p2+p3)/4.0-div;gl_FragColor=vec4(newP);}`;
    const pressure_frag = `precision highp float;uniform sampler2D pressure;uniform sampler2D velocity;uniform vec2 px;uniform float dt;varying vec2 uv;void main(){float p0=texture2D(pressure,uv+vec2(px.x,0.0)).r;float p1=texture2D(pressure,uv-vec2(px.x,0.0)).r;float p2=texture2D(pressure,uv+vec2(0.0,px.y)).r;float p3=texture2D(pressure,uv-vec2(0.0,px.y)).r;vec2 v=texture2D(velocity,uv).xy;vec2 gradP=vec2(p0-p1,p2-p3)*0.5;v=v-gradP*dt;gl_FragColor=vec4(v,0.0,1.0);}`;
    const viscous_frag = `precision highp float;uniform sampler2D velocity;uniform sampler2D velocity_new;uniform float v;uniform vec2 px;uniform float dt;varying vec2 uv;void main(){vec2 old=texture2D(velocity,uv).xy;vec2 new0=texture2D(velocity_new,uv+vec2(px.x*2.0,0.0)).xy;vec2 new1=texture2D(velocity_new,uv-vec2(px.x*2.0,0.0)).xy;vec2 new2=texture2D(velocity_new,uv+vec2(0.0,px.y*2.0)).xy;vec2 new3=texture2D(velocity_new,uv-vec2(0.0,px.y*2.0)).xy;vec2 newv=4.0*old+v*dt*(new0+new1+new2+new3);newv/=4.0*(1.0+v*dt);gl_FragColor=vec4(newv,0.0,0.0);}`;

    class CommonClass {
      constructor() { this.width=0;this.height=0;this.pixelRatio=1;this.container=null;this.renderer=null;this.clock=null;this.time=0;this.delta=0; }
      init(container) {
        this.container=container;
        this.pixelRatio=Math.min(window.devicePixelRatio||1,2);
        this.resize();
        this.renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
        this.renderer.autoClear=false;
        this.renderer.setClearColor(new THREE.Color(0x000000),0);
        this.renderer.setPixelRatio(this.pixelRatio);
        this.renderer.setSize(this.width,this.height);
        this.renderer.domElement.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block;';
        this.clock=new THREE.Clock(); this.clock.start();
      }
      resize() {
        if(!this.container)return;
        const r=this.container.getBoundingClientRect();
        this.width=Math.max(1,Math.floor(r.width));
        this.height=Math.max(1,Math.floor(r.height));
        if(this.renderer)this.renderer.setSize(this.width,this.height,false);
      }
      update() { this.delta=this.clock.getDelta(); this.time+=this.delta; }
    }
    const Common=new CommonClass();

    class MouseClass {
      constructor() {
        this.mouseMoved=false; this.coords=new THREE.Vector2(); this.coords_old=new THREE.Vector2(); this.diff=new THREE.Vector2();
        this.timer=null; this.container=null; this.isHoverInside=false; this.hasUserControl=false;
        this.isAutoActive=false; this.autoIntensity=2.0; this.takeoverActive=false;
        this.takeoverStartTime=0; this.takeoverDuration=0.25;
        this.takeoverFrom=new THREE.Vector2(); this.takeoverTo=new THREE.Vector2();
        this.onInteract=null;
        this._onMouseMove=this.onDocumentMouseMove.bind(this);
        this._onTouchStart=this.onDocumentTouchStart.bind(this);
        this._onTouchMove=this.onDocumentTouchMove.bind(this);
        this._onTouchEnd=this.onTouchEnd.bind(this);
        this._onDocumentLeave=this.onDocumentLeave.bind(this);
      }
      init(container) {
        this.container=container;
        window.addEventListener('mousemove',this._onMouseMove);
        window.addEventListener('touchstart',this._onTouchStart,{passive:true});
        window.addEventListener('touchmove',this._onTouchMove,{passive:true});
        window.addEventListener('touchend',this._onTouchEnd);
        document.addEventListener('mouseleave',this._onDocumentLeave);
      }
      dispose() {
        window.removeEventListener('mousemove',this._onMouseMove);
        window.removeEventListener('touchstart',this._onTouchStart);
        window.removeEventListener('touchmove',this._onTouchMove);
        window.removeEventListener('touchend',this._onTouchEnd);
        document.removeEventListener('mouseleave',this._onDocumentLeave);
      }
      isPointInside(cx,cy) {
        if(!this.container)return false;
        const r=this.container.getBoundingClientRect();
        return cx>=r.left&&cx<=r.right&&cy>=r.top&&cy<=r.bottom;
      }
      updateHoverState(cx,cy) { this.isHoverInside=this.isPointInside(cx,cy); return this.isHoverInside; }
      setCoords(x,y) {
        if(!this.container)return;
        if(this.timer)clearTimeout(this.timer);
        const r=this.container.getBoundingClientRect();
        if(!r.width||!r.height)return;
        this.coords.set((x-r.left)/r.width*2-1,-((y-r.top)/r.height*2-1));
        this.mouseMoved=true;
        this.timer=setTimeout(()=>{this.mouseMoved=false;},100);
      }
      setNormalized(nx,ny) { this.coords.set(nx,ny); this.mouseMoved=true; }
      onDocumentMouseMove(e) {
        if(!this.updateHoverState(e.clientX,e.clientY))return;
        if(this.onInteract)this.onInteract();
        if(this.isAutoActive&&!this.hasUserControl&&!this.takeoverActive) {
          if(!this.container)return;
          const r=this.container.getBoundingClientRect();
          if(!r.width||!r.height)return;
          this.takeoverFrom.copy(this.coords);
          this.takeoverTo.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height*2-1));
          this.takeoverStartTime=performance.now();
          this.takeoverActive=true; this.hasUserControl=true; this.isAutoActive=false;
          return;
        }
        this.setCoords(e.clientX,e.clientY); this.hasUserControl=true;
      }
      onDocumentTouchStart(e) { if(e.touches.length!==1)return; const t=e.touches[0]; if(!this.updateHoverState(t.clientX,t.clientY))return; if(this.onInteract)this.onInteract(); this.setCoords(t.clientX,t.clientY); this.hasUserControl=true; }
      onDocumentTouchMove(e) { if(e.touches.length!==1)return; const t=e.touches[0]; if(!this.updateHoverState(t.clientX,t.clientY))return; if(this.onInteract)this.onInteract(); this.setCoords(t.clientX,t.clientY); }
      onTouchEnd() { this.isHoverInside=false; }
      onDocumentLeave() { this.isHoverInside=false; }
      update() {
        if(this.takeoverActive) {
          const t=(performance.now()-this.takeoverStartTime)/(this.takeoverDuration*1000);
          if(t>=1){this.takeoverActive=false;this.coords.copy(this.takeoverTo);this.coords_old.copy(this.coords);this.diff.set(0,0);}
          else{const k=t*t*(3-2*t);this.coords.copy(this.takeoverFrom).lerp(this.takeoverTo,k);}
        }
        this.diff.subVectors(this.coords,this.coords_old);
        this.coords_old.copy(this.coords);
        if(this.coords_old.x===0&&this.coords_old.y===0)this.diff.set(0,0);
        if(this.isAutoActive&&!this.takeoverActive)this.diff.multiplyScalar(this.autoIntensity);
      }
    }
    const Mouse=new MouseClass();

    class AutoDriver {
      constructor(mouse,manager,opts) {
        this.mouse=mouse; this.manager=manager; this.enabled=opts.enabled;
        this.speed=opts.speed; this.resumeDelay=opts.resumeDelay||3000;
        this.rampDurationMs=(opts.rampDuration||0)*1000; this.active=false;
        this.current=new THREE.Vector2(0,0); this.target=new THREE.Vector2();
        this.lastTime=performance.now(); this.activationTime=0; this.margin=0.2;
        this._tmpDir=new THREE.Vector2(); this.pickNewTarget();
      }
      pickNewTarget() { this.target.set((Math.random()*2-1)*(1-this.margin),(Math.random()*2-1)*(1-this.margin)); }
      forceStop() { this.active=false; this.mouse.isAutoActive=false; }
      update() {
        if(!this.enabled)return;
        const now=performance.now();
        const idle=now-this.manager.lastUserInteraction;
        if(idle<this.resumeDelay){if(this.active)this.forceStop();return;}
        if(this.mouse.isHoverInside){if(this.active)this.forceStop();return;}
        if(!this.active){this.active=true;this.current.copy(this.mouse.coords);this.lastTime=now;this.activationTime=now;}
        this.mouse.isAutoActive=true;
        let dtSec=(now-this.lastTime)/1000; this.lastTime=now;
        if(dtSec>0.2)dtSec=0.016;
        const dir=this._tmpDir.subVectors(this.target,this.current);
        const dist=dir.length();
        if(dist<0.01){this.pickNewTarget();return;}
        dir.normalize();
        let ramp=1;
        if(this.rampDurationMs>0){const t=Math.min(1,(now-this.activationTime)/this.rampDurationMs);ramp=t*t*(3-2*t);}
        const move=Math.min(this.speed*dtSec*ramp,dist);
        this.current.addScaledVector(dir,move);
        this.mouse.setNormalized(this.current.x,this.current.y);
      }
    }

    class ShaderPass {
      constructor(props) {
        this.props=props||{}; this.uniforms=this.props.material?.uniforms;
        this.scene=null; this.camera=null; this.material=null; this.geometry=null; this.plane=null;
      }
      init() {
        this.scene=new THREE.Scene(); this.camera=new THREE.Camera();
        if(this.uniforms){
          this.material=new THREE.RawShaderMaterial(this.props.material);
          this.geometry=new THREE.PlaneGeometry(2.0,2.0);
          this.plane=new THREE.Mesh(this.geometry,this.material);
          this.scene.add(this.plane);
        }
      }
      update() {
        Common.renderer.setRenderTarget(this.props.output||null);
        Common.renderer.render(this.scene,this.camera);
        Common.renderer.setRenderTarget(null);
      }
    }

    class Advection extends ShaderPass {
      constructor(simProps) {
        super({material:{vertexShader:face_vert,fragmentShader:advection_frag,uniforms:{boundarySpace:{value:simProps.cellScale},px:{value:simProps.cellScale},fboSize:{value:simProps.fboSize},velocity:{value:simProps.src.texture},dt:{value:simProps.dt},isBFECC:{value:true}}},output:simProps.dst});
        this.uniforms=this.props.material.uniforms; this.init();
      }
      init() {
        super.init();
        const bg=new THREE.BufferGeometry();
        bg.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,-1,1,0,-1,1,0,1,1,0,1,1,0,1,-1,0,1,-1,0,-1,-1,0]),3));
        this.line=new THREE.LineSegments(bg,new THREE.RawShaderMaterial({vertexShader:line_vert,fragmentShader:advection_frag,uniforms:this.uniforms}));
        this.scene.add(this.line);
      }
      update({dt,isBounce,BFECC}) { this.uniforms.dt.value=dt; this.line.visible=isBounce; this.uniforms.isBFECC.value=BFECC; super.update(); }
    }

    class ExternalForce extends ShaderPass {
      constructor(simProps) { super({output:simProps.dst}); this.initForce(simProps); }
      initForce(simProps) {
        super.init();
        const m=new THREE.RawShaderMaterial({vertexShader:mouse_vert,fragmentShader:externalForce_frag,blending:THREE.AdditiveBlending,depthWrite:false,uniforms:{px:{value:simProps.cellScale},force:{value:new THREE.Vector2(0,0)},center:{value:new THREE.Vector2(0,0)},scale:{value:new THREE.Vector2(simProps.cursor_size,simProps.cursor_size)}}});
        this.mouse=new THREE.Mesh(new THREE.PlaneGeometry(1,1),m);
        this.scene.add(this.mouse);
      }
      update(props) {
        const fx=(Mouse.diff.x/2)*props.mouse_force, fy=(Mouse.diff.y/2)*props.mouse_force;
        const csx=props.cursor_size*props.cellScale.x, csy=props.cursor_size*props.cellScale.y;
        const cx=Math.min(Math.max(Mouse.coords.x,-1+csx+props.cellScale.x*2),1-csx-props.cellScale.x*2);
        const cy=Math.min(Math.max(Mouse.coords.y,-1+cy+props.cellScale.y*2),1-cy-props.cellScale.y*2);
        const u=this.mouse.material.uniforms;
        u.force.value.set(fx,fy); u.center.value.set(cx,cy); u.scale.value.set(props.cursor_size,props.cursor_size);
        super.update();
      }
    }

    class Viscous extends ShaderPass {
      constructor(simProps) {
        super({material:{vertexShader:face_vert,fragmentShader:viscous_frag,uniforms:{boundarySpace:{value:simProps.boundarySpace},velocity:{value:simProps.src.texture},velocity_new:{value:simProps.dst_.texture},v:{value:simProps.viscous},px:{value:simProps.cellScale},dt:{value:simProps.dt}}},output:simProps.dst,output0:simProps.dst_,output1:simProps.dst});
        this.init();
      }
      update({viscous,iterations,dt}) {
        this.uniforms.v.value=viscous;
        let fi,fo;
        for(let i=0;i<iterations;i++){
          fi=i%2===0?this.props.output0:this.props.output1;
          fo=i%2===0?this.props.output1:this.props.output0;
          this.uniforms.velocity_new.value=fi.texture; this.props.output=fo; this.uniforms.dt.value=dt; super.update();
        }
        return fo;
      }
    }

    class Divergence extends ShaderPass {
      constructor(simProps) {
        super({material:{vertexShader:face_vert,fragmentShader:divergence_frag,uniforms:{boundarySpace:{value:simProps.boundarySpace},velocity:{value:simProps.src.texture},px:{value:simProps.cellScale},dt:{value:simProps.dt}}},output:simProps.dst});
        this.init();
      }
      update({vel}) { this.uniforms.velocity.value=vel.texture; super.update(); }
    }

    class Poisson extends ShaderPass {
      constructor(simProps) {
        super({material:{vertexShader:face_vert,fragmentShader:poisson_frag,uniforms:{boundarySpace:{value:simProps.boundarySpace},pressure:{value:simProps.dst_.texture},divergence:{value:simProps.src.texture},px:{value:simProps.cellScale}}},output:simProps.dst,output0:simProps.dst_,output1:simProps.dst});
        this.init();
      }
      update({iterations}) {
        let pi,po;
        for(let i=0;i<iterations;i++){
          pi=i%2===0?this.props.output0:this.props.output1;
          po=i%2===0?this.props.output1:this.props.output0;
          this.uniforms.pressure.value=pi.texture; this.props.output=po; super.update();
        }
        return po;
      }
    }

    class Pressure extends ShaderPass {
      constructor(simProps) {
        super({material:{vertexShader:face_vert,fragmentShader:pressure_frag,uniforms:{boundarySpace:{value:simProps.boundarySpace},pressure:{value:simProps.src_p.texture},velocity:{value:simProps.src_v.texture},px:{value:simProps.cellScale},dt:{value:simProps.dt}}},output:simProps.dst});
        this.init();
      }
      update({vel,pressure}) { this.uniforms.velocity.value=vel.texture; this.uniforms.pressure.value=pressure.texture; super.update(); }
    }

    class Simulation {
      constructor(opts) {
        this.options={iterations_poisson:32,iterations_viscous:32,mouse_force:20,resolution:0.5,cursor_size:100,viscous:30,isBounce:false,dt:0.014,isViscous:false,BFECC:true,...opts};
        this.fbos={vel_0:null,vel_1:null,vel_viscous0:null,vel_viscous1:null,div:null,pressure_0:null,pressure_1:null};
        this.fboSize=new THREE.Vector2(); this.cellScale=new THREE.Vector2(); this.boundarySpace=new THREE.Vector2();
        this.init();
      }
      init() { this.calcSize(); this.createAllFBO(); this.createShaderPass(); }
      getFloatType() { return /(iPad|iPhone|iPod)/i.test(navigator.userAgent)?THREE.HalfFloatType:THREE.FloatType; }
      createAllFBO() {
        const opts={type:this.getFloatType(),depthBuffer:false,stencilBuffer:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,wrapS:THREE.ClampToEdgeWrapping,wrapT:THREE.ClampToEdgeWrapping};
        for(let k in this.fbos)this.fbos[k]=new THREE.WebGLRenderTarget(this.fboSize.x,this.fboSize.y,opts);
      }
      createShaderPass() {
        this.advection=new Advection({cellScale:this.cellScale,fboSize:this.fboSize,dt:this.options.dt,src:this.fbos.vel_0,dst:this.fbos.vel_1});
        this.externalForce=new ExternalForce({cellScale:this.cellScale,cursor_size:this.options.cursor_size,dst:this.fbos.vel_1});
        this.viscous=new Viscous({cellScale:this.cellScale,boundarySpace:this.boundarySpace,viscous:this.options.viscous,src:this.fbos.vel_1,dst:this.fbos.vel_viscous1,dst_:this.fbos.vel_viscous0,dt:this.options.dt});
        this.divergence=new Divergence({cellScale:this.cellScale,boundarySpace:this.boundarySpace,src:this.fbos.vel_viscous0,dst:this.fbos.div,dt:this.options.dt});
        this.poisson=new Poisson({cellScale:this.cellScale,boundarySpace:this.boundarySpace,src:this.fbos.div,dst:this.fbos.pressure_1,dst_:this.fbos.pressure_0});
        this.pressure=new Pressure({cellScale:this.cellScale,boundarySpace:this.boundarySpace,src_p:this.fbos.pressure_0,src_v:this.fbos.vel_viscous0,dst:this.fbos.vel_0,dt:this.options.dt});
      }
      calcSize() {
        const w=Math.max(1,Math.round(this.options.resolution*Common.width));
        const h=Math.max(1,Math.round(this.options.resolution*Common.height));
        this.cellScale.set(1/w,1/h); this.fboSize.set(w,h);
      }
      resize() { this.calcSize(); for(let k in this.fbos)this.fbos[k].setSize(this.fboSize.x,this.fboSize.y); }
      update() {
        this.boundarySpace[this.options.isBounce?'set':'copy'](this.options.isBounce?new THREE.Vector2(0,0):this.cellScale);
        this.advection.update({dt:this.options.dt,isBounce:this.options.isBounce,BFECC:this.options.BFECC});
        this.externalForce.update({cursor_size:this.options.cursor_size,mouse_force:this.options.mouse_force,cellScale:this.cellScale});
        let vel=this.fbos.vel_1;
        if(this.options.isViscous)vel=this.viscous.update({viscous:this.options.viscous,iterations:this.options.iterations_viscous,dt:this.options.dt});
        this.divergence.update({vel});
        const pressure=this.poisson.update({iterations:this.options.iterations_poisson});
        this.pressure.update({vel,pressure});
      }
    }

    class Output {
      constructor() { this.init(); }
      init() {
        this.simulation=new Simulation();
        this.scene=new THREE.Scene(); this.camera=new THREE.Camera();
        this.output=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.RawShaderMaterial({vertexShader:face_vert,fragmentShader:color_frag,transparent:true,depthWrite:false,uniforms:{velocity:{value:this.simulation.fbos.vel_0.texture},boundarySpace:{value:new THREE.Vector2()},palette:{value:paletteTex},bgColor:{value:bgVec4}}}));
        this.scene.add(this.output);
      }
      resize() { this.simulation.resize(); }
      update() { this.simulation.update(); Common.renderer.setRenderTarget(null); Common.renderer.render(this.scene,this.camera); }
    }

    class WebGLManager {
      constructor(props) {
        this.props=props;
        Common.init(props.$wrapper);
        Mouse.init(props.$wrapper);
        Mouse.autoIntensity=props.autoIntensity;
        Mouse.takeoverDuration=props.takeoverDuration;
        this.lastUserInteraction=performance.now();
        Mouse.onInteract=()=>{this.lastUserInteraction=performance.now();if(this.autoDriver)this.autoDriver.forceStop();};
        this.autoDriver=new AutoDriver(Mouse,this,{enabled:props.autoDemo,speed:props.autoSpeed,resumeDelay:props.autoResumeDelay,rampDuration:props.autoRampDuration});
        props.$wrapper.prepend(Common.renderer.domElement);
        this.output=new Output();
        this.running=false;
        this._loop=this.loop.bind(this);
        window.addEventListener('resize',()=>{ Common.resize(); this.output.resize(); });
        document.addEventListener('visibilitychange',()=>{ if(document.hidden)this.pause(); else if(isVisibleRef.current)this.start(); });
      }
      loop() { if(!this.running)return; if(this.autoDriver)this.autoDriver.update(); Mouse.update(); Common.update(); this.output.update(); rafRef.current=requestAnimationFrame(this._loop); }
      start() { if(this.running)return; this.running=true; this._loop(); }
      pause() { this.running=false; if(rafRef.current){cancelAnimationFrame(rafRef.current);rafRef.current=null;} }
      dispose() {
        try{this.pause();Mouse.dispose();if(Common.renderer){const c=Common.renderer.domElement;if(c&&c.parentNode)c.parentNode.removeChild(c);Common.renderer.dispose();Common.renderer.forceContextLoss();}}catch(e){}
      }
    }

    const container = mountRef.current;
    container.style.position = container.style.position||'relative';
    container.style.overflow = container.style.overflow||'hidden';

    const webgl = new WebGLManager({
      $wrapper: container,
      autoDemo, autoSpeed, autoIntensity, takeoverDuration, autoResumeDelay, autoRampDuration
    });

    const sim = webgl.output.simulation;
    Object.assign(sim.options, { mouse_force:mouseForce, cursor_size:cursorSize, isViscous, viscous, iterations_viscous:iterationsViscous, iterations_poisson:iterationsPoisson, dt, BFECC, resolution, isBounce });
    webglRef.current = webgl;
    webgl.start();

    const io = new IntersectionObserver(entries=>{
      const vis = entries[0].isIntersecting && entries[0].intersectionRatio>0;
      isVisibleRef.current=vis;
      if(!webglRef.current)return;
      if(vis&&!document.hidden)webglRef.current.start(); else webglRef.current.pause();
    },{threshold:[0,0.01,0.1]});
    io.observe(container);
    intersectionObserverRef.current=io;

    const ro=new ResizeObserver(()=>{
      if(!webglRef.current)return;
      if(resizeRafRef.current)cancelAnimationFrame(resizeRafRef.current);
      resizeRafRef.current=requestAnimationFrame(()=>{ if(webglRef.current){Common.resize();webglRef.current.output.resize();} });
    });
    ro.observe(container);
    resizeObserverRef.current=ro;

    return () => {
      if(rafRef.current)cancelAnimationFrame(rafRef.current);
      try{resizeObserverRef.current?.disconnect();}catch(e){}
      try{intersectionObserverRef.current?.disconnect();}catch(e){}
      webglRef.current?.dispose();
      webglRef.current=null;
    };
  }, []);

  return <div ref={mountRef} className={`liquid-ether-container ${className||''}`} style={style} />;
}

// ==========================================
// 4. MAIN EXPORT COMPONENT
// ==========================================
export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState("All");
  const [hoveredProject, setHoveredProject] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, -120]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  const carouselRef = useRef(null);
  const [carouselIndex, setCarouselIndex] = useState(0);

  const roles = ["Motion Designer", "Graphic Artist", "Creative Director"];
  const [roleIdx, setRoleIdx] = useState(0);
  const [typedRole, setTypedRole] = useState("");
  const [roleIsDeleting, setRoleIsDeleting] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const pos = window.scrollY + 200;
      const sections = ["home","about","skills","projects","experience","testimonials","contact"];
      for (const s of sections) {
        const el = document.getElementById(s);
        if (el && pos >= el.offsetTop && pos < el.offsetTop + el.offsetHeight) { setActiveSection(s); break; }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    let timer;
    const cur = roles[roleIdx];
    if (roleIsDeleting) timer = setTimeout(() => setTypedRole(p => p.slice(0,-1)), 50);
    else timer = setTimeout(() => setTypedRole(cur.slice(0, typedRole.length+1)), 95);
    if (!roleIsDeleting && typedRole === cur) timer = setTimeout(() => setRoleIsDeleting(true), 2200);
    else if (roleIsDeleting && typedRole === "") { setRoleIsDeleting(false); setRoleIdx(p => (p+1)%roles.length); }
    return () => clearTimeout(timer);
  }, [typedRole, roleIsDeleting, roleIdx]);

  const handleCarouselScroll = () => {
    if (!carouselRef.current) return;
    const { scrollLeft, clientWidth, scrollWidth } = carouselRef.current;
    const idx = Math.min(Math.round((scrollLeft/(scrollWidth-clientWidth))*(TESTIMONIALS_DATA.length-1)), TESTIMONIALS_DATA.length-1);
    if (!isNaN(idx)) setCarouselIndex(idx);
  };
  const triggerCarouselScroll = dir => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollTo({ left: carouselRef.current.scrollLeft + (dir==="next"?1:-1)*carouselRef.current.clientWidth, behavior:"smooth" });
  };
  const triggerCarouselIndex = idx => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollTo({ left: idx*carouselRef.current.clientWidth, behavior:"smooth" });
    setCarouselIndex(idx);
  };
  const handleContactSubmit = e => {
    e.preventDefault();
    if (formState.name && formState.email && formState.message) {
      setFormSubmitted(true);
      setTimeout(() => { setFormSubmitted(false); setFormState({name:"",email:"",message:""}); }, 3500);
    }
  };

  return (
    <div style={{ fontFamily:"'Outfit', sans-serif" }} className="bg-[#080810] text-[#f1f5f9] min-h-screen relative overflow-x-hidden selection:bg-violet-500 selection:text-white">
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes marquee{0%{transform:translateX(0%)}100%{transform:translateX(-50%)}}
        .animate-marquee-track{display:flex;width:max-content;animation:marquee 25s linear infinite}
        .animate-marquee-track-reverse{display:flex;width:max-content;animation:marquee 25s linear infinite reverse}
        .dot-grid-background{background-image:radial-gradient(circle,rgba(255,255,255,.08) 1px,transparent 1px);background-size:30px 30px}
        .glass-card{background:rgba(255,255,255,.03);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.08)}
        .text-stroke-outlined{color:transparent;-webkit-text-stroke:1px rgba(255,255,255,.15)}
        .hide-scrollbar::-webkit-scrollbar{display:none}.hide-scrollbar{-ms-overflow-style:none;scrollbar-width:none}
        *, *::before, *::after, html, body, button, input, textarea, select { font-family: 'Outfit', sans-serif !important; }
      ` }} />

      {/* -- LIQUID ETHER BACKGROUND -- */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 w-full h-full" aria-hidden="true">
        <LiquidEther
          colors={['#5227FF','#a855f7','#06b6d4','#FF9FFC']}
          mouseForce={25}
          cursorSize={120}
          resolution={0.5}
          autoDemo={true}
          autoSpeed={0.4}
          autoIntensity={2.5}
          autoResumeDelay={2000}
          autoRampDuration={0.8}
          takeoverDuration={0.3}
        />
      </div>

      {/* -- NAVBAR -- */}
      <motion.nav initial={{y:-80}} animate={{y:0}} transition={{duration:0.6}}
        className="fixed top-0 left-0 right-0 z-50 bg-[#080810]/60 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#home" className="flex items-center space-x-1.5 cursor-pointer group">
            <span className="text-xl font-black tracking-tight text-white group-hover:text-violet-400 transition-colors">
              AMAR<span className="text-cyan-400">.</span>ND
            </span>
          </a>
          <div className="hidden md:flex items-center space-x-8">
            {["home","about","skills","projects","experience","contact"].map(link => (
              <a key={link} href={`#${link}`}
                className="relative py-1.5 text-xs tracking-widest text-slate-300 font-semibold uppercase hover:text-white transition-colors">
                {link}
                {activeSection===link && (
                  <motion.div layoutId="underline"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-violet-500 to-cyan-400"
                    transition={{type:"spring",stiffness:350,damping:30}} />
                )}
              </a>
            ))}
          </div>
          <div className="md:hidden">
            <button onClick={()=>setMobileMenuOpen(p=>!p)} className="text-slate-300 hover:text-white p-1.5" aria-label="Toggle menu">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/>}
              </svg>
            </button>
          </div>
        </div>
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div initial={{opacity:0,height:0}} animate={{opacity:1,height:"auto"}} exit={{opacity:0,height:0}} transition={{duration:0.3}}
              className="md:hidden bg-[#080810]/95 border-b border-white/10 overflow-hidden">
              <div className="px-6 py-4 flex flex-col space-y-4">
                {["home","about","skills","projects","experience","contact"].map(link => (
                  <a key={link} href={`#${link}`} onClick={()=>setMobileMenuOpen(false)}
                    className="text-sm font-semibold tracking-wider text-slate-300 uppercase py-1 hover:text-cyan-400 transition-colors">{link}</a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* -- HERO -- */}
      <section id="home" className="min-h-screen relative flex flex-col items-center justify-center pt-20 dot-grid-background z-10">
        <motion.div style={{y:heroY,opacity:heroOpacity}} className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
          <motion.div initial={{scale:0.9,opacity:0}} animate={{scale:1,opacity:1}} transition={{delay:0.3,type:"spring",stiffness:200}}
            className="flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-xs tracking-wider font-semibold text-slate-300 uppercase">👋 Available for work &amp; freelancing</span>
          </motion.div>

          <h1 className="text-5xl md:text-8xl font-black tracking-tight mb-4 flex flex-wrap justify-center gap-x-4 select-none">
            {"Amar Nadagouda".split(" ").map((word,idx) => (
              <motion.span key={idx} initial={{opacity:0,y:55}} animate={{opacity:1,y:0}}
                transition={{duration:0.7,delay:0.5+idx*0.15,ease:"easeOut"}} className="inline-block">{word}</motion.span>
            ))}
          </h1>

          <div className="h-10 md:h-14 mb-8 flex items-center justify-center">
            <span className="text-xl md:text-3xl text-slate-400 font-light">
              I am a{" "}
              <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent font-bold">{typedRole}</span>
              <span className="inline-block w-[3px] h-6 md:h-8 bg-cyan-400 ml-1.5 animate-pulse" />
            </span>
          </div>

          <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.9,duration:0.8}}
            className="text-slate-300 max-w-xl text-sm md:text-base mb-12 font-light leading-relaxed">
            Bridging technical complexity with beautiful high-end animation design. I create responsive, interactive Web experiences that engage users.
          </motion.p>

          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:1.1,duration:0.6}}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md">
            <a href="#projects" className="w-full sm:w-auto">
              <motion.button whileHover={{scale:1.05}} whileTap={{scale:0.97}}
                className="w-full sm:w-auto bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white px-8 py-3.5 rounded-xl font-semibold text-sm tracking-wider shadow-[0_0_20px_rgba(124,58,237,0.3)] transition-all">
                View Selected Work
              </motion.button>
            </a>
            <a href="#contact" className="w-full sm:w-auto">
              <motion.button whileHover={{scale:1.05}} whileTap={{scale:0.97}}
                className="w-full sm:w-auto border border-white/20 hover:border-violet-500/50 hover:bg-white/5 text-white px-8 py-3.5 rounded-xl font-semibold text-sm tracking-wider transition-all">
                Get In Touch
              </motion.button>
            </a>
          </motion.div>
        </motion.div>

        <motion.div animate={{y:[0,8,0]}} transition={{duration:1.8,repeat:Infinity,ease:"easeInOut"}}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center pointer-events-none select-none opacity-60">
          <span className="text-[10px] tracking-[0.25em] text-slate-400 font-semibold uppercase mb-2">Scroll</span>
          <svg className="w-5 h-5 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 13l-7 7-7-7"/>
          </svg>
        </motion.div>
      </section>

      {/* -- ABOUT -- */}
      <section id="about" className="min-h-screen px-6 py-28 max-w-6xl mx-auto flex items-center z-10 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center w-full">
          <motion.div initial={{opacity:0,x:-60}} whileInView={{opacity:1,x:0}} viewport={{once:true,amount:0.3}} transition={{duration:0.7}}
            className="flex justify-center relative">
            <div className="relative w-[280px] h-[280px] md:w-[340px] md:h-[340px] flex items-center justify-center rounded-full bg-slate-900 border border-white/5 overflow-visible">
              <div className="absolute inset-[-6px] rounded-full border border-violet-500/20 blur-[6px] animate-pulse"/>
              <motion.div animate={{rotate:360}} transition={{duration:10,repeat:Infinity,ease:"linear"}}
                className="absolute inset-[-4px] rounded-full bg-gradient-to-r from-violet-600 via-cyan-400 to-indigo-600 p-[1.5px]">
                <div className="w-full h-full bg-[#080810] rounded-full"/>
              </motion.div>
              <motion.div animate={{rotate:-360}} transition={{duration:14,repeat:Infinity,ease:"linear"}}
                className="absolute inset-[-12px] rounded-full border-[1px] border-dashed border-cyan-400/40"/>
              <div className="relative z-10 w-[95%] h-[95%] rounded-full bg-slate-950 overflow-hidden flex flex-col items-center justify-center shadow-2xl">
                <div className="text-6xl md:text-7xl mb-4 select-none animate-bounce" style={{animationDuration:'4s'}}>🎨</div>
                <h4 className="text-lg font-black tracking-widest text-slate-100 uppercase">AMAR ND</h4>
                <p className="text-[10px] tracking-[0.2em] text-cyan-400 font-bold uppercase mt-1">Creative Designer</p>
              </div>
              <motion.div whileHover={{scale:1.08}} animate={{y:[0,-10,0]}} transition={{duration:4,repeat:Infinity,ease:"easeInOut"}}
                className="absolute top-2 -right-4 z-20 glass-card px-4 py-2 rounded-2xl flex items-center space-x-2.5 shadow-lg">
                <span className="text-xl">🏆</span>
                <div className="flex flex-col text-left">
                  <span className="text-xs font-black text-white leading-tight">5+ Yrs</span>
                  <span className="text-[9px] text-slate-400 uppercase leading-none font-semibold">Practice</span>
                </div>
              </motion.div>
              <motion.div whileHover={{scale:1.08}} animate={{y:[0,8,0]}} transition={{duration:5,repeat:Infinity,ease:"easeInOut",delay:1}}
                className="absolute bottom-6 -left-6 z-20 glass-card px-4 py-2.5 rounded-2xl flex items-center space-x-2.5 shadow-lg">
                <span className="text-xl">🎬</span>
                <div className="flex flex-col text-left">
                  <span className="text-xs font-black text-white leading-tight">120+</span>
                  <span className="text-[9px] text-slate-400 uppercase leading-none font-semibold">Works Shipped</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div initial={{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.3}} transition={{duration:0.7}}
            className="flex flex-col text-left">
            <span className="text-cyan-400 text-sm font-semibold uppercase tracking-[0.25em] mb-4">/ ABOUT ME</span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-6 leading-tight">
              Crafting premium aesthetics at the intersection of{" "}
              <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">motion and design</span>
            </h2>
            <p className="text-slate-300 text-sm md:text-base font-light leading-relaxed mb-8">
              I am a multi-disciplinary creative director and motion designer, building visually engaging brand identities, poster designs, and dynamic video showcases. I pair aesthetic precision with organic motion graphics to build memorable brand experiences.
            </p>
            <p className="text-slate-300 text-sm md:text-base font-light leading-relaxed mb-10">
              Through pixel precision and optimized designs, I help high-impact consumer brands, movie studios, and retail businesses develop premium visuals that capture engagement and hold attention.
            </p>
            <div className="grid grid-cols-3 gap-6 pt-4 border-t border-white/10">
              {[{val:"5",label:"Years Practice",color:"text-violet-400"},{val:"120",label:"Completed",color:"text-cyan-400"},{val:"38",label:"Happy Partners",color:"text-indigo-400"}].map(item=>(
                <div key={item.label} className="flex flex-col">
                  <span className={`text-3xl md:text-4xl font-extrabold ${item.color}`}><Counter target={item.val}/>+</span>
                  <span className="text-[10px] tracking-widest text-slate-400 font-semibold uppercase mt-1">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* -- SKILLS -- */}
      <section id="skills" className="py-24 bg-white/2 relative overflow-hidden z-10 border-y border-white/5">
        <div className="max-w-6xl mx-auto px-6 mb-12 text-left">
          <span className="text-cyan-400 text-sm font-semibold uppercase tracking-[0.25em] mb-4 block">/ CORE SKILLS</span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight">Interactive Stack</h2>
        </div>
        <div className="w-full overflow-hidden flex flex-col space-y-4 mb-20 pointer-events-none" aria-hidden="true">
          {[false,true].map((rev,ri)=>(
            <div key={ri} className="flex overflow-hidden">
              <div className={`${rev?"animate-marquee-track-reverse":"animate-marquee-track"} whitespace-nowrap flex space-x-12 py-1.5 border-y border-white/5 bg-[#080810]`}>
                {TECH_STACK.concat(TECH_STACK).map((t,idx)=>(
                  <span key={idx} className="inline-flex items-center space-x-2.5 text-base md:text-xl font-bold tracking-widest text-slate-400 uppercase">
                    <span>{t.icon}</span><span>{t.name}</span>
                    <span className={`${rev?"text-cyan-500/50":"text-violet-500/50"} ml-6`}>{"\u2022"}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="max-w-6xl mx-auto px-6">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{once:true,amount:0.15}}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILLS_DATA.map((skill,index)=>(
              <motion.div key={index} variants={fadeUp} whileHover={{y:-6}} transition={{type:"spring",stiffness:300}}
                className="glass-card rounded-2xl p-6 flex flex-col text-left relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"/>
                <div className="flex items-center justify-between mb-4 relative z-10">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-xl select-none">{skill.emoji}</div>
                  <span className="text-xs font-bold text-cyan-400 bg-cyan-950/40 border border-cyan-800/40 rounded-full px-2.5 py-0.5 uppercase tracking-wider">{skill.pct}%</span>
                </div>
                <h3 className="text-lg font-black tracking-tight text-white mb-2 relative z-10">{skill.name}</h3>
                <p className="text-xs text-slate-400 leading-relaxed font-light mb-6 relative z-10 flex-grow">{skill.desc}</p>
                <div className="w-full h-[3px] bg-white/10 rounded-full overflow-hidden relative z-10">
                  <motion.div initial={{width:"0%"}} whileInView={{width:`${skill.pct}%`}} viewport={{once:true}}
                    transition={{duration:1.5,ease:"easeOut",delay:index*0.05}}
                    className="h-full bg-gradient-to-r from-violet-500 to-cyan-400 rounded-full"/>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* -- PROJECTS -- */}
      <section id="projects" className="min-h-screen px-6 py-28 max-w-6xl mx-auto z-10 relative">
        <div className="absolute top-12 left-6 text-9xl font-black text-stroke-outlined select-none opacity-5 pointer-events-none z-0" aria-hidden="true">03</div>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 relative z-10">
          <div className="text-left mb-6 md:mb-0">
            <span className="text-cyan-400 text-sm font-semibold uppercase tracking-[0.25em] mb-4 block">/ SELECTED WORK</span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight">Case Showcases</h2>
          </div>
          <div className="flex flex-wrap gap-2.5 bg-white/5 border border-white/10 p-1.5 rounded-xl">
            {["All","Video","Poster","Mockup","Print"].map(cat=>(
              <button key={cat} onClick={()=>setProjectFilter(cat)}
                className={`relative px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors z-10 ${projectFilter===cat?"text-white":"text-slate-400 hover:text-white"}`}>
                {cat}
                {projectFilter===cat && <motion.div layoutId="activeFilter" className="absolute inset-0 bg-violet-600 rounded-lg -z-10 shadow-lg" transition={{type:"spring",stiffness:350,damping:25}}/>}
              </button>
            ))}
          </div>
        </div>
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          <AnimatePresence mode="popLayout">
            {PROJECTS_DATA.filter(p=>projectFilter==="All"||p.category===projectFilter).map(project=>(
              <motion.div key={project.id} layout initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:0.95}} transition={{duration:0.4}}
                whileHover={{y:-8,boxShadow:"0 22px 48px rgba(124,58,237,0.22)"}}
                onMouseEnter={()=>setHoveredProject(project.id)} onMouseLeave={()=>setHoveredProject(null)}
                onClick={()=>setSelectedProject(project)}
                className="glass-card rounded-2xl overflow-hidden border-t-2 border-t-violet-500 relative flex flex-col text-left group cursor-pointer">
                <div className="h-48 relative overflow-hidden bg-slate-950 flex items-center justify-center">
                  {project.video ? (
                    <video
                      src={project.video}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                      loop
                      muted
                      autoPlay
                      playsInline
                    />
                  ) : (
                    <img
                      src={project.image}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                      alt={project.title}
                      loading="lazy"
                    />
                  )}
                  <span className="absolute top-4 right-4 bg-slate-950/75 backdrop-blur-md border border-white/10 text-[9px] font-bold text-white px-2.5 py-1 rounded-full uppercase tracking-widest z-10">{project.category}</span>
                </div>
                <div className="p-6 flex flex-grow relative flex-col">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag,ti)=>(
                      <span key={ti} className="bg-white/5 border border-white/10 text-[9px] font-semibold text-slate-300 px-2 py-0.5 rounded-md uppercase tracking-wider">{tag}</span>
                    ))}
                  </div>
                  <h3 className="text-lg font-black text-white mb-2 leading-tight group-hover:text-cyan-400 transition-colors">{project.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-light mb-8 flex-grow">{project.desc}</p>
                  <div className="h-6 overflow-hidden relative">
                    <AnimatePresence>
                      {hoveredProject===project.id
                        ? <motion.div key="h" initial={{y:20}} animate={{y:0}} exit={{y:20}} transition={{duration:0.2}} className="flex items-center space-x-1.5 text-xs font-bold text-cyan-400 uppercase tracking-widest"><span>View Work</span><span className="text-sm">{"\u2192"}</span></motion.div>
                        : <motion.div key="d" initial={{y:0}} animate={{y:0}} exit={{y:-20}} className="flex items-center space-x-1.5 text-xs font-bold text-slate-400 uppercase tracking-widest"><span>Explore Details</span><span className="text-sm">{"\u2192"}</span></motion.div>
                      }
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* -- EXPERIENCE -- */}
      <section id="experience" className="px-6 py-28 max-w-4xl mx-auto z-10 relative">
        <div className="text-center mb-20">
          <span className="text-cyan-400 text-sm font-semibold uppercase tracking-[0.25em] mb-4 block">/ CAREER</span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight">Professional Timeline</h2>
        </div>
        <div className="relative">
          <div className="absolute left-[20px] md:left-1/2 top-2 bottom-2 w-[1px] bg-white/10 -translate-x-1/2 overflow-hidden pointer-events-none" aria-hidden="true">
            <motion.div initial={{height:"0%"}} whileInView={{height:"100%"}} viewport={{once:true,amount:0.1}} transition={{duration:2.2,ease:"easeInOut"}}
              className="w-full bg-gradient-to-b from-violet-500 via-cyan-400 to-indigo-500"/>
          </div>
          <div className="space-y-12">
            {EXPERIENCES_DATA.map((exp,idx)=>{
              const isEven=idx%2===0;
              return (
                <div key={idx} className="relative flex flex-col md:flex-row md:items-start">
                  <div className="absolute left-[20px] md:left-1/2 top-4 -translate-x-1/2 z-20 w-4 h-4 rounded-full bg-[#080810] border-2 border-violet-500 flex items-center justify-center" aria-hidden="true">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping absolute"/>
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"/>
                  </div>
                  <div className={`hidden md:block md:w-1/2 text-right pr-12 ${isEven?"opacity-100":"opacity-0 pointer-events-none select-none"}`}>
                    <span className="inline-block text-xs font-bold text-cyan-400 bg-cyan-950/40 border border-cyan-800/40 px-3 py-1 rounded-full uppercase tracking-wider mb-2">{exp.year}</span>
                    <h3 className="text-2xl font-black text-white">{exp.company}</h3>
                    <h4 className="text-sm font-semibold text-slate-300 italic">{exp.role}</h4>
                  </div>
                  <div className="pl-12 md:pl-12 md:w-1/2 text-left">
                    <div className="md:hidden flex flex-col items-start mb-2">
                      <span className="text-[10px] font-bold text-cyan-400 bg-cyan-950/40 border border-cyan-800/40 px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-1.5">{exp.year}</span>
                      <h3 className="text-xl font-black text-white">{exp.company}</h3>
                      <h4 className="text-xs font-semibold text-slate-300 italic">{exp.role}</h4>
                    </div>
                    {!isEven && (
                      <div className="hidden md:block mb-3">
                        <span className="inline-block text-xs font-bold text-cyan-400 bg-cyan-950/40 border border-cyan-800/40 px-3 py-1 rounded-full uppercase tracking-wider mb-2">{exp.year}</span>
                        <h3 className="text-2xl font-black text-white">{exp.company}</h3>
                        <h4 className="text-sm font-semibold text-slate-300 italic">{exp.role}</h4>
                      </div>
                    )}
                    <motion.div initial={{opacity:0,x:isEven?50:-50}} whileInView={{opacity:1,x:0}} viewport={{once:true,amount:0.3}} transition={{duration:0.65,ease:"easeOut"}}
                      className="glass-card rounded-2xl p-6 hover:border-violet-500/40 transition-colors shadow-md">
                      <p className="text-xs text-slate-300 font-light leading-relaxed mb-4">{exp.desc}</p>
                      <ul className="space-y-2.5">
                        {exp.bullets.map((b,bi)=>(
                          <li key={bi} className="flex items-start text-[11px] text-slate-400 leading-relaxed font-light">
                            <span className="text-violet-400 mr-2 text-[13px] select-none">{"\u2022"}</span><span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* -- TESTIMONIALS -- */}
      <section id="testimonials" className="bg-white/2 border-y border-white/5 py-28 relative z-10 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="text-left mb-6 md:mb-0">
            <span className="text-cyan-400 text-sm font-semibold uppercase tracking-[0.25em] mb-4 block">/ APPRECIATION</span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight">Client Endorsements</h2>
          </div>
          <div className="flex items-center space-x-3.5">
            {["prev","next"].map(dir=>(
              <motion.button key={dir} whileHover={{scale:1.05}} whileTap={{scale:0.95}} onClick={()=>triggerCarouselScroll(dir)}
                className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 hover:border-violet-500/50 flex items-center justify-center text-slate-300 hover:text-white transition-colors cursor-pointer">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={dir==="prev"?"M15 19l-7-7 7-7":"M9 5l7 7-7 7"}/>
                </svg>
              </motion.button>
            ))}
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-6">
          <div ref={carouselRef} onScroll={handleCarouselScroll} className="flex overflow-x-auto snap-x snap-mandatory gap-6 scroll-smooth hide-scrollbar pb-6">
            {TESTIMONIALS_DATA.map((item,idx)=>(
              <div key={idx} className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.33%-16px)] shrink-0 snap-center">
                <div className="glass-card rounded-2xl p-8 flex flex-col h-full text-left justify-between hover:border-cyan-400/30 transition-colors shadow-md relative min-h-[300px]">
                  <span className="text-4xl text-slate-600 font-serif absolute top-4 right-6 select-none opacity-20 pointer-events-none z-0" aria-hidden="true">"</span>
                  <p className="text-xs text-slate-300 font-light leading-relaxed mb-8 flex-grow">{item.quote}</p>
                  <div className="flex items-center space-x-3.5 pt-6 border-t border-white/5">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 flex items-center justify-center font-bold text-white text-xs select-none">{item.initials}</div>
                    <div className="flex flex-col text-left">
                      <span className="text-xs font-black text-white leading-tight">{item.name}</span>
                      <span className="text-[10px] text-slate-400 uppercase font-semibold leading-none mt-1">{item.role}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center space-x-2 mt-8">
            {TESTIMONIALS_DATA.map((_,idx)=>(
              <button key={idx} onClick={()=>triggerCarouselIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${carouselIndex===idx?"w-6 bg-cyan-400":"w-2 bg-white/20"}`}/>
            ))}
          </div>
        </div>
      </section>

      {/* -- CONTACT -- */}
      <section id="contact" className="min-h-screen px-6 py-28 max-w-6xl mx-auto flex items-center z-10 relative">
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-7xl md:text-9xl font-black text-stroke-outlined select-none opacity-5 pointer-events-none tracking-widest z-0" aria-hidden="true">COLLABORATE</div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start w-full relative z-10">
          <div className="flex flex-col text-left">
            <span className="text-cyan-400 text-sm font-semibold uppercase tracking-[0.25em] mb-4">/ GET IN TOUCH</span>
            <h2 className="text-4xl md:text-7xl font-black tracking-tight text-white mb-6 leading-none">
              Let's Build <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">Something</span> Unique.
            </h2>
            <p className="text-slate-300 text-sm md:text-base font-light leading-relaxed mb-8 max-w-md">
              Have a visionary brand in mind or seeking to create high-impact motion campaigns and visual art for your projects? Drop a note, and let's configure a creative design schedule.
            </p>
            <a href="mailto:hello@amarnadagouda.com" className="text-lg md:text-2xl font-black tracking-wide text-white hover:text-cyan-400 border-b border-dashed border-white/20 hover:border-cyan-400/50 pb-1.5 inline-block self-start transition-all">
              hello@amarnadagouda.com
            </a>
            <div className="flex items-center space-x-6 mt-12">
              {[
                {name:"GitHub",link:"#",path:"M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"},
                {name:"LinkedIn",link:"#",path:"M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"},
                {name:"Twitter",link:"#",path:"M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"}
              ].map(s=>(
                <motion.a key={s.name} href={s.link} whileHover={{y:-4}}
                  className="flex items-center space-x-1.5 text-xs text-slate-400 hover:text-violet-400 transition-colors uppercase font-bold tracking-widest" aria-label={s.name}>
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d={s.path}/></svg>
                  <span>{s.name}</span>
                </motion.a>
              ))}
            </div>
          </div>

          <motion.div initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.75,delay:0.1}}
            className="glass-card rounded-2xl p-8 w-full border border-white/10 hover:border-violet-500/20 transition-colors shadow-2xl relative">
            <AnimatePresence mode="wait">
              {formSubmitted ? (
                <motion.div key="success" initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:0.95}}
                  className="py-16 text-center flex flex-col items-center justify-center">
                  <motion.div initial={{scale:0}} animate={{scale:1}} transition={{type:"spring",stiffness:200,delay:0.15}}
                    className="w-16 h-16 rounded-full bg-emerald-950/40 border border-emerald-500/50 text-emerald-400 flex items-center justify-center text-3xl mb-6 select-none">{"\u2713"}</motion.div>
                  <h3 className="text-2xl font-black text-white mb-2 leading-none">Message Dispatched!</h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-light">Thank you, your details have been received. We will contact you soon.</p>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={handleContactSubmit} className="space-y-6">
                  {[{id:"form-name",label:"Full Name",type:"text",key:"name",ph:"e.g. John Doe"},{id:"form-email",label:"Email Address",type:"email",key:"email",ph:"e.g. johndoe@company.com"}].map(f=>(
                    <div key={f.id} className="flex flex-col text-left">
                      <label htmlFor={f.id} className="text-[10px] tracking-widest text-slate-400 font-bold uppercase mb-2">{f.label}</label>
                      <input id={f.id} type={f.type} required value={formState[f.key]}
                        onChange={e=>setFormState(p=>({...p,[f.key]:e.target.value}))} placeholder={f.ph}
                        className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-violet-500 outline-none transition-colors w-full"/>
                    </div>
                  ))}
                  <div className="flex flex-col text-left">
                    <label htmlFor="form-message" className="text-[10px] tracking-widest text-slate-400 font-bold uppercase mb-2">Message Core</label>
                    <textarea id="form-message" rows={5} required value={formState.message}
                      onChange={e=>setFormState(p=>({...p,message:e.target.value}))} placeholder="Write your project details here..."
                      className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-violet-500 outline-none transition-colors w-full resize-none"/>
                  </div>
                  <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.98}} type="submit"
                    className="w-full bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white font-bold tracking-wider py-4 rounded-xl text-xs uppercase shadow-[0_0_25px_rgba(124,58,237,0.3)] transition-all cursor-pointer">
                    Submit Form Details
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* -- FOOTER -- */}
      <footer className="w-full relative overflow-hidden bg-[#080810] border-t border-white/10 z-10">
        <div className="w-full py-8 border-b border-white/10 overflow-hidden select-none pointer-events-none" aria-hidden="true">
          <div className="animate-marquee-track flex whitespace-nowrap space-x-12">
            {[...Array(6)].map((_,idx)=>(
              <span key={idx} className="text-3xl md:text-5xl font-black text-stroke-outlined uppercase tracking-widest inline-block mr-6">
                AVAILABLE FOR FREELANCE WORK <span className="text-violet-500">{"\u2022"}</span> CREATIVE IMPLEMENTATIONS <span className="text-cyan-400">{"\u2022"}</span>
              </span>
            ))}
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between text-slate-500 text-xs gap-4">
          <div className="flex items-center space-x-2 font-semibold">
            <span className="text-slate-300">{"\u00A9"} {new Date().getFullYear()} Amar Nadagouda.</span>
            <span>All rights reserved.</span>
          </div>
          <div className="flex items-center space-x-1">
            <span>Made with React, Tailwind CSS &amp; Three.js</span>
            <span className="text-red-500 animate-pulse">❤️</span>
          </div>
        </div>
      </footer>

      {/* -- LIGHTBOX MODAL -- */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[100] bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 md:p-6"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0c0c16] border border-white/10 rounded-2xl w-full max-w-4xl overflow-hidden shadow-2xl flex flex-col relative"
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-50 bg-slate-950/60 hover:bg-slate-950 text-white rounded-full p-2.5 border border-white/10 hover:border-violet-500/50 transition-all cursor-pointer"
                aria-label="Close modal"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Media Container */}
                <div className="bg-slate-950 flex items-center justify-center relative min-h-[300px] md:min-h-[450px]">
                  {selectedProject.video ? (
                    <video
                      src={selectedProject.video}
                      className="w-full h-full object-contain max-h-[450px]"
                      controls
                      autoPlay
                      loop
                    />
                  ) : (
                    <img
                      src={selectedProject.image}
                      className="w-full h-full object-contain max-h-[450px]"
                      alt={selectedProject.title}
                    />
                  )}
                </div>

                {/* Meta Container */}
                <div className="p-8 flex flex-col justify-between text-left border-t md:border-t-0 md:border-l border-white/10">
                  <div>
                    <span className="text-[10px] font-bold text-cyan-400 bg-cyan-950/40 border border-cyan-800/40 rounded-full px-3 py-1 uppercase tracking-widest inline-block mb-4">
                      {selectedProject.category}
                    </span>
                    <h3 className="text-xl md:text-2xl font-black text-white mb-4 leading-tight">
                      {selectedProject.title}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed font-light mb-6">
                      {selectedProject.desc}
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="text-[10px] tracking-widest text-slate-400 font-bold uppercase mb-2">Technologies / Tools</h4>
                    <div className="flex flex-wrap gap-2 mb-8">
                      {selectedProject.tags.map((tag, ti) => (
                        <span key={ti} className="bg-white/5 border border-white/10 text-[9px] font-semibold text-slate-300 px-2 py-0.5 rounded-md uppercase tracking-wider">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => setSelectedProject(null)}
                      className="bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider shadow-lg transition-all w-full md:w-auto cursor-pointer"
                    >
                      Close Details
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
