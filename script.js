const news = [
  {
    category:"ভালুকা",
    title:"বিএনপির ৪৮তম প্রতিষ্ঠাবার্ষিকী উপলক্ষে প্রস্তুতি সভা",
    body:"শুক্রবার (২৮ আগস্ট) বিকেলে ভালুকায় বাংলাদেশ জাতীয়তাবাদী দল বিএনপির ৪৮তম প্রতিষ্ঠাবার্ষিকী উপলক্ষে প্রস্তুতি সভা অনুষ্ঠিত হয়েছে। সভায় স্বেচ্ছাসেবক দল কেন্দ্রীয় নির্বাহী কমিটির সদস্য ও ভালুকা উপজেলা বিএনপির সদস্য মোস্তাফিজুর রহমান মামুন এবং উপজেলা বিএনপি, অঙ্গ ও সহযোগী সংগঠনের নেতৃবৃন্দ উপস্থিত ছিলেন।",
    date:"২৮ আগস্ট ২০২৬"
  },
  {
    category:"খেলাধুলা",
    title:"কোকো স্মৃতি ফুটবল টুর্নামেন্টে মামারিশপুরের জয়",
    body:"আরাফাত রহমান কোকো স্মৃতি ফুটবল টুর্নামেন্টের দ্বিতীয় রাউন্ডের খেলায় সতেঙ্গাকে ২-০ গোলে হারিয়েছে মামারিশপুর।",
    date:"আজ"
  },
  {
    category:"স্থানীয়",
    title:"মাদকবিরোধী ও ১নং ওয়ার্ড ছাত্রদলের মতবিনিময় সভা",
    body:"মাদকবিরোধী কার্যক্রম ও স্থানীয় পর্যায়ের বিভিন্ন বিষয় নিয়ে ১নং ওয়ার্ড ছাত্রদলের মতবিনিময় সভা অনুষ্ঠিত হয়েছে।",
    date:"আজ"
  },
  {
    category:"খেলাধুলা",
    title:"আগামীকাল গাদুমিয়া বনাম ভান্ডাবরের খেলা",
    body:"আরাফাত রহমান কোকো স্মৃতি ফুটবল টুর্নামেন্টের পরবর্তী খেলায় গাদুমিয়া বনাম ভান্ডাবর মুখোমুখি হবে। ম্যাচটি মল্লিকবাড়ির শহীদ নাজিম উদ্দিন উচ্চ বিদ্যালয় মাঠে অনুষ্ঠিত হবে।",
    date:"আগামীকাল"
  },
  {
    category:"ময়মনসিংহ",
    title:"ময়মনসিংহের স্থানীয় সংবাদ এখন Valuka TV-তে",
    body:"ময়মনসিংহ ও ভালুকার গুরুত্বপূর্ণ স্থানীয় সংবাদ নিয়মিত প্রকাশের জন্য Valuka TV-এর এই প্ল্যাটফর্ম।",
    date:"সর্বশেষ"
  },
  {
    category:"জাতীয়",
    title:"জাতীয় সংবাদ ও গুরুত্বপূর্ণ আপডেট",
    body:"দেশের গুরুত্বপূর্ণ জাতীয় সংবাদ ও আপডেট পাঠকদের কাছে সহজভাবে তুলে ধরার জন্য Valuka TV-এর সংবাদ বিভাগ।",
    date:"সর্বশেষ"
  }
];

const grid = document.getElementById("newsGrid");
const modal = document.getElementById("newsModal");

function renderNews(items=news){
  grid.innerHTML = items.map((n,i)=>`
    <article class="news-card" onclick="openNews(${news.indexOf(n)})">
      <div class="news-thumb">VALUKA TV</div>
      <div class="news-card-content">
        <span class="category">${n.category}</span>
        <h3>${n.title}</h3>
        <p>${n.date} · বিস্তারিত পড়তে ক্লিক করুন</p>
      </div>
    </article>
  `).join("");
}

function openNews(i){
  const n=news[i];
  document.getElementById("modalCategory").textContent=n.category;
  document.getElementById("modalTitle").textContent=n.title;
  document.getElementById("modalDate").textContent=n.date;
  document.getElementById("modalBody").textContent=n.body;
  modal.classList.add("show");
  modal.setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";
}
function closeNews(){
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden","true");
  document.body.style.overflow="";
}
modal.addEventListener("click",e=>{if(e.target===modal)closeNews()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeNews()});

function filterCategory(cat){
  const filtered=news.filter(n=>n.category===cat);
  renderNews(filtered.length?filtered:news);
  document.getElementById("latest").scrollIntoView({behavior:"smooth"});
  return false;
}

document.getElementById("menuBtn").addEventListener("click",()=>{
  document.getElementById("mainNav").classList.toggle("open");
});

const d=new Date();
document.getElementById("today").textContent=d.toLocaleDateString("bn-BD",{weekday:"long",year:"numeric",month:"long",day:"numeric"});
document.getElementById("year").textContent=d.getFullYear();

renderNews();
