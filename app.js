const lessons = [
  {id:"huruf",title:"Mengenal Huruf Hijaiyah",category:"Dasar",icon:"ا ب ت",tone:"",time:"8 menit",desc:"Kenali huruf-huruf Arab dan bunyinya sebagai fondasi membaca bahasa Arab.",items:[["ا","Alif","a"],["ب","Ba","b"],["ت","Ta","t"],["ث","Tsa","ts"],["ج","Jim","j"],["ح","Ha","ḥ"],["خ","Kha","kh"],["د","Dal","d"]],note:"Bahasa Arab dibaca dari kanan ke kiri. Bentuk beberapa huruf dapat berubah sesuai letaknya dalam kata."},
  {id:"salam",title:"Salam dan Sapaan",category:"Kosakata",icon:"مَرْحَبًا",tone:"orange",time:"6 menit",desc:"Pelajari ungkapan sederhana untuk menyapa dan membalas sapaan.",items:[["السَّلَامُ عَلَيْكُمْ","As-salāmu ‘alaikum","Semoga keselamatan tercurah kepadamu"],["وَعَلَيْكُمُ السَّلَامُ","Wa‘alaikumussalām","Dan semoga keselamatan juga tercurah kepadamu"],["مَرْحَبًا","Marḥaban","Halo"],["صَبَاحُ الْخَيْرِ","Ṣabāḥul khair","Selamat pagi"],["مَسَاءُ الْخَيْرِ","Masā’ul khair","Selamat sore/malam"],["شُكْرًا","Syukran","Terima kasih"]],note:"Gunakan السَّلَامُ عَلَيْكُمْ sebagai salam yang santun. Jawabannya adalah وَعَلَيْكُمُ السَّلَامُ."},
  {id:"angka",title:"Angka 1–10",category:"Dasar",icon:"١ ٢ ٣",tone:"green",time:"7 menit",desc:"Belajar angka Arab dan cara mengucapkannya dari satu sampai sepuluh.",items:[["١","Wāḥid","Satu"],["٢","Itsnān","Dua"],["٣","Ṡalāṡah","Tiga"],["٤","Arba‘ah","Empat"],["٥","Khamsah","Lima"],["٦","Sittah","Enam"],["٧","Sab‘ah","Tujuh"],["٨","Ṡamāniyah","Delapan"],["٩","Tis‘ah","Sembilan"],["١٠","‘Asyarah","Sepuluh"]],note:"Angka Arab yang digunakan di banyak negara Arab ditulis ٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩."},
  {id:"keluarga",title:"Keluarga",category:"Kosakata",icon:"عَائِلَة",tone:"blue",time:"6 menit",desc:"Kenali kosakata anggota keluarga yang sering digunakan dalam percakapan.",items:[["أَبٌ","Abun","Ayah"],["أُمٌّ","Ummun","Ibu"],["أَخٌ","Akhun","Saudara laki-laki"],["أُخْتٌ","Ukhtun","Saudara perempuan"],["جَدٌّ","Jaddun","Kakek"],["جَدَّةٌ","Jaddatun","Nenek"]],note:"Kamu bisa menggabungkan kata ganti dengan kosakata keluarga, misalnya أَبِي (ayahku) dan أُمِّي (ibuku)."},
  {id:"sekolah",title:"Benda di Sekolah",category:"Kosakata",icon:"مَدْرَسَة",tone:"pink",time:"7 menit",desc:"Pelajari nama benda yang sering kamu temui di kelas dan sekolah.",items:[["كِتَابٌ","Kitābun","Buku"],["قَلَمٌ","Qalamun","Pena"],["مَدْرَسَةٌ","Madrasatun","Sekolah"],["مِمْحَاةٌ","Mimḥātun","Penghapus"],["مَكْتَبٌ","Maktabun","Meja"],["حَقِيبَةٌ","Ḥaqībatun","Tas"]],note:"Coba sebutkan benda-benda di sekitarmu dalam bahasa Arab. Ulangi setiap kata sebanyak tiga kali."},
  {id:"dhamir",title:"Kata Ganti (Ḍamīr)",category:"Tata bahasa",icon:"أَنَا",tone:"yellow",time:"9 menit",desc:"Memahami kata ganti orang pertama, kedua, dan ketiga dalam bahasa Arab.",items:[["أَنَا","Anā","Saya / aku"],["نَحْنُ","Naḥnu","Kami / kita"],["أَنْتَ","Anta","Kamu (laki-laki)"],["أَنْتِ","Anti","Kamu (perempuan)"],["هُوَ","Huwa","Dia (laki-laki)"],["هِيَ","Hiya","Dia (perempuan)"]],note:"Bahasa Arab membedakan kata ganti berdasarkan jenis kelamin. Perhatikan perbedaan أَنْتَ (anta) dan أَنْتِ (anti)."},
  {id:"jumlah",title:"Kalimat Perkenalan",category:"Tata bahasa",icon:"أَنَا طَالِبٌ",tone:"blue",time:"8 menit",desc:"Susun kalimat sederhana untuk memperkenalkan diri dalam bahasa Arab.",items:[["مَا اسْمُكَ؟","Mā ismuka?","Siapa namamu? (laki-laki)"],["اِسْمِي عَلِيٌّ","Ismī ‘Aliyyun","Namaku Ali"],["أَنَا طَالِبٌ","Anā ṭālibun","Saya siswa (laki-laki)"],["أَنَا طَالِبَةٌ","Anā ṭālibatun","Saya siswi"],["مِنْ أَيْنَ أَنْتَ؟","Min aina anta?","Dari mana asalmu?"],["أَنَا مِنْ إِنْدُونِيسِيَا","Anā min Indūnīsiyā","Saya dari Indonesia"]],note:"Perhatikan akhiran طَالِبٌ untuk siswa laki-laki dan طَالِبَةٌ untuk siswi perempuan."},
  {id:"hari",title:"Hari dan Waktu",category:"Kosakata",icon:"الْيَوْم",tone:"green",time:"7 menit",desc:"Kenali nama hari dan beberapa ungkapan waktu yang umum digunakan.",items:[["الْأَحَدُ","Al-aḥad","Minggu"],["الْإِثْنَيْنِ","Al-itsnain","Senin"],["الثُّلَاثَاءُ","Aṡ-ṡulāṡā’","Selasa"],["الْأَرْبِعَاءُ","Al-arbi‘ā’","Rabu"],["الْخَمِيسُ","Al-khamīs","Kamis"],["الْجُمُعَةُ","Al-jumu‘ah","Jumat"],["السَّبْتُ","As-sabt","Sabtu"]],note:"Nama hari dalam bahasa Arab dapat kamu gunakan dalam kalimat seperti الْيَوْمُ يَوْمُ الْجُمُعَةِ (Hari ini hari Jumat)."}
];

const questions = [
  {ar:"كِتَابٌ",q:"Apa arti kata di atas?",opts:["Buku","Pena","Sekolah","Tas"],a:0,ex:"كِتَابٌ (kitābun) berarti buku."},
  {ar:"أُمٌّ",q:"Siapakah أُمٌّ?",opts:["Ayah","Ibu","Kakak","Nenek"],a:1,ex:"أُمٌّ (ummun) berarti ibu."},
  {ar:"ثَلَاثَةٌ",q:"Berapa arti angka ini?",opts:["Satu","Dua","Tiga","Empat"],a:2,ex:"ثَلَاثَةٌ (ṡalāṡah) berarti tiga."},
  {ar:"شُكْرًا",q:"Apa arti ungkapan ini?",opts:["Selamat pagi","Sampai jumpa","Maaf","Terima kasih"],a:3,ex:"شُكْرًا (syukran) berarti terima kasih."},
  {ar:"أَنَا",q:"Apa arti kata ganti أَنَا?",opts:["Kamu","Dia","Saya","Kami"],a:2,ex:"أَنَا (anā) berarti saya atau aku."},
  {ar:"مَدْرَسَةٌ",q:"Apa arti kata مَدْرَسَةٌ?",opts:["Rumah","Sekolah","Masjid","Perpustakaan"],a:1,ex:"مَدْرَسَةٌ (madrasatun) berarti sekolah."},
  {ar:"صَبَاحُ الْخَيْرِ",q:"Kapan ungkapan ini digunakan?",opts:["Selamat pagi","Selamat malam","Terima kasih","Selamat jalan"],a:0,ex:"صَبَاحُ الْخَيْرِ (ṣabāḥul khair) berarti selamat pagi."}
];

const gamePairs = [
  ["كِتَابٌ","Buku"],["قَلَمٌ","Pena"],["بَيْتٌ","Rumah"],["مَاءٌ","Air"],["شَمْسٌ","Matahari"],["بَابٌ","Pintu"]
];

const defaultProgress = {lessons:[],correct:0,attempts:0,games:0,lastScore:null};
let progress = loadProgress();
let currentFilter = "Semua";
let quizIndex = 0, quizOrder = [], selectedAnswer = null, quizCorrect = 0, quizDone = false;
let gameDeck = [], selectedCards = [], matchedPairs = 0, attempts = 0, gameStarted = false, gameStartAt = 0, timerInterval = null;

function loadProgress(){try{return {...defaultProgress,...JSON.parse(localStorage.getItem("lughati-progress")||"{}")}}catch(e){return {...defaultProgress}}}
function saveProgress(){localStorage.setItem("lughati-progress",JSON.stringify(progress));updateProgressUI()}
function toast(msg){const el=document.getElementById("toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200)}
function navigate(page){document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));document.getElementById("page-"+page).classList.add("active");document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===page));const names={beranda:"Beranda",materi:"Materi",latihan:"Latihan",game:"Game Bahasa",progres:"Progres Saya"};document.getElementById("pageTitle").textContent=names[page]||"Beranda";document.getElementById("sidebar").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"});if(page==="progres")updateProgressUI()}
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",e=>{e.preventDefault();navigate(b.dataset.page)}));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.go)));
document.getElementById("mobileMenu").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));

function renderLessons(){
 const q=(document.getElementById("lessonSearch").value||"").toLowerCase();
 const filtered=lessons.filter(l=>(currentFilter==="Semua"||l.category===currentFilter)&&(`${l.title} ${l.desc} ${l.category}`).toLowerCase().includes(q));
 document.getElementById("lessonGrid").innerHTML=filtered.map(l=>`<article class="lesson-card" data-open-lesson="${l.id}"><div class="lesson-card-top"><div class="lesson-card-icon ${l.tone}">${l.icon}</div><span class="soft-tag">${l.category}</span></div><h3>${l.title}</h3><p>${l.desc}</p><div class="lesson-card-bottom"><span>◷ ${l.time}</span><strong>${progress.lessons.includes(l.id)?"✓ Selesai":"Pelajari →"}</strong></div></article>`).join("")||'<div class="panel" style="padding:24px;color:#91a0aa">Materi tidak ditemukan. Coba kata kunci lain.</div>';
 document.querySelectorAll("[data-open-lesson]").forEach(el=>el.addEventListener("click",()=>openLesson(el.dataset.openLesson)));
}
document.getElementById("lessonSearch").addEventListener("input",renderLessons);
document.querySelectorAll("#lessonFilters .chip").forEach(b=>b.addEventListener("click",()=>{currentFilter=b.dataset.filter;document.querySelectorAll("#lessonFilters .chip").forEach(x=>x.classList.toggle("active",x===b));renderLessons()}));

function openLesson(id){
 const l=lessons.find(x=>x.id===id);if(!l)return;
 document.getElementById("modalCategory").textContent=l.category.toUpperCase()+" · "+l.time.toUpperCase();
 document.getElementById("modalTitle").textContent=l.title;document.getElementById("modalDesc").textContent=l.desc;
 document.getElementById("modalContent").innerHTML=`<table class="vocab-table"><thead><tr><th>BAHASA ARAB</th><th>BACAAN</th><th>ARTI</th></tr></thead><tbody>${l.items.map(it=>`<tr><td class="arabic" dir="rtl">${it[0]}</td><td>${it[1]}</td><td>${it[2]}</td></tr>`).join("")}</tbody></table><div class="lesson-note">✦ <strong>Catatan belajar:</strong> ${l.note}</div>`;
 document.getElementById("modalMeta").textContent="◷ "+l.time;
 const done=progress.lessons.includes(id);const btn=document.getElementById("completeLesson");btn.textContent=done?"✓ Sudah dipelajari":"Tandai selesai ✓";btn.disabled=done;btn.dataset.lesson=id;
 document.getElementById("lessonModal").hidden=false;
}
document.querySelectorAll("[data-lesson]").forEach(b=>b.addEventListener("click",()=>openLesson(b.dataset.lesson)));
document.getElementById("closeModal").addEventListener("click",()=>document.getElementById("lessonModal").hidden=true);
document.getElementById("lessonModal").addEventListener("click",e=>{if(e.target.id==="lessonModal")e.currentTarget.hidden=true});
document.getElementById("completeLesson").addEventListener("click",e=>{const id=e.currentTarget.dataset.lesson;if(!progress.lessons.includes(id)){progress.lessons.push(id);saveProgress();renderLessons();toast("Materi berhasil ditandai selesai!")}e.currentTarget.textContent="✓ Sudah dipelajari";e.currentTarget.disabled=true});

function startQuiz(){quizOrder=[...questions].sort(()=>Math.random()-.5).slice(0,5);quizIndex=0;quizCorrect=0;quizDone=false;renderQuestion()}
function renderQuestion(){
 const q=quizOrder[quizIndex];selectedAnswer=null;
 document.getElementById("quizCounter").textContent=`Soal ${quizIndex+1} dari ${quizOrder.length}`;
 document.getElementById("quizProgress").style.width=`${quizIndex/quizOrder.length*100}%`;
 document.getElementById("questionArabic").textContent=q.ar;document.getElementById("questionText").textContent=q.q;
 document.getElementById("quizFeedback").textContent="Pilih satu jawaban untuk melanjutkan.";
 document.getElementById("nextQuestion").disabled=true;document.getElementById("nextQuestion").textContent=quizIndex===quizOrder.length-1?"Lihat hasil ✓":"Berikutnya →";
 document.getElementById("answerList").innerHTML=q.opts.map((o,i)=>`<button class="answer-option" data-answer="${i}"><span class="option-letter">${String.fromCharCode(65+i)}</span>${o}</button>`).join("");
 document.querySelectorAll("[data-answer]").forEach(b=>b.addEventListener("click",()=>chooseAnswer(Number(b.dataset.answer))));
}
function chooseAnswer(i){
 if(selectedAnswer!==null||quizDone)return;selectedAnswer=i;const q=quizOrder[quizIndex];const correct=i===q.a;
 document.querySelectorAll("[data-answer]").forEach(b=>{const n=Number(b.dataset.answer);b.disabled=true;if(n===q.a)b.classList.add("correct");else if(n===i)b.classList.add("wrong")});
 if(correct){quizCorrect++;progress.correct++;document.getElementById("quizFeedback").textContent="Tepat sekali! "+q.ex}else document.getElementById("quizFeedback").textContent="Belum tepat. "+q.ex;
 progress.attempts++;saveProgress();document.getElementById("nextQuestion").disabled=false;
}
document.getElementById("nextQuestion").addEventListener("click",()=>{
 if(selectedAnswer===null)return;
 if(quizIndex<quizOrder.length-1){quizIndex++;renderQuestion();return}
 quizDone=true;const score=Math.round(quizCorrect/quizOrder.length*100);progress.lastScore=score;saveProgress();
 document.getElementById("quizProgress").style.width="100%";document.getElementById("questionArabic").textContent="أَحْسَنْتَ!";document.getElementById("questionText").textContent=`Kamu menjawab ${quizCorrect} dari ${quizOrder.length} soal dengan benar.`;
 document.getElementById("answerList").innerHTML=`<div class="result-card"><strong>${score}</strong><span>Nilai latihanmu</span><p>${score>=80?"Luar biasa! Pemahamanmu semakin baik.":score>=60?"Bagus! Terus ulangi materi yang belum dikuasai.":"Jangan menyerah. Baca kembali materi lalu coba lagi."}</p></div>`;
 document.getElementById("quizFeedback").textContent="Latihan selesai. Siap mencoba lagi?";document.getElementById("nextQuestion").disabled=false;document.getElementById("nextQuestion").textContent="Ulangi latihan ↻";document.getElementById("nextQuestion").onclick=()=>{document.getElementById("nextQuestion").onclick=null;startQuiz()};
});
function renderGame(){
 if(timerInterval){clearInterval(timerInterval);timerInterval=null}
 gameDeck=gamePairs.flatMap((p,i)=>[{id:i,side:0,value:p[0],pair:i},{id:i+6,side:1,value:p[1],pair:i}]).sort(()=>Math.random()-.5);
 selectedCards=[];matchedPairs=0;attempts=0;gameStarted=false;gameStartAt=0;
 document.getElementById("matchCount").textContent="0 / 6";document.getElementById("attemptCount").textContent="0";document.getElementById("gameTimer").textContent="00:00";document.getElementById("gameMessage").textContent="Pilih dua kartu yang memiliki arti sama.";
 document.getElementById("gameBoard").innerHTML=gameDeck.map((c,i)=>`<button class="game-card" data-card="${i}"><span class="card-hint">KLIK UNTUK MEMBUKA</span></button>`).join("");
 document.querySelectorAll("[data-card]").forEach(b=>b.addEventListener("click",()=>flipCard(Number(b.dataset.card))));
}
function flipCard(i){
 const card=gameDeck[i];const el=document.querySelector(`[data-card="${i}"]`);
 if(card.matched||selectedCards.some(c=>c.i===i)||selectedCards.length===2)return;
 if(!gameStarted){gameStarted=true;gameStartAt=Date.now();timerInterval=setInterval(updateTimer,1000)}
 el.classList.add("flipped");el.innerHTML=card.side===0?`<span class="arabic-word" dir="rtl">${card.value}</span><span class="card-hint">BAHASA ARAB</span>`:`<span class="translation">${card.value}</span><span class="card-hint">ARTI</span>`;
 selectedCards.push({i,pair:card.pair});
 if(selectedCards.length===2){
  attempts++;document.getElementById("attemptCount").textContent=attempts;
  if(selectedCards[0].pair===selectedCards[1].pair){
   selectedCards.forEach(c=>{gameDeck[c.i].matched=true;document.querySelector(`[data-card="${c.i}"]`).classList.add("matched")});
   matchedPairs++;document.getElementById("matchCount").textContent=`${matchedPairs} / 6`;selectedCards=[];document.getElementById("gameMessage").textContent="Hebat! Pasangan yang cocok ditemukan.";
   if(matchedPairs===6){clearInterval(timerInterval);timerInterval=null;progress.games++;saveProgress();document.getElementById("gameMessage").textContent="مُمْتَاز! Semua pasangan berhasil ditemukan. بارك الله فيك!";toast("Game selesai. Kamu hebat!")}
  }else{
   selectedCards.forEach(c=>document.querySelector(`[data-card="${c.i}"]`).classList.add("mismatch"));
   document.getElementById("gameMessage").textContent="Belum cocok. Coba ingat posisi kartu dan cari lagi.";
   setTimeout(()=>{selectedCards.forEach(c=>{const e=document.querySelector(`[data-card="${c.i}"]`);if(e){e.classList.remove("flipped","mismatch");e.innerHTML='<span class="card-hint">KLIK UNTUK MEMBUKA</span>'}});selectedCards=[]},850);
  }
 }
}
function updateTimer(){const s=Math.floor((Date.now()-gameStartAt)/1000);document.getElementById("gameTimer").textContent=String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")}
document.getElementById("resetGame").addEventListener("click",renderGame);
function updateProgressUI(){
 const count=progress.lessons.length,pct=Math.round(count/lessons.length*100);
 document.getElementById("statLessons").innerHTML=`${count} <small>/ ${lessons.length}</small>`;document.getElementById("statCorrect").textContent=progress.correct;document.getElementById("statGames").textContent=progress.games;
 document.getElementById("homeProgressBar").style.width=pct+"%";document.getElementById("homeProgressText").textContent=pct+"% selesai";
 document.getElementById("overallPercent").textContent=pct+"%";document.getElementById("overallRing").style.background=`conic-gradient(#4bb7a4 ${pct*3.6}deg,#e9eff0 0deg)`;
 document.getElementById("progressLessons").textContent=count;document.getElementById("progressCorrect").textContent=progress.correct;document.getElementById("progressGames").textContent=progress.games;document.getElementById("progressAttempts").textContent=progress.attempts;
 document.getElementById("lastScore").textContent=progress.lastScore===null?"—":progress.lastScore+"/100";
 document.getElementById("badgeFirst").textContent=count>0?"Didapat":"Belum";document.getElementById("badgeQuiz").textContent=progress.correct>=5?"Didapat":"Belum";document.getElementById("badgeGame").textContent=progress.games>0?"Didapat":"Belum";
 ["badgeFirst","badgeQuiz","badgeGame"].forEach(id=>document.getElementById(id).classList.toggle("earned",document.getElementById(id).textContent==="Didapat"));
}
document.getElementById("resetProgress").addEventListener("click",()=>{if(confirm("Yakin ingin mengatur ulang seluruh progres belajar?")){progress={...defaultProgress};saveProgress();renderLessons();toast("Progres berhasil diatur ulang.")}});
function updateConnection(){const online=navigator.onLine;document.getElementById("connectionText").textContent=online?"Online · offline siap":"Mode offline";document.querySelector(".connection-pill").classList.toggle("offline",!online)}
window.addEventListener("online",updateConnection);window.addEventListener("offline",updateConnection);
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}))}
let installPrompt=null;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;const btn=document.getElementById("installBtn");btn.hidden=false;btn.addEventListener("click",async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;btn.hidden=true})});
renderLessons();startQuiz();renderGame();updateProgressUI();updateConnection();
