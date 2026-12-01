const works = [
  {title:"海線拾光・地方誌計畫",author:"林予安",year:"2026",category:"地方創生",symbol:"潮",keywords:"地方誌 海線 社區採集",description:"沿著海岸線拜訪七個聚落，收集漁村的日常與記憶，編輯成一本可以帶著走的地方誌。團隊和返鄉青年合作，把採集內容轉化為社區散步地圖。"},
  {title:"山城的聲音郵局",author:"陳品蓁",year:"2026",category:"體驗設計",symbol:"聲",keywords:"聲音 展覽 山城",description:"一座讓人寄出聲音明信片的期間限定郵局。邀請居民錄下生活裡的聲音，再把錄音做成可聆聽、可交換的地方記憶。"},
  {title:"一碗湯的風土餐桌",author:"黃柏鈞",year:"2025",category:"品牌設計",symbol:"味",keywords:"食農 餐桌 品牌",description:"以市場裡的當季作物為起點，與小農和在地廚師共同設計風土餐會，讓一碗湯說出食材從土地到餐桌的旅程。"},
  {title:"漂流木再生工作室",author:"吳思妤",year:"2025",category:"永續實踐",symbol:"木",keywords:"漂流木 永續 工藝",description:"把海邊清理行動收集的漂流木，與傳統木工技法結合，開發日常器物與共創工作坊，讓資源循環成為地方的新日常。"},
  {title:"老街慢慢走地圖",author:"張語珊",year:"2024",category:"地方創生",symbol:"巷",keywords:"老街 地圖 步行",description:"和老街店家一起整理那些不會出現在觀光指南上的故事，繪製一張邀請人放慢腳步的散步地圖，沿途藏著居民的私房推薦。"},
  {title:"月光戲院・記憶採集",author:"周奕辰",year:"2024",category:"策展企劃",symbol:"月",keywords:"戲院 口述歷史 策展",description:"透過老照片與口述訪談，重建小鎮戲院的集體記憶。展覽以一張張座位票根為線索，邀觀眾補上自己的看電影故事。"},
  {title:"埤塘生態觀察誌",author:"李家禾",year:"2023",category:"出版企劃",symbol:"水",keywords:"生態 埤塘 自然觀察",description:"將一學期的埤塘生態觀察，編成圖文共創的自然筆記。居民與學生共同記錄候鳥、植物與水路的變化，帶回學校作為環境教育教材。"},
  {title:"阿嬤的染布教室",author:"王曉晴",year:"2023",category:"體驗設計",symbol:"染",keywords:"藍染 工藝 共學",description:"邀請在地染布師傅帶領跨世代共學，整理染色工序與口傳故事，設計一套新手也能參與的藍染體驗盒。"},
  {title:"港邊散策品牌識別",author:"許承恩",year:"2022",category:"品牌設計",symbol:"港",keywords:"港口 視覺設計 品牌",description:"以漁港的繩結、潮線和日常色彩建立視覺系統，為港邊小店與市集設計共用識別，讓居民生活成為品牌最真實的樣子。"},
  {title:"島嶼菜市場聲音地圖",author:"郭沛蓉",year:"2022",category:"策展企劃",symbol:"集",keywords:"市場 聲音 地圖",description:"蒐集市場攤販的招呼聲與交易聲景，製作可線上聆聽的聲音地圖，為市場設計一條用耳朵探索的路線。"},
  {title:"漁村共好生活提案",author:"蔡宗翰",year:"2021",category:"地方創生",symbol:"漁",keywords:"漁村 青年 共好",description:"以青年返鄉者的訪談為起點，整理漁村閒置空間與地方技能，提出結合共享廚房和漁獲加工的共好提案。"},
  {title:"土地的顏色・植物染",author:"鄭宜庭",year:"2020",category:"永續實踐",symbol:"葉",keywords:"植物染 土地 永續",description:"從校園周邊採集可染植物，記錄各季節的色彩與染液變化，製成自然染色卡與種植指南，分享給社區學校。"}
];

const grid = document.querySelector("#work-grid");
const searchInput = document.querySelector("#search");
const yearFilter = document.querySelector("#year-filter");
const categoryFilter = document.querySelector("#category-filter");
const count = document.querySelector("#result-count");
const emptyState = document.querySelector("#empty-state");
const dialog = document.querySelector("#work-dialog");
const years = [...new Set(works.map(work => work.year))].sort((a,b) => b-a);
const categories = [...new Set(works.map(work => work.category))].sort();
years.forEach(year => yearFilter.add(new Option(`${year} 年`, year)));
categories.forEach(category => categoryFilter.add(new Option(category, category)));

function renderWorks() {
  const term = searchInput.value.trim().toLocaleLowerCase("zh-Hant");
  const shown = works.filter(work => {
    const matchesText = !term || [work.title, work.author, work.year, work.category, work.keywords, work.description].join(" ").toLocaleLowerCase("zh-Hant").includes(term);
    return matchesText && (yearFilter.value === "all" || work.year === yearFilter.value) && (categoryFilter.value === "all" || work.category === categoryFilter.value);
  });
  count.textContent = `找到 ${shown.length} 件作品`;
  emptyState.hidden = shown.length > 0;
  grid.replaceChildren(...shown.map(work => {
    const card = document.createElement("button");
    card.className = "work-card";
    card.type = "button";
    card.setAttribute("aria-label", `查看 ${work.title}，${work.author}，${work.year} 年`);
    card.innerHTML = `<div class="work-art"><span>${work.year} / ${work.category}</span><strong class="work-symbol" aria-hidden="true">${work.symbol}</strong></div><div class="work-info"><div class="work-title-row"><h3>${work.title}</h3><span class="work-arrow">↗</span></div><p>${work.author}　·　${work.year} 畢業</p></div>`;
    card.addEventListener("click", () => openWork(work));
    return card;
  }));
}

function openWork(work) {
  document.querySelector("#dialog-art").innerHTML = `<span aria-hidden="true">${work.symbol}</span>`;
  document.querySelector("#dialog-meta").textContent = `${work.year} 屆　/　${work.category}`;
  document.querySelector("#dialog-title").textContent = work.title;
  document.querySelector("#dialog-description").textContent = work.description;
  document.querySelector("#dialog-author").textContent = `創作者｜${work.author}`;
  dialog.showModal();
}

document.querySelector("#search-form").addEventListener("submit", event => { event.preventDefault(); renderWorks(); });
searchInput.addEventListener("input", renderWorks);
yearFilter.addEventListener("change", renderWorks);
categoryFilter.addEventListener("change", renderWorks);
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#main-nav");
menuToggle.addEventListener("click", () => { const open = nav.classList.toggle("open"); menuToggle.setAttribute("aria-expanded", String(open)); });
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => { nav.classList.remove("open"); menuToggle.setAttribute("aria-expanded", "false"); }));
renderWorks();
