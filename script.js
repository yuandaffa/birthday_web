/* ============================================================
   LOGIKA WEB ULANG TAHUN
   Semua teks/foto diambil dari config.js — file ini biasanya
   TIDAK perlu diubah.
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- 1) FLOATING BACKGROUND PHOTOS ---------- */
  const bgContainer = document.getElementById("floating-bg");
  const photos = CONFIG.fotoBackground.filter(Boolean);

  function spawnFloatingPhoto(){
    if(photos.length === 0) return;
    const div = document.createElement("div");
    div.className = "floating-photo";
    const src = photos[Math.floor(Math.random()*photos.length)];
    const left = Math.random()*90; // vw
    const duration = 16 + Math.random()*14; // 16-30s
    const rot = (Math.random()*16-8).toFixed(1);
    const size = 100 + Math.random()*60;

    div.style.left = left + "vw";
    div.style.width = size + "px";
    div.style.setProperty("--rot", rot + "deg");
    div.style.animationDuration = duration + "s";

    const img = document.createElement("img");
    img.src = src;
    img.style.height = size + "px";
    img.onerror = () => div.remove(); // kalau foto belum ada, jangan tampilkan kotak kosong
    div.appendChild(img);

    bgContainer.appendChild(div);
    setTimeout(()=> div.remove(), duration*1000 + 500);
  }

  // mulai beberapa foto, lalu spawn berkala
  for(let i=0;i<5;i++) setTimeout(spawnFloatingPhoto, i*900);
  setInterval(spawnFloatingPhoto, 2200);

  /* ---------- 2) PIN LOCK ---------- */
  const pinBoxes = Array.from(document.querySelectorAll(".pin-box"));
  const pinError = document.getElementById("pinError");
  const pinSubmit = document.getElementById("pinSubmit");
  const lockScreen = document.getElementById("lock-screen");
  const mainContent = document.getElementById("main-content");
  const lockCard = document.querySelector(".lock-card");

  pinBoxes.forEach((box, i) => {
    box.addEventListener("input", () => {
      box.value = box.value.replace(/[^0-9]/g,"");
      if(box.value && i < pinBoxes.length-1){
        pinBoxes[i+1].focus();
      }
    });
    box.addEventListener("keydown", (e) => {
      if(e.key === "Backspace" && !box.value && i > 0){
        pinBoxes[i-1].focus();
      }
      if(e.key === "Enter") checkPin();
    });
  });

  pinSubmit.addEventListener("click", checkPin);

  function checkPin(){
    const entered = pinBoxes.map(b => b.value).join("");
    if(entered.length < 6){
      showPinError("Lengkapi dulu 6 digitnya ya~");
      return;
    }
    if(entered === String(CONFIG.pin)){
      unlock();
    }else{
      showPinError("Salah tuh, coba ingat-ingat lagi 🤔");
      pinBoxes.forEach(b => b.value = "");
      pinBoxes[0].focus();
    }
  }

  function showPinError(msg){
    pinError.textContent = msg;
    pinError.classList.add("show");
    lockCard.classList.remove("shake");
    requestAnimationFrame(()=> lockCard.classList.add("shake"));
    setTimeout(()=> pinError.classList.remove("show"), 2200);
  }

  function unlock(){
    lockScreen.classList.add("hidden");

    // tampilkan layar animasi bunga aster dulu, bukan langsung ke konten utama
    const flowerScreen = document.getElementById("flower-screen");
    const toMainBtn = document.getElementById("toMainBtn");
    flowerScreen.classList.remove("hidden");

    // teks makna bunga + tombol "Lihat Kejutannya" muncul setelah SEMUA tanaman selesai mekar penuh (~8.6s)
    const flowerMeaning = document.getElementById("flowerMeaning");
    setTimeout(()=>{
      flowerMeaning.classList.add("show");
      toMainBtn.classList.remove("hidden");
      requestAnimationFrame(()=> toMainBtn.classList.add("show"));
    }, 8600);

    toMainBtn.addEventListener("click", goToMainContent, { once: true });

    const music = document.getElementById("bgMusic");
    if(CONFIG.musikLatar){
      music.src = CONFIG.musikLatar;
      music.volume = 0.5;
      music.play().catch(()=>{});
    }
  }

  function goToMainContent(){
    const flowerScreen = document.getElementById("flower-screen");
    flowerScreen.classList.add("hidden");
    mainContent.classList.remove("hidden");
    renderContent();
    launchConfetti();

    // mulai timeline umur live, sekali langsung + update tiap detik
    updateBirthTimeline();
    setInterval(updateBirthTimeline, 1000);
  }

  /* ---------- 3) RENDER ISI KONTEN DARI CONFIG ---------- */
  function renderContent(){
    document.getElementById("namaHero").textContent = CONFIG.namaPacar;
    document.getElementById("tanggalInfo").textContent =
      CONFIG.tanggalUlangTahun ? `🎈 ${CONFIG.tanggalUlangTahun} 🎈` : "";

    // surat / ucapan utama
    const letterEl = document.getElementById("letterText");
    letterEl.innerHTML = CONFIG.ucapanUtama.map(p => `<p>${p}</p>`).join("");

    // galeri foto
    const grid = document.getElementById("galleryGrid");
    CONFIG.galeri.forEach((item, i) => {
      const fig = document.createElement("figure");
      fig.className = "polaroid";
      fig.style.setProperty("--rot", (Math.random()*6-3).toFixed(1)+"deg");
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.caption || "";
      img.onerror = () => fig.remove();
      const cap = document.createElement("figcaption");
      cap.textContent = item.caption || "";
      fig.appendChild(img);
      fig.appendChild(cap);
      grid.appendChild(fig);
    });

    document.getElementById("closingText").textContent = CONFIG.pesanPenutup;

    // efek ketik bergilir untuk quotes
    typeQuotesLoop(CONFIG.quotesBergilir);
  }

  /* ---------- 4) EFEK TYPEWRITER UNTUK QUOTES ---------- */
  function typeQuotesLoop(list){
    const el = document.getElementById("typedQuote");
    if(!list || list.length === 0) return;
    let qi = 0;

    function typeOne(text, cb){
      let i = 0;
      el.textContent = "";
      const interval = setInterval(()=>{
        el.textContent += text[i];
        i++;
        if(i >= text.length){
          clearInterval(interval);
          setTimeout(cb, 2200);
        }
      }, 38);
    }
    function eraseOne(cb){
      let text = el.textContent;
      const interval = setInterval(()=>{
        text = text.slice(0,-1);
        el.textContent = text;
        if(text.length === 0){
          clearInterval(interval);
          cb();
        }
      }, 18);
    }
    function loop(){
      typeOne(list[qi], ()=>{
        eraseOne(()=>{
          qi = (qi+1) % list.length;
          loop();
        });
      });
    }
    loop();
  }

  /* ---------- 5) KONFETI SAAT BERHASIL UNLOCK ---------- */
  function launchConfetti(){
    const canvas = document.getElementById("confettiCanvas");
    const colors = ["#E08A9C","#D9A24B","#F4C9C9","#7A2E3A","#FBF2EC"];
    for(let i=0;i<60;i++){
      const piece = document.createElement("div");
      piece.className = "confetti-piece";
      const size = 6 + Math.random()*6;
      piece.style.width = size+"px";
      piece.style.height = size*1.6+"px";
      piece.style.left = Math.random()*100+"%";
      piece.style.background = colors[Math.floor(Math.random()*colors.length)];
      piece.style.animationDuration = (2.5+Math.random()*2.5)+"s";
      piece.style.animationDelay = (Math.random()*0.6)+"s";
      canvas.appendChild(piece);
      setTimeout(()=>piece.remove(), 6000);
    }
  }

  /* ---------- 6) TOMBOL KEJUTAN KECIL ---------- */
  const surpriseBtn = document.getElementById("surpriseBtn");
  const surpriseBox = document.getElementById("surpriseBox");
  surpriseBtn.addEventListener("click", () => {
    surpriseBox.classList.remove("hidden");
    launchConfettiAt(surpriseBtn);
    surpriseBtn.disabled = true;
  });

  function launchConfettiAt(){
    launchConfetti();
  }

  /* ---------- 7) TIMELINE UMUR — live counter sejak lahir ---------- */
  function updateBirthTimeline(){
    const birth = new Date(BIRTH_DATE);
    const now = new Date();

    let years = now.getFullYear() - birth.getFullYear();
    let months = now.getMonth() - birth.getMonth();
    let days = now.getDate() - birth.getDate();
    let hours = now.getHours() - birth.getHours();
    let minutes = now.getMinutes() - birth.getMinutes();
    let seconds = now.getSeconds() - birth.getSeconds();

    if(seconds < 0){ seconds += 60; minutes--; }
    if(minutes < 0){ minutes += 60; hours--; }
    if(hours < 0){ hours += 24; days--; }
    if(days < 0){
      const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
      days += prevMonth.getDate();
      months--;
    }
    if(months < 0){ months += 12; years--; }

    const set = (id, val) => {
      const el = document.getElementById(id);
      if(el) el.textContent = val;
    };

    set('tYears', years);
    set('tMonths', months);
    set('tDays', days);
    set('tHours', hours);
    set('tMinutes', minutes);
    set('tSeconds', seconds);
  }

});