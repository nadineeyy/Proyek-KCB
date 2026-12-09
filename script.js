const coffeeMenus = [
  {
    code: "K1",
    name: "Latte",
    temps: ["Iced", "Hot"],
    hasFruit: false,
    sweetenerType: "none",
    composition: "Espresso with art steamed milk (Ice 1:5 | Hot 1:8,5)",
    weights: [0.50, 0.20, 0.10, 1.00, 0.20, 0.00, 0.80, 0.50],
    explanation: "Cocok bagi pencinta kopi susu klasik yang tidak manis; meskipun diberi pemanis ringan, karakter kopinya tetap terasa slightly strong dan tidak tertutup rasa manis."
  },
  {
    code: "K2",
    name: "Cappuccino",
    temps: ["Iced", "Hot"],
    hasFruit: false,
    sweetenerType: "none",
    composition: "Espresso with bold foam steamed milk (Ice 1:4 | Hot 1:6)",
    weights: [0.70, 0.10, 0.20, 0.80, 0.10, 0.00, 0.60, 0.70],
    explanation: "Ideal untuk penikmat kopi susu dengan rasa kopi yang lebih strong, bold foam yang lembut, dan tanpa rasa manis."
  },
  {
    code: "K3",
    name: "Dirty Latte",
    temps: ["Iced"],
    hasFruit: false,
    sweetenerType: "none",
    composition: "Double Ristretto with Cold Creamy Milk",
    weights: [0.80, 0.50, 0.90, 1.00, 1.00, 1.00, 0.50, 1.00],
    explanation: "Dirancang untuk pencinta rasa kopi intens dari Double Ristretto yang berpadu dengan susu dingin yang sangat creamy dan kaya tekstur."
  },
  {
    code: "K4",
    name: "Yasa Latte",
    temps: ["Iced"],
    hasFruit: false,
    sweetenerType: "gula_aren",
    composition: "Espresso, brown sugar, creamy milk",
    weights: [0.30, 0.70, 0.70, 0.80, 0.80, 0.20, 0.80, 0.70],
    explanation: "Kopi susu creamy signature yang seimbang antara pahit kopi, manis alami gula aren (tanpa simple syrup), dan kelembutan susu."
  },
  {
    code: "K5",
    name: "Spanish Latte",
    temps: ["Iced"],
    hasFruit: false,
    sweetenerType: "dolce",
    composition: "Espresso, dolce, creamy milk",
    weights: [0.40, 0.60, 0.80, 0.70, 0.60, 0.10, 0.80, 0.90],
    explanation: "Pilihan tepat untuk pencinta kopi susu klasik yang kental dan sangat creamy dengan rasa manis lembut dari susu kental manis (dolce)."
  },
  {
    code: "K6",
    name: "Salted Caramel Latte",
    temps: ["Iced"],
    hasFruit: false,
    sweetenerType: "salted_caramel",
    composition: "Espresso, salted caramel, creamy milk, topped with creamy espresso",
    weights: [0.25, 0.80, 0.80, 0.50, 0.50, 0.40, 0.70, 0.90],
    explanation: "Menghadirkan perpaduan kopi susu manis dan creamy dengan sentuhan gurih dari sirup salted caramel serta topping creamy espresso."
  },
  {
    code: "K7",
    name: "Earl Grey Latte",
    temps: ["Iced"],
    hasFruit: false,
    sweetenerType: "earl_grey",
    composition: "Espresso, homemade earl grey syrup, creamy milk, topped with creamy espresso",
    weights: [0.30, 0.60, 0.60, 0.80, 0.80, 0.80, 0.80, 0.70],
    explanation: "Kopi susu creamy yang tidak terlalu manis dengan aroma teh bergamot Earl Grey yang aromatik dan keseimbangan rasa kopi-teh yang unik."
  },
  {
    code: "K8",
    name: "Popcorn Latte",
    temps: ["Iced"],
    hasFruit: false,
    sweetenerType: "popcorn",
    composition: "Espresso, popcorn syrup, creamy milk, topped with popcorn",
    weights: [0.20, 0.85, 0.80, 0.30, 0.30, 0.60, 0.50, 0.95],
    explanation: "Varian paling creamy dan manis dengan sensasi aroma popcorn karamel cokelat dan rasa kopi yang lembut."
  },
  {
    code: "K9",
    name: "Pistachio Latte",
    temps: ["Iced"],
    hasFruit: false,
    sweetenerType: "pistachio",
    composition: "Espresso, pistachio, creamy milk",
    weights: [0.30, 0.60, 0.60, 0.50, 0.50, 0.70, 0.80, 0.70],
    explanation: "Kopi susu creamy yang simpel namun berkarakter dengan cita rasa manis gurih kacang pistachio."
  },
  {
    code: "K10",
    name: "Berry Latte",
    temps: ["Iced"],
    hasFruit: true,
    sweetenerType: "strawberry",
    composition: "Espresso, homemade strawberry jam, creamy milk, topped with creamy strawberry",
    weights: [0.20, 0.80, 0.50, 0.40, 0.40, 0.50, 0.60, 0.50],
    explanation: "Varian kopi susu unik dengan selai stroberi buatan sendiri yang memberikan kesegaran rasa manis fruity."
  }
];

// CF Pakar untuk indikator ke-9 (Kesesuaian Pemanis Tambahan), sesuai tabel CF Pakar di PPT.
// K1-K3 (sweetenerType "none") tidak punya baris pemanis; K8 bernilai 0 sehingga tidak berkontribusi.
const sweetenerExpertCF = {
  gula_aren: 1.00,      // K4  Yasa Latte
  dolce: 0.60,          // K5  Spanish Latte
  salted_caramel: 0.70, // K6  Salted Caramel Latte
  earl_grey: 0.90,      // K7  Earl Grey Latte
  popcorn: 0.00,        // K8  Popcorn Latte
  pistachio: 0.70,      // K9  Pistachio Latte
  strawberry: 1.00      // K10 Berry Latte
};

// =====  DATA PERTANYAAN KUESIONER PREFERENSI  =====
const indicatorNames = [
  "1. Dominasi Rasa Kopi",
  "2. Tingkat Kemanisan (General)",
  "3. Kekentalan Tekstur",
  "4. Keseimbangan Rasio Kopi dan Susu",
  "5. Keseimbangan Rasio Pahit dan Manis",
  "6. Variasi Rasa Unik",
  "7. Dominansi Susu",
  "8. Tingkat Creamy"
];

const questions = [
  {
    id: 1,
    code: "P1",
    type: "fc_temp",
    title: "Suhu penyajian mana yang Anda inginkan?",
    options: [
      { text: "Dingin (Iced)", value: "Iced" },
      { text: "Panas (Hot)", value: "Hot" }
    ]
  },
  {
    id: 2,
    code: "P2",
    type: "fc_fruit",
    title: "Apakah kamu menghindari minuman kopi yang memiliki campuran rasa buah?",
    options: [
      { text: "Ya, saya menghindari campuran rasa buah", value: "avoid_fruit" }, //Eliminasi Berry Latte
      { text: "Tidak, saya terbuka dengan variasi rasa buah", value: "allow_fruit" }
    ]
  },
  {
    id: 3,
    code: "P3",
    type: "cf_ind",
    weightIdx: 0,
    title: "Seberapa kamu menyukai rasa kopi yang terasa di minuman kamu?",
    options: [
      { text: "Sangat Suka", cf: 1.0 },
      { text: "Cukup Suka", cf: 0.5 },
      { text: "Tidak Suka", cf: 0.0 }
    ]
  },
  {
    id: 4,
    code: "P4",
    type: "cf_ind",
    weightIdx: 1,
    title: "Seberapa kamu menyukai rasa manis di minuman kamu?",
    options: [
      { text: "Sangat Suka", cf: 1.0 },
      { text: "Cukup Suka", cf: 0.5 },
      { text: "Tidak Suka", cf: 0.0 }
    ]
  },
  {
    id: 5,
    code: "P5",
    type: "cf_sweetener_general",
    title: "Apakah kamu menyukai pemanis tambahan di minuman kamu?",
    options: [
      { text: "Sangat Suka (Sirup/Gula Aren/Kental Manis)", cf: 1.0 },
      { text: "Cukup Suka (Sedikit manis saja)", cf: 0.5 },
      { text: "Tidak Suka (Tanpa pemanis tambahan)", cf: 0.0 }
    ]
  },
  {
    id: 6,
    code: "P6",
    type: "cf_sweetener_matrix",
    title: "Seberapa suka kamu dengan pemanis tambahan di bawah ini?",
    subItems: [
      { key: "gula_aren", label: "Gula Aren / Brown Sugar" }, //Yasa Latte
      { key: "dolce", label: "Dolce / Susu Kental Manis" }, //Spanish Latte
      { key: "salted_caramel", label: "Sirup Salted Caramel" }, //Salted Caramel Latte
      { key: "earl_grey", label: "Sirup Earl Grey" }, //Earl Grey Latte
      { key: "popcorn", label: "Sirup Popcorn" }, //Popcorn Latte
      { key: "pistachio", label: "Sirup Pistachio" }, //Pistachio Latte
      { key: "strawberry", label: "Selai Stroberi / Berry Jam" } //Berry Latte
    ]
  },
  {
    id: 7,
    code: "P7",
    type: "cf_ind",
    weightIdx: 6,
    title: "Seberapa kamu menyukai kopi susu yang lembut dengan dominansi susu dan rasa manis setelah diminum?",
    options: [
      { text: "Sangat Suka", cf: 1.0 },
      { text: "Cukup Suka", cf: 0.5 },
      { text: "Tidak Suka", cf: 0.0 }
    ]
  },
  {
    id: 8,
    code: "P8",
    type: "cf_ind",
    weightIdx: 2,
    title: "Seberapa kamu menyukai tekstur kopi susu yang kental?",
    options: [
      { text: "Sangat Suka", cf: 1.0 },
      { text: "Cukup Suka", cf: 0.5 },
      { text: "Tidak Suka", cf: 0.0 }
    ]
  },
  {
    id: 9,
    code: "P9",
    type: "cf_ind",
    weightIdx: 7,
    title: "Seberapa kamu menyukai kopi susu yang creamy?",
    options: [
      { text: "Sangat Suka", cf: 1.0 },
      { text: "Cukup Suka", cf: 0.5 },
      { text: "Tidak Suka", cf: 0.0 }
    ]
  },
  {
    id: 10,
    code: "P10",
    type: "cf_ind",
    weightIdx: 3,
    title: "Seberapa kamu menyukai kopi susu dengan rasa kopi dan susu yang sama-sama terasa?",
    options: [
      { text: "Sangat Suka", cf: 1.0 },
      { text: "Cukup Suka", cf: 0.5 },
      { text: "Tidak Suka", cf: 0.0 }
    ]
  },
  {
    id: 11,
    code: "P11",
    type: "cf_ind",
    weightIdx: 4,
    title: "Seberapa kamu menyukai kopi susu dengan rasa manis dan pahit yang balance?",
    options: [
      { text: "Sangat Suka", cf: 1.0 },
      { text: "Cukup Suka", cf: 0.5 },
      { text: "Tidak Suka", cf: 0.0 }
    ]
  },
  {
    id: 12,
    code: "P12",
    type: "cf_ind",
    weightIdx: 5,
    title: "Seberapa kamu menyukai varian kopi susu yang unik atau tidak biasa?",
    options: [
      { text: "Sangat Suka", cf: 1.0 },
      { text: "Cukup Suka", cf: 0.5 },
      { text: "Tidak Suka", cf: 0.0 }
    ]
  }
];

// ===== STATE & ELEMEN DOM =====
let currentQuestionIndex = 0;
let userName = "";
let answers = new Array(questions.length).fill(null);

const homepage = document.getElementById("homepage");
const questionnaire = document.getElementById("questionnaire");
const resultsPage = document.getElementById("resultsPage");

const userNameInput = document.getElementById("userName");
const startBtn = document.getElementById("startBtn");
const questionNumber = document.getElementById("questionNumber");
const questionCategory = document.getElementById("questionCategory");
const questionTitle = document.getElementById("questionTitle");
const questionOptions = document.getElementById("questionOptions");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const progressFill = document.getElementById("progressFill");

const resultUserName = document.getElementById("resultUserName");
const filterSummary = document.getElementById("filterSummary");
const topThreeContainer = document.getElementById("topThreeContainer");
const topThreeTitle = document.getElementById("topThreeTitle");
const recommendationContent = document.getElementById("recommendationContent");
const cfCalculationTable = document.getElementById("cfCalculationTable");
const restartBtn = document.getElementById("restartBtn");
const printBtn = document.getElementById("printBtn");

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalMessage = document.getElementById("modalMessage");
const modalBtn = document.getElementById("modalBtn");
const closeModal = document.querySelector(".close");

// ===== EVENT LISTENERS =====
document.addEventListener("DOMContentLoaded", () => {
  startBtn.addEventListener("click", handleStart);
  prevBtn.addEventListener("click", handlePrevious);
  nextBtn.addEventListener("click", handleNext);
  restartBtn.addEventListener("click", handleRestart);
  printBtn.addEventListener("click", () => window.print());

  modalBtn.addEventListener("click", closeModalPopup);
  closeModal.addEventListener("click", closeModalPopup);
  window.addEventListener("click", (e) => {
    if (e.target === modal) closeModalPopup();
  });

  userNameInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") handleStart();
  });
});

function showModal(title, message, callback = null) {
  modalTitle.textContent = title;
  modalMessage.textContent = message;
  modal.classList.add("active");
  modalBtn.onclick = () => {
    closeModalPopup();
    if (callback) callback();
  };
}

function closeModalPopup() {
  modal.classList.remove("active");
}

// ===== NAVIGASI & RENDER PERTANYAAN =====
function handleStart() {
  const name = userNameInput.value.trim();
  if (!name) {
    showModal("Perhatian", "Silakan masukkan nama Anda terlebih dahulu.");
    return;
  }
  userName = name;
  homepage.classList.remove("active");
  questionnaire.classList.add("active");
  loadQuestion(0);
}

function loadQuestion(index) {
  currentQuestionIndex = index;
  const q = questions[index];

  questionNumber.textContent = `${q.code} • Pertanyaan ${index + 1} dari ${questions.length}`;
  questionCategory.textContent = q.category;
  questionTitle.textContent = q.title;

  const progress = ((index + 1) / questions.length) * 100;
  progressFill.style.width = `${progress}%`;

  questionOptions.innerHTML = "";

  if (q.type === "cf_sweetener_matrix") {
    const savedMatrix = answers[index] || {};
    q.subItems.forEach((sub) => {
      const row = document.createElement("div");
      row.style.cssText = "padding: 12px 14px; border: 1.5px solid #e4d7cc; border-radius: 10px; background: #fff;";
      row.innerHTML = `
        <div style="font-weight: 600; font-size: 0.93rem; margin-bottom: 8px; color: #2b211a;">${sub.label}</div>
        <div style="display: flex; gap: 14px; flex-wrap: wrap; font-size: 0.88rem;">
          <label style="cursor:pointer;"><input type="radio" name="sub_${sub.key}" value="1.0" ${savedMatrix[sub.key] === 1.0 ? "checked" : ""}> Sangat Suka (1.0)</label>
          <label style="cursor:pointer;"><input type="radio" name="sub_${sub.key}" value="0.5" ${savedMatrix[sub.key] === 0.5 ? "checked" : ""}> Cukup Suka (0.5)</label>
          <label style="cursor:pointer;"><input type="radio" name="sub_${sub.key}" value="0.0" ${savedMatrix[sub.key] === 0.0 ? "checked" : ""}> Tidak Suka (0.0)</label>
        </div>
      `;
      questionOptions.appendChild(row);
    });
  } else {
    q.options.forEach((opt, optIdx) => {
      const label = document.createElement("label");
      label.className = "choice-option";

      const input = document.createElement("input");
      input.type = "radio";
      input.name = "answer";
      input.value = optIdx;

      if (answers[index] === optIdx) {
        input.checked = true;
      }

      const span = document.createElement("span");
      span.className = "option-text";
      span.textContent = opt.text;

      label.appendChild(input);
      label.appendChild(span);
      questionOptions.appendChild(label);
    });
  }

  prevBtn.disabled = index === 0;
  prevBtn.style.opacity = index === 0 ? "0.5" : "1";
  nextBtn.textContent = index === questions.length - 1 ? "Selesai" : "Selanjutnya";
}

function saveCurrentAnswer() {
  const q = questions[currentQuestionIndex];
  if (q.type === "cf_sweetener_matrix") {
    const matrixResult = {};
    let allAnswered = true;
    q.subItems.forEach((sub) => {
      const checked = document.querySelector(`input[name="sub_${sub.key}"]:checked`);
      if (checked) {
        matrixResult[sub.key] = parseFloat(checked.value);
      } else {
        allAnswered = false;
      }
    });
    if (allAnswered) {
      answers[currentQuestionIndex] = matrixResult;
    }
  } else {
    const selected = document.querySelector('input[name="answer"]:checked');
    if (selected) {
      answers[currentQuestionIndex] = parseInt(selected.value, 10);
    }
  }
}

function handlePrevious() {
  saveCurrentAnswer();
  if (currentQuestionIndex > 0) {
    loadQuestion(currentQuestionIndex - 1);
  }
}

function handleNext() {
  saveCurrentAnswer();
  if (answers[currentQuestionIndex] === null) {
    showModal("Perhatian", "Mohon lengkapi semua pilihan jawaban pada halaman ini sebelum melanjutkan.");
    return;
  }

  if (currentQuestionIndex < questions.length - 1) {
    loadQuestion(currentQuestionIndex + 1);
  } else {
    calculateAndShowResults();
  }
}

function handleRestart() {
  currentQuestionIndex = 0;
  answers = new Array(questions.length).fill(null);
  userNameInput.value = "";
  resultsPage.classList.remove("active");
  questionnaire.classList.remove("active");
  homepage.classList.add("active");
}

// ===== FORWARD CHAINING  & CERTAINTY FACTOR =====
function calculateAndShowResults() {
  const selectedTemp = questions[0].options[answers[0]].value;
  const fruitPref = questions[1].options[answers[1]].value;

  const filteredMenus = coffeeMenus.filter((menu) => {
    const passTemp = menu.temps.includes(selectedTemp);
    const passFruit = fruitPref === "avoid_fruit" ? !menu.hasFruit : true;
    return passTemp && passFruit;
  });

  const userCF8 = new Array(8).fill(0);
  questions.forEach((q, idx) => {
    if (q.type === "cf_ind") {
      userCF8[q.weightIdx] = q.options[answers[idx]].cf;
    }
  });

  // P5 (pemanis tambahan secara umum) tetap dicatat, tetapi tidak masuk perhitungan CF
  // karena pada perhitungan manual yang dipakai hanya nilai varian spesifik dari P6.
  const sweetenerMatrix = answers[5];

  const evaluatedMenus = filteredMenus.map((menu) => {
    const parallelList = [];
    const combineSteps = [];

    for (let j = 0; j < 8; j++) {
      const cfPar = Number((userCF8[j] * menu.weights[j]).toFixed(6));
      parallelList.push({
        label: indicatorNames[j],
        cfUser: userCF8[j],
        cfPakar: menu.weights[j],
        cfParallel: cfPar
      });
    }

    // Indikator 9: Kesesuaian Pemanis.
    // CF User = nilai varian perasa pada P6, CF Pakar = nilai per menu (sweetenerExpertCF).
    // Menu tanpa pemanis (K1-K3) dan K8 (CF Pakar 0) tidak punya baris ini.
    const cfSweetenerPakar = sweetenerExpertCF[menu.sweetenerType] ?? 0.0;
    if (cfSweetenerPakar > 0) {
      const cfSweetenerUser = sweetenerMatrix[menu.sweetenerType] ?? 0.0;
      parallelList.push({
        label: "9. Kesesuaian Pemanis (P6)",
        cfUser: cfSweetenerUser,
        cfPakar: cfSweetenerPakar,
        cfParallel: Number((cfSweetenerUser * cfSweetenerPakar).toFixed(6))
      });
    }

    let cfCombine = parallelList[0].cfParallel;
    for (let j = 1; j < parallelList.length; j++) {
      const prev = cfCombine;
      const next = parallelList[j].cfParallel;
      cfCombine = prev + next * (1 - prev);
      combineSteps.push({
        step: `CF_Komb${j}`,
        value: cfCombine
      });
    }

    return {
      ...menu,
      parallelList,
      combineSteps,
      finalCF: cfCombine,
      // dibulatkan dari 6 desimal (sama seperti perhitungan manual) agar 0.940850 tampil 94.09%, bukan 94.08%
      percentage: (Math.round(Math.round(cfCombine * 1e6) / 100) / 100).toFixed(2)
    };
  });

  evaluatedMenus.sort((a, b) => b.finalCF - a.finalCF);
  // Menu dengan CF akhir 0 berarti tidak ada satu pun bukti kesukaan yang cocok,
  // jadi tidak boleh ikut direkomendasikan (kalau tidak, urutannya hanya mengikuti urutan K1, K2, K3...).
  const topMenus = evaluatedMenus.filter((m) => m.finalCF > 0).slice(0, 3);

  renderResults(selectedTemp, fruitPref, filteredMenus.length, userCF8, topMenus);
}

// ===== RENDER HALAMAN HASIL =====
function renderResults(temp, fruitPref, passedCount, userCF8, topMenus) {
  questionnaire.classList.remove("active");
  resultsPage.classList.add("active");

  resultUserName.textContent = userName;
  const fruitText = fruitPref === "avoid_fruit" ? "Tanpa Rasa Buah" : "Semua Varian Rasa";
  filterSummary.textContent = `${temp} • ${fruitText} `;

  // Kasus: semua jawaban "Tidak Suka" (CF User = 0 semua) -> belum ada menu yang bisa direkomendasikan
  if (topMenus.length === 0) {
    if (topThreeTitle) topThreeTitle.textContent = "Belum Ada Rekomendasi";
    topThreeContainer.innerHTML = `
      <div class="menu-result-item">
        <div class="menu-rank-title">Preferensi Anda belum cukup untuk menentukan menu</div>
        <div class="menu-meta" style="margin-top:8px; margin-bottom:0;">
          Semua jawaban Anda bernilai <strong>Tidak Suka</strong> (CF = 0), sehingga tidak ada menu
          yang memiliki tingkat keyakinan di atas 0%.
        </div>
      </div>`;
    recommendationContent.innerHTML = `
      <p>Sistem pakar menghitung kecocokan dari <strong>kesukaan</strong> Anda terhadap karakter rasa.
      Jika semua karakter dijawab <em>Tidak Suka</em>, tidak ada bukti yang bisa dikombinasikan.</p>
      <ul>
        <li>Klik <strong>Ulangi Tes</strong>, lalu pilih minimal satu karakter rasa dengan jawaban
        <em>Cukup Suka</em> atau <em>Sangat Suka</em>.</li>
        ${temp === "Hot" ? "<li>Untuk penyajian panas hanya tersedia Latte dan Cappuccino, coba juga pilih Iced agar pilihan menu lebih banyak.</li>" : ""}
      </ul>`;
    cfCalculationTable.innerHTML = `<p><strong>Vektor CF User 8 Indikator Utama:</strong> [${userCF8.join(", ")}]</p>
      <p style="margin-top:8px;">Semua CF Paralel bernilai 0, sehingga CF Combine seluruh menu = 0.</p>`;
    return;
  }

  if (topThreeTitle) {
  topThreeTitle.textContent = `Top ${topMenus.length} Menu Kopi Terbaik:`;
  }  
  topThreeContainer.innerHTML = "";
  topMenus.forEach((menu, idx) => {
    const rank = idx + 1;
    const item = document.createElement("div");
    item.className = `menu-result-item ${rank === 1 ? "rank-1" : ""}`;
    item.innerHTML = `
      <div class="menu-result-top">
        <span class="menu-rank-title">#${rank} ${menu.name}</span> 
        <span class="menu-cf-badge">${menu.percentage}%</span>
      </div>
      <div class="menu-meta">
        Komposisi: ${menu.composition}
      </div>
      <div class="cf-bar-container">
        <div class="cf-bar" style="width: 0%" data-target="${menu.percentage}%"></div>
      </div>
    `;
    topThreeContainer.appendChild(item);
  });

  setTimeout(() => {
    document.querySelectorAll(".cf-bar").forEach((bar) => {
      bar.style.width = bar.getAttribute("data-target");
    });
  }, 100);

  if (topMenus.length > 0) {
    const best = topMenus[0];
    let html = `
      <p>
        Menu kopi susu yang paling ideal untuk Anda adalah <strong>${best.name} </strong>
        dengan tingkat kesesuaian <strong>${best.percentage}%</strong>.
      </p>
      <p style="margin-top: 8px;">${best.explanation}</p>
      <ul>
    `;

    if (topMenus[1]) {
      html += `<li><strong>Rekomendasi Peringkat 2:</strong> <em>${topMenus[1].name} </em> dengan skor <strong>${topMenus[1].percentage}%</strong>.</li>`;
    }
    if (topMenus[2]) {
      html += `<li><strong>Rekomendasi Peringkat 3:</strong> <em>${topMenus[2].name} </em> dengan skor <strong>${topMenus[2].percentage}%</strong>.</li>`;
    }
    html += `</ul>`;
    if (temp === "Hot") {
    html += `<p style="margin-top: 8px;"><em>Catatan: untuk penyajian panas, hanya tersedia 2 menu (Latte dan Cappuccino).</em></p>`;
    }
    recommendationContent.innerHTML = html;
  }

  let mathHtml = `<p style="margin-bottom:10px;"><strong>Vektor CF User 8 Indikator Utama:</strong> [${userCF8.join(", ")}]</p>`;
  topMenus.forEach((menu, idx) => {
    mathHtml += `
      <h4 style="margin: 12px 0 6px;">Peringkat ${idx + 1}: ${menu.name} (${menu.code}) — CF Akhir: ${menu.finalCF.toFixed(6)} (${menu.percentage}%)</h4>
      <table class="cf-table">
        <thead>
          <tr>
            <th>Indikator</th>
            <th>CF User</th>
            <th>CF Pakar</th>
            <th>CF Paralel</th>
            <th>Iterasi CF Combine</th>
          </tr>
        </thead>
        <tbody>
    `;

    menu.parallelList.forEach((row, rIdx) => {
      const combText = rIdx === 0
        ? `Awal = ${row.cfParallel.toFixed(4)}`
        : `${menu.combineSteps[rIdx - 1].step} = ${menu.combineSteps[rIdx - 1].value.toFixed(6)}`;

      mathHtml += `
        <tr>
          <td>${row.label}</td>
          <td>${row.cfUser}</td>
          <td>${row.cfPakar.toFixed(2)}</td>
          <td>${row.cfParallel.toFixed(4)}</td>
          <td>${combText}</td>
        </tr>
      `;
    });

    mathHtml += `</tbody></table>`;
  });

  cfCalculationTable.innerHTML = mathHtml;
}
