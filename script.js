const news=[
{c:"ভালুকা",t:"বিএনপির ৪৮তম প্রতিষ্ঠাবার্ষিকী উপলক্ষে প্রস্তুতি সভা",d:"২৮ আগস্ট ২০২৬",b:"শুক্রবার (২৮ আগস্ট) বিকেলে ভালুকায় বিএনপির ৪৮তম প্রতিষ্ঠাবার্ষিকী উপলক্ষে প্রস্তুতি সভা অনুষ্ঠিত হয়েছে। সভায় স্বেচ্ছাসেবক দল কেন্দ্রীয় নির্বাহী কমিটির সদস্য ও ভালুকা উপজেলা বিএনপির সদস্য মোস্তাফিজুর রহমান মামুন এবং উপজেলা বিএনপি, অঙ্গ ও সহযোগী সংগঠনের নেতৃবৃন্দ উপস্থিত ছিলেন।"},
{c:"খেলাধুলা",t:"কোকো স্মৃতি ফুটবল টুর্নামেন্টে মামারিশপুরের জয়",d:"আজ",b:"আরাফাত রহমান কোকো স্মৃতি ফুটবল টুর্নামেন্টের দ্বিতীয় রাউন্ডের খেলায় সতেঙ্গাকে ২-০ গোলে হারিয়েছে মামারিশপুর।"},
{c:"স্থানীয়",t:"মাদকবিরোধী ও ১নং ওয়ার্ড ছাত্রদলের মতবিনিময় সভা",d:"আজ",b:"মাদকবিরোধী কার্যক্রম ও স্থানীয় বিষয় নিয়ে মতবিনিময় সভা অনুষ্ঠিত হয়েছে।"},
{c:"খেলাধুলা",t:"আগামীকাল গাদুমিয়া বনাম ভান্ডাবরের খেলা",d:"আগামীকাল",b:"পরবর্তী খেলায় গাদুমিয়া বনাম ভান্ডাবর মুখোমুখি হবে। ম্যাচটি মল্লিকবাড়ির শহীদ নাজিম উদ্দিন উচ্চ বিদ্যালয় মাঠে অনুষ্ঠিত হবে।"},
{c:"ময়মনসিংহ",t:"ময়মনসিংহের স্থানীয় সংবাদ এখন Valuka TV-তে",d:"সর্বশেষ",b:"ময়মনসিংহ ও ভালুকার গুরুত্বপূর্ণ স্থানীয় সংবাদ নিয়মিত প্রকাশের জন্য Valuka TV-এর এই প্ল্যাটফর্ম।"},
{c:"জাতীয়",t:"জাতীয় সংবাদ ও গুরুত্বপূর্ণ আপডেট",d:"সর্বশেষ",b:"দেশের গুরুত্বপূর্ণ জাতীয় সংবাদ ও আপডেট পাঠকদের কাছে সহজভাবে তুলে ধরার জন্য Valuka TV-এর সংবাদ বিভাগ।"}];
const cards=document.getElementById("cards"),side=document.getElementById("side");
function render(list=news){cards.innerHTML=list.map(n=>`<article class="card" onclick="openArticle(${news.indexOf(n)})"><div class="thumb">VALUKA TV</div><div class="pad"><span class="tag">${n.c}</span><h3>${n.t}</h3><p>${n.d}</p></div></article>`).join("")}
side.innerHTML=news.slice(0,5).map((n,i)=>`<div class="side" onclick="openArticle(${i})"><span class="tag">${n.c}</span><h3>${n.t}</h3><small>${n.d}</small></div>`).join("");
function openArticle(i){let n=news[i];mc.textContent=n.c;mt.textContent=n.t;md.textContent=n.d;mb.textContent=n.b;modal.classList.add("show")}
function closeArticle(){modal.classList.remove("show")}
function filter(c){let x=news.filter(n=>n.c===c);render(x.length?x:news);document.getElementById("latest").scrollIntoView()}
function searchNews(){let q=document.getElementById("q").value.toLowerCase().trim();render(q?news.filter(n=>(n.t+n.b+n.c).toLowerCase().includes(q)):news);document.getElementById("latest").scrollIntoView()}
document.querySelectorAll("[data-cat]").forEach(x=>x.onclick=e=>{e.preventDefault();filter(x.dataset.cat)});
document.getElementById("searchBtn").onclick=searchNews;document.getElementById("q").addEventListener("keydown",e=>{if(e.key==="Enter")searchNews()});document.getElementById("hamb").onclick=()=>document.getElementById("nav").classList.toggle("open");document.getElementById("date").textContent=new Date().toLocaleDateString("bn-BD",{weekday:"long",year:"numeric",month:"long",day:"numeric"});document.getElementById("year").textContent=new Date().getFullYear();function copyLink(){navigator.clipboard?.writeText(location.href).then(()=>alert("লিংক কপি হয়েছে।"))}render();