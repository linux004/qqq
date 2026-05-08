let previousPage = "home";

/* =========================
   SAHIFA ALMASHTIRISH
========================= */
function openPage(pageId) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  const page = document.getElementById(pageId);

  if (!page) {
    console.error("Bunday page topilmadi:", pageId);
    document.getElementById("home").classList.add("active");
    return;
  }

  page.classList.add("active");

  const player = document.getElementById("selected-video");
  if (player && pageId !== "video-detail") {
    player.pause();
  }

  if (pageId === "metodlar") renderMetodlar();
  if (pageId === "treninglar") renderTreninglar();
  if (pageId === "oyinlar") renderOyinlar();
  if (pageId === "videolar") renderVideolar();
}

function goHome() {
  openPage("home");
}

function goBackFromDetail() {
  openPage(previousPage);
}

/* =========================
   DETAIL OCHISH
========================= */
function showDetail(id) {
  const data = {
    "lab-nazariya": {
      title: "📘 Virtual laboratoriya — Nazariya",
      text: `
        <p>Bu bo‘limda virtual laboratoriya haqida nazariy ma’lumotlar beriladi.</p>
        <p>Talabalar nazariy bilimlarni o‘rganadi va keyingi bosqichlarda amaliy faoliyatga tayyorlanadi.</p>
      `,
      back: "lab"
    },

    "creative-nazariya": {
      title: "📘 Kreativ tarbiyachi 3D — Nazariya",
      text: `
        <p>Kreativ tarbiyachi — bu bolalar bilan ishlashda ijodiy yondashuvlardan foydalanadigan pedagogdir.</p>
        <p>Bu bo‘limda kreativ fikrlash, metodik yondashuv va tarbiyachi faoliyatining nazariy asoslari beriladi.</p>
      `,
      back: "creative"
    }
  };

  if (!data[id]) {
    console.error("Bunday detail topilmadi:", id);
    return;
  }

  previousPage = data[id].back;

  document.getElementById("detail-title").innerHTML = data[id].title;
  document.getElementById("detail-text").innerHTML = data[id].text;

  openPage("detail");
}

/* =========================
   METODLAR
========================= */
const metodlar = [
  {
    title: "🧠 “Agar men…” metodi",
    text: `
      <p><b>Qisqa mazmun:</b> vaziyatga boshqa nuqtai nazardan qarash orqali kreativ fikrlashni rivojlantiradi.</p>
      <p><b>Ssenariy:</b> tarbiyachi “Agar men bola o‘rnida bo‘lsam…” savoli orqali mashg‘ulotni qayta baholaydi.</p>
      <p><b>Resurslar:</b> savollar kartasi, mashg‘ulot ssenariysi.</p>
    `
  },
  {
    title: "🔍 Muammoli vaziyatlar metodi",
    text: `
      <p><b>Qisqa mazmun:</b> pedagogik muammolarni kreativ yechimlar orqali hal qilish.</p>
      <p><b>Ssenariy:</b> “bola faol emas” vaziyati beriladi, tarbiyachi bir nechta yechim taklif qiladi.</p>
      <p><b>Resurslar:</b> vaziyat kartalari.</p>
    `
  },
  {
    title: "💡 Metaforik savollar metodi",
    text: `
      <p><b>Qisqa mazmun:</b> obrazli fikrlash orqali kreativlikni rivojlantiradi.</p>
      <p><b>Ssenariy:</b> “Agar mashg‘ulot rang bo‘lsa qaysi rang?” kabi savollar orqali tahlil qiladi.</p>
      <p><b>Resurslar:</b> savollar ro‘yxati.</p>
    `
  },
  {
    title: "🧩 “Erkin g‘oya maydoni” metodi",
    text: `
      <p><b>Qisqa mazmun:</b> bir muammo uchun ko‘p kreativ g‘oyalar ishlab chiqish.</p>
      <p><b>Ssenariy:</b> bitta vaziyat beriladi, tarbiyachi 3–5 ta yechim taklif qiladi.</p>
      <p><b>Resurslar:</b> doska, marker.</p>
    `
  },
  {
    title: "🎯 Design Thinking metodi",
    text: `
      <p><b>Qisqa mazmun:</b> muammoni aniqlash → g‘oya → sinov → tahlil bosqichlari orqali ishlash.</p>
      <p><b>Ssenariy:</b> mashg‘ulotdagi zerikish muammosi aniqlanib, yangi formatda qayta tashkil etiladi.</p>
      <p><b>Resurslar:</b> kuzatuv varaqasi, reja.</p>
    `
  },
  {
    title: "🔄 CPS metodi (Creative Problem Solving)",
    text: `
      <p><b>Qisqa mazmun:</b> muammoni kreativ hal qilish bosqichlari asosida ishlash.</p>
      <p><b>Ssenariy:</b> muammo aniqlanadi, yechimlar ishlab chiqilib, eng yaxshisi tanlanadi va sinab ko‘riladi.</p>
      <p><b>Resurslar:</b> muammo kartasi, yozuv varaqasi.</p>
    `
  },
  {
    title: "🧠 Mnemo metodi",
    text: `
      <p><b>Qisqa mazmun:</b> eslab qolishni rasm va belgilar orqali osonlashtiradi.</p>
      <p><b>Ssenariy:</b> she’r yoki hikoya rasmli belgilar orqali o‘rganiladi.</p>
      <p><b>Resurslar:</b> rasmli kartochkalar, mnemo-sxema.</p>
    `
  }
];

function renderMetodlar() {
  const box = document.getElementById("metodlar-list");
  box.innerHTML = "";

  metodlar.forEach((item, index) => {
    box.innerHTML += `
      <button class="sub-btn orange" onclick="openMetod(${index})">
        ${item.title}
      </button>
    `;
  });
}

function openMetod(index) {
  if (!metodlar[index]) return;

  previousPage = "metodlar";
  document.getElementById("detail-title").innerHTML = metodlar[index].title;
  document.getElementById("detail-text").innerHTML = metodlar[index].text;
  openPage("detail");
}

/* =========================
   TRENINGLAR
========================= */
const treninglar = [
  {
    title: "🌍 Fenomen asosida o‘qitish",
    text: `
      <p><b>Qisqa mazmun:</b> ta’limni fanlarga ajratmasdan, real hayot hodisalari asosida integrativ o‘rgatish.</p>
      <p><b>Ssenariy:</b> Ishtirokchilarga bitta fenomen, masalan “Suv” yoki “Fasl” beriladi.</p>
      <p>Guruhlar ushbu mavzuni nutq, matematika, tabiat va ijod bilan bog‘lab mashg‘ulot loyihasini ishlab chiqadi.</p>
      <p><b>Resurslar:</b> video materiallar, plakatlar, tabiiy obyektlar.</p>
    `
  },
  {
    title: "🇯🇵 Lesson Study",
    text: `
      <p><b>Qisqa mazmun:</b> darsni birgalikda rejalash, kuzatish va tahlil qilish orqali takomillashtirish.</p>
      <p><b>Ssenariy:</b> Ishtirokchilar mashg‘ulotni kuzatadi, so‘ng guruhda tahlil qilib, takliflar ishlab chiqadi.</p>
      <p><b>Resurslar:</b> video dars, kuzatuv varaqalari, tahlil jadvali.</p>
    `
  },
  {
    title: "💡 Kreativ fikrlash treningi",
    text: `
      <p><b>Qisqa mazmun:</b> tarbiyachilarda noodatiy va erkin fikrlashni rivojlantirish.</p>
      <p><b>Ssenariy:</b> Ishtirokchilarga oddiy predmet beriladi. Ular undan foydalanishning noodatiy usullarini aytadi.</p>
      <p><b>Resurslar:</b> oddiy predmetlar, doska, marker.</p>
    `
  },
  {
    title: "🎭 Rol o‘ynash treningi",
    text: `
      <p><b>Qisqa mazmun:</b> pedagogik vaziyatlarni rollar orqali yechish.</p>
      <p><b>Ssenariy:</b> “bola faol emas” vaziyati sahnalashtiriladi va yechim ko‘rsatiladi.</p>
      <p><b>Resurslar:</b> rekvizitlar, kartochkalar.</p>
    `
  },
  {
    title: "🔍 Muammoli vaziyatlarni hal etish treningi",
    text: `
      <p><b>Qisqa mazmun:</b> real pedagogik muammolarni kreativ hal qilish.</p>
      <p><b>Ssenariy:</b> “bolalar zerikmoqda” muammosi tahlil qilinadi va kamida 3 ta yechim ishlab chiqiladi.</p>
      <p><b>Resurslar:</b> vaziyat kartalari, yozuv varaqalari.</p>
    `
  },
  {
    title: "🧠 Metaforik tafakkur treningi",
    text: `
      <p><b>Qisqa mazmun:</b> obrazli fikrlash orqali kreativlikni rivojlantirish.</p>
      <p><b>Ssenariy:</b> “Agar mashg‘ulot rang bo‘lsa qaysi rang?” kabi savollar orqali yangi pedagogik g‘oyalar ishlab chiqiladi.</p>
      <p><b>Resurslar:</b> savollar kartasi.</p>
    `
  }
];

function renderTreninglar() {
  const box = document.getElementById("treninglar-list");
  box.innerHTML = "";

  treninglar.forEach((item, index) => {
    box.innerHTML += `
      <button class="sub-btn purple" onclick="openTrening(${index})">
        ${item.title}
      </button>
    `;
  });
}

function openTrening(index) {
  if (!treninglar[index]) return;

  previousPage = "treninglar";
  document.getElementById("detail-title").innerHTML = treninglar[index].title;
  document.getElementById("detail-text").innerHTML = treninglar[index].text;
  openPage("detail");
}

/* =========================
   O‘YINLAR
========================= */
const oyinKategoriyalar = [
  {
    id: "raqamlar",
    title: "4.1 Raqamlarni o‘rgatuvchi o‘yinlar"
  },
  {
    id: "shakllar",
    title: "4.2 Shakllarni o‘rgatuvchi o‘yinlar"
  },
  {
    id: "harflar",
    title: "4.3 Harflarni o‘rgatuvchi o‘yinlar"
  },
  {
    id: "fasllar",
    title: "4.4 Fasl va hafta kunlarini o‘rgatuvchi o‘yinlar"
  },
  {
    id: "kreativ",
    title: "4.5 Aralash mavzudagi kreativ o‘yinlar"
  }
];

const oyinlar = {
  raqamlar: [
    {
      title: "Raqam ovchisi",
      text: `
        <p><b>Ssenariy:</b> xonaga turli joylarga raqam kartochkalari yashiriladi. Tarbiyachi ma’lum bir raqamni aytadi. Bolalar xonani aylanib, aynan shu raqamni topib kelishlari kerak.</p>
        <p><b>Resurslar:</b> raqam kartochkalari, kichik belgilash joylari.</p>
      `
    },
    {
      title: "Sehrli quti",
      text: `
        <p><b>Ssenariy:</b> yopiq quti ichiga turli miqdordagi kichik o‘yinchoqlar solinadi. Bola qutidan bir hovuch oladi, ularni sanaydi va nechta ekanini aytadi.</p>
        <p><b>Resurslar:</b> quti, mayda o‘yinchoqlar, raqam kartalari.</p>
      `
    },
    {
      title: "Raqamli estafeta",
      text: `
        <p><b>Ssenariy:</b> bolalar guruhlarga bo‘linadi. Tarbiyachi raqam aytadi, har bir guruhdan bittadan bola to‘g‘ri raqamni olib keladi.</p>
        <p><b>Resurslar:</b> raqam kartochkalari, ochiq joy.</p>
      `
    },
    {
      title: "Nechta sakrash?",
      text: `
        <p><b>Ssenariy:</b> tarbiyachi raqam aytadi. Bola shu raqamga mos ravishda sakraydi, qarsak chaladi yoki qadam yuradi.</p>
        <p><b>Resurslar:</b> bo‘sh joy.</p>
      `
    },
    {
      title: "Raqamli poyga",
      text: `
        <p><b>Ssenariy:</b> bolalar raqam kartochkalarini to‘g‘ri ketma-ketlikda joylashtiradi.</p>
        <p><b>Resurslar:</b> raqam kartochkalari.</p>
      `
    }
  ],

  shakllar: [
    {
      title: "Shakl ovchisi",
      text: `
        <p><b>Ssenariy:</b> xonaga turli geometrik shakllar yashiriladi. Bolalar aytilgan shaklni topib keladi.</p>
        <p><b>Resurslar:</b> shakl kartochkalari.</p>
      `
    },
    {
      title: "Sehrli konstruktor",
      text: `
        <p><b>Ssenariy:</b> bolalar turli shakllardan uy, mashina yoki quyosh yasaydi.</p>
        <p><b>Resurslar:</b> rangli geometrik shakllar.</p>
      `
    },
    {
      title: "Qaysi biri ortiqcha?",
      text: `
        <p><b>Ssenariy:</b> bola shakllar orasidan ortiqchasini topadi va izohlaydi.</p>
        <p><b>Resurslar:</b> aralash shakl kartochkalari.</p>
      `
    },
    {
      title: "Shaklli yo‘l",
      text: `
        <p><b>Ssenariy:</b> bola doira → kvadrat → uchburchak tartibida shakllar ustidan yuradi.</p>
        <p><b>Resurslar:</b> pol uchun shakl belgilar.</p>
      `
    },
    {
      title: "Atrofdan top",
      text: `
        <p><b>Ssenariy:</b> bolalar xonadan shaklga o‘xshash predmetlarni topadi.</p>
        <p><b>Resurslar:</b> real muhit.</p>
      `
    }
  ],

  harflar: [
    {
      title: "Harf ovchisi",
      text: `
        <p><b>Ssenariy:</b> bolalar yashirilgan harfni topib, u bilan boshlanadigan so‘z aytadi.</p>
        <p><b>Resurslar:</b> harf kartochkalari.</p>
      `
    },
    {
      title: "So‘z yasaymiz",
      text: `
        <p><b>Ssenariy:</b> bolalar harflardan oddiy so‘z tuzadi.</p>
        <p><b>Resurslar:</b> harf kartalari.</p>
      `
    },
    {
      title: "Yo‘qolgan harf",
      text: `
        <p><b>Ssenariy:</b> bola so‘zdagi tushirib qoldirilgan harfni topadi.</p>
        <p><b>Resurslar:</b> yozuv kartalari.</p>
      `
    },
    {
      title: "Harfli estafeta",
      text: `
        <p><b>Ssenariy:</b> guruhlar so‘zni harflar orqali to‘g‘ri tartibda teradi.</p>
        <p><b>Resurslar:</b> harf kartochkalari, stol yoki pol.</p>
      `
    },
    {
      title: "Rasmga mos harf",
      text: `
        <p><b>Ssenariy:</b> bola rasm nomini aytadi va qaysi harf bilan boshlanishini topadi.</p>
        <p><b>Resurslar:</b> rasm kartalari, harf kartalari.</p>
      `
    }
  ],

  fasllar: [
    {
      title: "Faslni top",
      text: `
        <p><b>Ssenariy:</b> bola rasmga qarab faslni topadi va izohlaydi.</p>
        <p><b>Resurslar:</b> fasl rasmlari.</p>
      `
    },
    {
      title: "Faslga mos kiyim",
      text: `
        <p><b>Ssenariy:</b> bola kiyimlarni fasllarga moslab ajratadi.</p>
        <p><b>Resurslar:</b> kiyim rasmlari yoki real buyumlar.</p>
      `
    },
    {
      title: "Hafta zanjiri",
      text: `
        <p><b>Ssenariy:</b> hafta kunlari to‘g‘ri tartibda joylashtiriladi.</p>
        <p><b>Resurslar:</b> hafta kunlari kartochkalari.</p>
      `
    },
    {
      title: "Bugun qaysi kun?",
      text: `
        <p><b>Ssenariy:</b> tarbiyachi “Kecha qaysi kun edi?”, “Ertaga qaysi kun bo‘ladi?” savollarini beradi.</p>
        <p><b>Resurslar:</b> kartochkalar.</p>
      `
    },
    {
      title: "Faslni jonlantir",
      text: `
        <p><b>Ssenariy:</b> bolalar harakat, ovoz yoki sahna orqali faslni ifodalaydi.</p>
        <p><b>Resurslar:</b> oddiy rekvizitlar, ochiq joy.</p>
      `
    }
  ],

  kreativ: [
    {
      title: "Nima bo‘lardi agar…?",
      text: `
        <p><b>Ssenariy:</b> tarbiyachi “Agar…” savollarini beradi. Bolalar erkin javob beradi.</p>
        <p><b>Resurslar:</b> rasmli kartochkalar, mikrofon.</p>
      `
    },
    {
      title: "Ertakni davom ettir",
      text: `
        <p><b>Ssenariy:</b> tarbiyachi ertakni boshlab beradi. Bolalar navbat bilan davom ettiradi.</p>
        <p><b>Resurslar:</b> rasm kartochkalari, kichik buyumlar.</p>
      `
    },
    {
      title: "Buyumga yangi hayot ber",
      text: `
        <p><b>Ssenariy:</b> bolalar oddiy buyumdan noodatiy foydalanish variantlarini aytadi.</p>
        <p><b>Resurslar:</b> stakan, quti, qoshiq.</p>
      `
    },
    {
      title: "Rolga kirib o‘yna",
      text: `
        <p><b>Ssenariy:</b> bolalar rollarni tanlab, vaziyatni hal qiladi.</p>
        <p><b>Resurslar:</b> rol kartochkalari, rekvizitlar.</p>
      `
    },
    {
      title: "Rasmni gapirtiramiz",
      text: `
        <p><b>Ssenariy:</b> bola shakldan rasm chizadi, unga nom beradi va hikoya aytadi.</p>
        <p><b>Resurslar:</b> qog‘oz, rangli qalam, shakl kartalari.</p>
      `
    }
  ]
};

function renderOyinlar() {
  const box = document.getElementById("oyinlar-list");
  box.innerHTML = "";

  oyinKategoriyalar.forEach(item => {
    box.innerHTML += `
      <button class="sub-btn red" onclick="openGameCategory('${item.id}')">
        ${item.title}
      </button>
    `;
  });
}

function openGameCategory(categoryId) {
  previousPage = "oyinlar";

  const category = oyinKategoriyalar.find(item => item.id === categoryId);

  if (!category || !oyinlar[categoryId]) {
    console.error("Bunday o‘yin kategoriyasi topilmadi:", categoryId);
    return;
  }

  document.getElementById("game-category-title").innerHTML = category.title;

  const box = document.getElementById("game-items-list");
  box.innerHTML = "";

  oyinlar[categoryId].forEach((game, index) => {
    box.innerHTML += `
      <button class="sub-btn blue" onclick="openGame('${categoryId}', ${index})">
        ${game.title}
      </button>
    `;
  });

  openPage("game-items");
}

function openGame(categoryId, index) {
  if (!oyinlar[categoryId] || !oyinlar[categoryId][index]) return;

  previousPage = "game-items";

  document.getElementById("detail-title").innerHTML =
    oyinlar[categoryId][index].title;

  document.getElementById("detail-text").innerHTML =
    oyinlar[categoryId][index].text;

  openPage("detail");
}

/* =========================
   VIDEOLAR BO‘LIMI
========================= */
const videolar = [
  {
    title: "Video 1 bo‘limi",
    src: "videos/video1.mp4",
    short: "1-video uchun qisqacha ma’lumot",
    summary: `
      <p><b>Qisqacha mazmun:</b> Bu bo‘limda birinchi video joylashadi.</p>
      <p>Ushbu video mavzu bo‘yicha umumiy tushuncha beradi.</p>
    `
  },
  {
    title: "Video 2 bo‘limi",
    src: "videos/video1.mp4",
    short: "2-video uchun qisqacha ma’lumot",
    summary: `
      <p><b>Qisqacha mazmun:</b> Bu bo‘limda ikkinchi video joylashadi.</p>
      <p>Ushbu video mavzuning keyingi qismini tushuntirish uchun ishlatiladi.</p>
    `
  },
  {
    title: "Video 3 bo‘limi",
    src: "videos/video3.mp4",
    short: "3-video uchun qisqacha ma’lumot",
    summary: `
      <p><b>Qisqacha mazmun:</b> Bu bo‘limda uchinchi video joylashadi.</p>
      <p>Video orqali mavzuga oid qo‘shimcha tushunchalar beriladi.</p>
    `
  },
  {
    title: "Video 4 bo‘limi",
    src: "videos/video4.mp4",
    short: "4-video uchun qisqacha ma’lumot",
    summary: `
      <p><b>Qisqacha mazmun:</b> Bu bo‘limda to‘rtinchi video joylashadi.</p>
      <p>Ushbu video amaliy yoki tushuntiruvchi material sifatida ishlatiladi.</p>
    `
  },
  {
    title: "Video 5 bo‘limi",
    src: "videos/video5.mp4",
    short: "5-video uchun qisqacha ma’lumot",
    summary: `
      <p><b>Qisqacha mazmun:</b> Bu bo‘limda beshinchi video joylashadi.</p>
      <p>Video mavzuni yakunlash yoki mustahkamlash uchun qo‘llaniladi.</p>
    `
  }
];

function renderVideolar() {
  const box = document.getElementById("videolar-list");
  box.innerHTML = "";

  videolar.forEach((video, index) => {
    box.innerHTML += `
      <div class="video-card" onclick="openVideo(${index})">
        <h3>🎬 ${video.title}</h3>
        <p>${video.short}</p>
      </div>
    `;
  });
}

function openVideo(index) {
  if (!videolar[index]) return;

  const video = videolar[index];

  document.getElementById("video-detail-title").innerHTML = video.title;
  document.getElementById("selected-video-source").src = video.src;
  document.getElementById("video-detail-summary").innerHTML = video.summary;

  const player = document.getElementById("selected-video");
  player.load();

  openPage("video-detail");
}
function openPdf(filePath, title) {
  document.getElementById("pdf-title").innerText = title;
  document.getElementById("pdf-frame").src = filePath;
  openPage("pdf-viewer-page");
}