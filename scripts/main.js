
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const PH="8059014201",LK="si_leads";
const hd=$("header");addEventListener("scroll",()=>{hd.classList.toggle("sm",scrollY>60);$("#up").classList.toggle("on",scrollY>500)});
const pg=$(".prog"),hb=$(".hero .bgs"),hw=$$(".hero .w>*"),fa=$(".hero .fl2.a"),fb=$(".hero .fl2.b");
const sc=()=>{const y=scrollY,m=document.documentElement.scrollHeight-innerHeight;pg.style.width=(y/m*100)+"%";
 if(hb&&y<900){hb.style.transform=`translateY(${y*.35}px) scale(${1+y/2500})`;hw.forEach((e,i)=>{e.style.transform=`translateY(${y*(.12+i*.05)}px)`;e.style.opacity=Math.max(0,1-y/650)});fa.style.transform=`translateY(${y*.5}px)`;fb.style.transform=`translate(${y*.3}px,${-y*.2}px)`}};
addEventListener("scroll",sc,{passive:true});sc();
$("#up").onclick=()=>scrollTo({top:0,behavior:"smooth"});
const mb=$(".mb"),mp=$(".mp"),mo=$(".mo");const mt=()=>{const o=!mp.classList.contains("on");mp.classList.toggle("on",o);mo.classList.toggle("on",o);mb.classList.toggle("x",o);mb.innerHTML=o?'<i class="fa-solid fa-xmark"></i><span>Close</span>':'<i class="fa-solid fa-bars"></i><span>Menu</span>'};mb.onclick=mt;mo.onclick=mt;
const P=window.PRODUCTS||[],CAT={car:"Car Transport",bike:"Bike & Scooter",home:"Household"};
const pc=p=>`<div class="card pc rv"><a href="service.html?id=${p.id}" class="im"><span class="tag">${CAT[p.cat]}</span><img src="images/${p.imgs[0]}.jpg" alt="${p.name}" loading="lazy"></a><div class="bd"><h3>${p.name}</h3><p>${p.short}</p><div class="pb"><a class="btn sm bl" href="service.html?id=${p.id}"><i class="fa-solid fa-eye"></i> View Details</a><a class="btn sm" href="service.html?id=${p.id}#book"><i class="fa-solid fa-calendar-check"></i> Book Now</a></div></div></div>`;
$$("[data-products]").forEach(el=>{const c=el.dataset.products;let l=P.filter(p=>c=="all"||p.cat==c);if(el.dataset.limit)l=l.slice(0,+el.dataset.limit);el.classList.add("grid","c3");el.innerHTML=l.map(pc).join("")});
$$("[data-pf]").forEach(b=>b.onclick=()=>{$$("[data-pf]").forEach(x=>x.classList.remove("on"));b.classList.add("on");const el=$("#pg");const c=b.dataset.pf;el.innerHTML=P.filter(p=>c=="all"||p.cat==c).map(pc).join("");$$(".rv",el).forEach(e=>e.classList.add("in"))});
const pd=$("#pd");if(pd){const p=P.find(x=>x.id==new URLSearchParams(location.search).get("id"))||P[0];document.title=p.name+" | SI Car Bike Movers";$("#bt").textContent=p.name;
const wa="https://wa.me/91"+PH+"?text="+encodeURIComponent("Hello, I want details for: "+p.name);
pd.innerHTML=`<div class="pdg w"><div class="rv l"><div class="pic"><img id="mi" src="images/${p.imgs[0]}.jpg" alt="${p.name}"></div><div class="th">${p.imgs.map(i=>`<img src="images/${i}.jpg" alt="" onclick="document.getElementById('mi').src=this.src">`).join("")}</div></div>
<div class="rv r"><span class="pill">${CAT[p.cat]}</span><h2 style="font-size:28px;margin-bottom:10px">${p.name}</h2><p>${p.desc}</p><div class="pr"><i class="fa-solid fa-tag o"></i> Price: <b>On request &ndash; get a free quote</b></div>
<ul class="list">${p.features.map(f=>`<li><i class="fa-solid fa-circle-check"></i>${f}</li>`).join("")}</ul><a class="btn" href="#book"><i class="fa-solid fa-calendar-check"></i> Book Now</a> <a class="btn gr" target="_blank" href="${wa}"><i class="fa-brands fa-whatsapp"></i> Enquire on WhatsApp</a></div></div>
<section class="sec alt"><div class="w"><div class="hd2 rv"><small>Included</small><h2>What You Get</h2></div><div class="grid c4">${p.incl.map(t=>`<div class="step rv"><div class="ic"><i class="fa-solid fa-check-double"></i></div><p>${t}</p></div>`).join("")}</div></div></section>
<section class="sec" id="book"><div class="w" style="max-width:720px"><div class="fc rv"><h2>Book or Enquire: ${p.name}</h2><div class="sub">Fill the details and we will confirm your booking on call</div><form data-lead><input type="hidden" name="service" value="${p.name}">
<div class="f"><label>I want to</label><select name="type"><option>Book Service</option><option>Enquiry Only</option></select></div>
<div class="row"><div class="f"><label>Full Name *</label><input name="name" required></div><div class="f"><label>Mobile *</label><input name="mobile" type="tel" required maxlength="12"></div></div>
<div class="f"><label>Vehicle / Item Details</label><input name="vehicle" placeholder="e.g. Honda City 2019 / Royal Enfield 350"></div>
<div class="row"><div class="f"><label>Pickup Location *</label><input name="pickup" required></div><div class="f"><label>Drop Location *</label><input name="drop" required></div></div>
<div class="f"><label>Preferred Date</label><input name="date" type="date"></div><div class="f"><label>Message</label><textarea name="message" rows="3"></textarea></div>
<button class="btn" type="submit"><i class="fa-solid fa-paper-plane"></i> Submit Request</button></form></div></div></section>
<section class="sec alt"><div class="w"><div class="hd2 rv"><small>More Services</small><h2>You May Also Need</h2></div><div class="grid c3">${P.filter(x=>x.id!=p.id).slice(0,3).map(pc).join("")}</div></div></section>`}
const io=new IntersectionObserver(a=>a.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.12});
$$(".rv").forEach((e,i)=>{e.style.transitionDelay=(i%4)*90+"ms";io.observe(e)});
const sl=$$(".bgs div");if(sl.length){let i=0;const t=()=>{sl.forEach(s=>s.classList.remove("on"));void sl[i].offsetWidth;sl[i].classList.add("on");i=(i+1)%sl.length};t();setInterval(t,5000)}
$$("[data-f]").forEach(b=>b.onclick=()=>{$$("[data-f]").forEach(x=>x.classList.remove("on"));b.classList.add("on");$$(".ph.big a").forEach(a=>a.classList.toggle("hid",b.dataset.f!="all"&&a.dataset.c!=b.dataset.f))});
const lb=$(".lb");if(lb)$$("[data-lb]").forEach(a=>a.onclick=e=>{e.preventDefault();$("img",lb).src=a.getAttribute("href");lb.classList.add("on")}),lb.onclick=()=>lb.classList.remove("on");
$$("form[data-lead]").forEach(f=>f.onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f));
 if(!/^[6-9]\d{9}$/.test((d.mobile||"").replace(/\D/g,""))){alert("Please enter a valid 10-digit mobile number");return}
 d.mobile=d.mobile.replace(/\D/g,"");d.id=Date.now();d.status="New";d.time=new Date().toISOString();
 let L=[];try{L=JSON.parse(localStorage.getItem(LK)||"[]")}catch(x){}L.unshift(d);try{localStorage.setItem(LK,JSON.stringify(L))}catch(x){}
 const m=encodeURIComponent(["New "+(d.type||"Enquiry")+" - SI Car Bike Movers","Name: "+d.name,"Mobile: "+d.mobile,"Service: "+d.service,d.vehicle?"Vehicle: "+d.vehicle:"","From: "+d.pickup,"To: "+d.drop,"Date: "+(d.date||"-"),d.message?"Note: "+d.message:""].filter(Boolean).join("\n"));
 const u="https://wa.me/91"+PH+"?text="+m;$("#mdwa").href=u;$(".md").classList.add("on");f.reset();window.open(u,"_blank")});
$$(".md").forEach(m=>m.onclick=e=>{if(e.target==m||e.target.dataset.x)m.classList.remove("on")});
