/* ====================================================================
   ⚙️  KONFIGURASI WEB ULANG TAHUN — EDIT SEMUA DI SINI SAJA!
   Kamu TIDAK perlu menyentuh file lain (script.js / style.css)
   kecuali memang ingin mengubah desainnya.
   ==================================================================== */

const CONFIG = {

  // 1) PIN 6 digit untuk membuka web (rahasia kalian berdua 💕)
  //    Disamakan dengan tanggal lahir (BIRTH_PIN di bawah) biar konsisten.
  pin: "230605",

  // 2) Nama pacar kamu (akan muncul di judul & ucapan)
  namaPacar: "Sayangku Artikaaa Sari Dewi",

  // 3) Tanggal ulang tahun (opsional, hanya ditampilkan sebagai info kecil)
  tanggalUlangTahun: "23 Juni 2026",

  // 4) UCAPAN UTAMA — ini paragraf besar yang muncul setelah PIN benar.
  //    Boleh ganti sebanyak yang kamu mau, setiap baris baru = paragraf baru.
  ucapanUtama: [
    "Selamat ulang tahun, cantikkuuu sayangkuuu! 🎉",
    "Maaff yahhh baruu ngucapin sekarangg ga ngucapin pertama di jam 12 malem, soalnyaa aku lagii sibukk belajar buat UAS. tapi aku udah ngucapin sama ngasih kado lebih awal 1 bulan malah hehehe     ",
    "Ga kerasa ya, sekarang kamu nambah umur lagi. Pertama-tama aku cuma mau bilang makasih, makasih banget karena kamu udah hadir di hidup aku dan jadi salah satu alasan kenapa hari-hari aku jadi lebih berwarna. Mungkin aku ga selalu bilang ini secara langsung, tapi aku bener-bener bersyukur bisa kenal, dekat, dan sampai sekarang masih sama kamu walaupun sekarang udah putus sih hehehe.",
    "Di umur yang baru ini aku berharap semua hal baik datang ke kamu. Semoga yang kamu semogakan bisa segera terwujud, yang lagi diperjuangin bisa berhasil, yang lagi bikin kamu capek bisa segera selesai, dan semoga kamu selalu dikasih kesehatan, kebahagiaan, serta orang-orang baik di sekeliling kamu.",
    "Aku tau akhir-akhir ini kadang banyak hal yang bikin kamu lelah, bikin kamu cape,dll. Tapi aku harap kamu selalu inget kalau kamu itu perempuan yang kuat banget. Mungkin kamu sendiri sering ga sadar seberapa hebatnya diri kamu, tapi aku lihat semua usaha yang kamu lakuin, semua perjuangan yang kamu jalanin, dan aku bangga sama kamu sayangkuuu. 🫶🏻",
    "Makasihhh yaa sayanggg udah selalu sabar ngadepin aku, udah mau dengerin cerita-cerita random aku, udah nemenin aku di saat seneng maupun lagi ga baik-baik aja. Makasih juga karena kamu bikin aku senyum cuma dari hal-hal kecil yang kamu lakuin. Sesederhana chat dari kamu aja yang akhir-akhir ini sering aku tunggu kadang bisa langsung bikin mood aku balik lagi. 🥹",
    "Aku minta maaf juga kalau selama ini masih sering bikin kamu kesel, bikin kamu marah, atau belum bisa jadi pasangan yang sempurna buat kamu. Tapi percaya dehhh, aku selalu berusaha buat jadi lebih baik dan terus belajar supaya bisa bahagiain kamu.",
    "Di hari ulang tahun kamu ini, jangan kebanyakan mikirin hal-hal yang bikin stres atau capee yaaa. Hari ini adalah hari kamu, jadi kamu wajib bahagiaaaa. Senyum yang banyak, makan yang enak, dan nikmatin setiap momen yang ada. Kamu pantas dapetin semua kebahagiaan itu.",
    "Aku ga tau ke depannya bakal gimana, tapi yang aku tau sekarang aku seneng banget punya kamu. Aku seneng bisa ngobrol sama kamu, bercanda sama kamu, ngabisin waktu sama kamu, dan punya seseorang yang bisa jadi tempat aku cerita keluh kesah.",
    "Sekali lagi, selamat ulang tahunnn yaaa saayangggg kuu cintakuuu❤️🥺",
    "Semoga di umur yang baru ini kamu makin kuat, makin cantik, makin bahagia, makin sukses, dan makin sayang sama aku juga hehehe walau udah jadi mantan 🤏",
    "Jaga kesehatan terus yaa, jangan suka telat makan, jangan begadang terus, dan jangan lupa kalau ada aku yang selalu ada kalau kamu butuhh sesuatuu.",
    "Aku sayangggg banget sama kamu, lebih banyak dari yang bisa aku tulis di chat ini. Semoga ulang tahun kamu hari ini jadi salah satu hari terbaik yang pernah kamu rasain yahhh sayanggg.",
    "Happy Birthday yaaa sayanggg tikaaaa💞"
  ],

  // 5) KATA-KATA / QUOTE PENDEK yang akan muncul bergantian (efek ketik).
  //    Bisa diisi banyak, satu per baris.
  quotesBergilir: [
    "Aku sayang kamu sebesar isi kuota internetku per bulan. (banyak)",
    "Makin tua makin cantik, makin sering bikin aku salah fokus.",
    "Met ultah, partner ngambek paling lucu sejagat raya.",
    "Semoga panjang umur, sehat selalu, dan tetep jadi orang paling berharga buatku.",
    "Pacar boleh banyak yang naksir, tapi yang dapet cuma aku. Untung ya 😎"
  ],

  // 6) FOTO UNTUK BACKGROUND BERGERAK (foto dia / foto kalian berdua)
  //    Taruh file foto di folder: assets/photos/
  //    Lalu tulis nama filenya di bawah ini.
  fotoBackground: [
    "assets/photos/foto1.jpeg",
    "assets/photos/foto2.jpeg",
    "assets/photos/foto3.jpeg",
    "assets/photos/foto4.jpeg",
    "assets/photos/foto5.jpeg",
    "assets/photos/foto6.jpeg",
    "assets/photos/foto7.jpeg",
    "assets/photos/foto8.jpeg",
    "assets/photos/foto9.jpeg",
    "assets/photos/foto10.jpeg",
  ],

  // 7) GALERI FOTO (muncul di bagian bawah, gaya polaroid) + caption.
  galeri: [
    { src: "assets/photos/galeri1.jpeg", caption: "Si favorit pisan makan rujak 🥹" },
    { src: "assets/photos/galeri2.jpeg", caption: "Lagi mam es krim di kantin 🍦" },
    { src: "assets/photos/galeri3.jpeg", caption: "Healing sehabis pusing 🗻" },
    { src: "assets/photos/galeri4.jpeg", caption: "Jadi kalcer dulu sehari" },
    { src: "assets/photos/galeri5.jpeg", caption: "WishNight FMIPA 🌝" },
    { src: "assets/photos/galeri6.jpeg", caption: "Main sama ninis" },
    { src: "assets/photos/galeri8.jpeg", caption: "Cantikknya pas wisokto 💞" },
    { src: "assets/photos/galeri7.jpeg", caption: "Favorite photo spot at ITB" },
    { src: "assets/photos/galeri9.jpeg", caption: "Jadi panitia dulu sambil osjur" },
    { src: "assets/photos/galeri10.jpeg", caption: "Nah ini lagi ospek jadi panitia" },
    { src: "assets/photos/galeri11.jpeg", caption: "Random pap but cute" },
    { src: "assets/photos/galeri12.jpeg", caption: "Cantikk banget kamuu 💞" },
    { src: "assets/photos/galeri13.jpeg", caption: "Vibes nya kayak lagi di europe" },
    { src: "assets/photos/galeri14.jpeg", caption: "Wispril gitu yah lupa hehe" },
    { src: "assets/photos/galeri15.jpeg", caption: "Masyaallah cantiknya pas lebaran 😍" },
    { src: "assets/photos/galeri16.jpeg", caption: "Centil banget gayanya 😝" },
    { src: "assets/photos/galeri17.jpeg", caption: "Pap random lagi tapi imut" },
    { src: "assets/photos/galeri18.jpeg", caption: "Photobook angkatan di Glass House" },
    { src: "assets/photos/galeri19.jpeg", caption: "Graduation SMANDAK 👩🏻‍🎓" },
    { src: "assets/photos/galeri20.jpeg", caption: "Foto favorite akuu hehehe 🫶🏻" },
    { src: "assets/photos/galeri21.jpeg", caption: "CIEEE yang penjahiman" },
    { src: "assets/photos/galeri22.jpeg", caption: "Lagi main sama kak fey,dll" },
    { src: "assets/photos/galeri23.jpeg", caption: "Lupa mau otw kemana yah ini" },
    { src: "assets/photos/galeri24.jpeg", caption: "Jadi panitia Career Day" },
    { src: "assets/photos/galeri25.jpeg", caption: "Pertama kali makan di Kedai Roti Ibu" },
    { src: "assets/photos/galeri26.jpeg", caption: "LUCUUU kucingnya hehehe 😼" },
    { src: "assets/photos/galeri27.jpeg", caption: "Lagi di tempat kerja ateu" },
    { src: "assets/photos/galeri28.jpeg", caption: "Main/Bukber gitu yah sama temen-temen SMA" },
    { src: "assets/photos/galeri29.jpeg", caption: "Ngerayain ultah yuan di (lupa nama tempatnya)" },
    { src: "assets/photos/galeri30.jpeg", caption: "Berangkat bareng ke sekolah (UAS Last Day)" },
    { src: "assets/photos/galeri31.jpeg", caption: "Manifesting masuk ITB dan beneran terwujud" },
    { src: "assets/photos/galeri32.jpeg", caption: "Date in Prambanan" },
    { src: "assets/photos/galeri33.jpeg", caption: "Cantikk bangettt pap nya" },
  ],

  // 8) Pesan terakhir / penutup sebelum tombol kejutan
  pesanPenutup: "P.S. masih banyak banget kejutan yang belum aku kasih tahu. Tunggu aja ya 😉",

  // 9) Lagu (opsional) — taruh file mp3 di assets/ dan isi namanya.
  //    Kosongkan ("") kalau tidak mau pakai musik.
  musikLatar: "assets/lagu.mp3" // contoh: "assets/lagu.mp3"
};

// 6 digit tanggal lahir (format: DDMMYY) — dipakai untuk timeline umur,
// dan juga sama dengan CONFIG.pin di atas biar tidak membingungkan.
const BIRTH_PIN = "230605";

// Jam lahir (opsional, kalau tidak tahu pakai 00:00:00)
const BIRTH_HOUR = "00";
const BIRTH_MINUTE = "00";
const BIRTH_SECOND = "00";

// Otomatis dibentuk jadi tanggal lengkap, tidak perlu diubah
function buildBirthDate(pin){
  const dd = pin.substring(0,2);
  const mm = pin.substring(2,4);
  const yy = pin.substring(4,6);
  const fullYear = (parseInt(yy) > 30 ? "19" : "20") + yy; // asumsi: >30 = 19xx, <=30 = 20xx
  return `${fullYear}-${mm}-${dd}T${BIRTH_HOUR}:${BIRTH_MINUTE}:${BIRTH_SECOND}`;
}

const BIRTH_DATE = buildBirthDate(BIRTH_PIN);