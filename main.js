{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const wa=t=>"https://wa.me/5599984011454?text="+encodeURIComponent(t),nova=a=>{a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>{a.href=wa("Olá! Vi o site da Prime Fit e quero saber como começar a treinar.");nova(a)});
$("[data-year]").textContent=new Date().getFullYear();
// títulos: cada palavra entra correndo da esquerda
$$("h2").forEach(el=>{const w=el.textContent.trim().split(/\s+/);el.dataset.w="";el.replaceChildren(...w.flatMap((x,i)=>{const o=document.createElement("span"),n=document.createElement("span");o.className="w";o.style.setProperty("--i",i);n.textContent=x;o.append(n);return i?[" ",o]:[o]}))});
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("open",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("open"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));
// horário de Balsas
const H=[[9,12],[5.5,22],[5.5,22],[5.5,22],[5.5,22],[5.5,22],[8,18]],hh=h=>(h|0)+"h"+(h%1?"30":"");
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Fortaleza",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),h=+p.hour+p.minute/60,o=H[d],on=h>=o[0]&&h<o[1],s=on?`até as ${hh(o[1])} de hoje`:h<o[0]?`abre hoje às ${hh(o[0])}`:`abre amanhã às ${hh(H[(d+1)%7][0])}`,e=on?"Aberta agora":"Fechada agora";
document.body.classList.toggle("on",on);$("[data-est]").textContent=e;$("[data-status]").textContent=s;$("[data-status2]").textContent=e+", "+s;
$$(".cols li").forEach(l=>{const t=+l.dataset.d==d;l.classList.toggle("hoje",t);l.querySelector(".agora")?.remove();if(t&&on){const a=document.createElement("i");a.className="agora"+(o[1]-h<3.5?" cima":"");a.style.top=(h-5)/17*100+"%";l.querySelector(".tr").append(a)}})};
hora();setInterval(hora,6e4);
// escolha a raia
const rs=$$(".raias button"),vai=b=>{rs.forEach(x=>x.setAttribute("aria-pressed",x==b));const m=b.dataset.m,c=$("[data-conta]");c.textContent=m;c.classList.remove("muda");void c.offsetWidth;c.classList.add("muda");$("[data-soma]").href=wa(`Olá! Vi o site da Prime Fit e tenho interesse em ${m}. Como funciona?`)};
rs.forEach(b=>b.onclick=()=>vai(b));vai(rs[0]);nova($("[data-soma]"));
// tocar na logo repete a corrida
const lg=$(".topo__l");lg.onclick=()=>lg.getAnimations({subtree:true}).forEach(a=>{a.cancel();a.play()});
// a logo do menu e o WhatsApp aparecem quando a logo grande sai da tela
new IntersectionObserver(([e])=>{nav.classList.toggle("s",!e.isIntersecting);$(".wa").classList.toggle("off",e.isIntersecting)},{rootMargin:"-70px 0px 0px"}).observe(lg);
// cada bloco entra uma vez
const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches,conta=b=>{const n=+b.dataset.n,t0=performance.now(),q=t=>{const k=Math.min(1,Math.max(0,(t-t0)/900));b.textContent=(n*(1-(1-k)**3)).toFixed(1).replace(".",",");if(k<1)requestAnimationFrame(q)};requestAnimationFrame(q)};
const olho=new IntersectionObserver(es=>es.forEach(({isIntersecting:v,target:e})=>{if(!v)return;olho.unobserve(e);e.classList.add("v");if(!calmo)e.querySelectorAll("[data-n]").forEach(conta)}),{threshold:.15,rootMargin:"0px 0px -6% 0px"});
$$("[data-v],[data-w]").forEach(e=>olho.observe(e));}
