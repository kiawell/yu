const STORAGE_KEY = "kenangan_pencak_silat_v1";

const DEFAULT_EVENT = {
  title: "Kejuaraan IPSI CUP ",
  subtitle:
    "Jejak langkah, keringat di gelanggang, sportivitas antar-perguruan, hingga momen haru di atas podium juara. Semua tersimpan rapi dalam satu ruang kenangan kontingen.",
  location: "GOR Dempo Jakabaring ",
  date: "2025",
  team: "Kontingen Dikapasita Banyuasin",
  totalAthletes: 18,
};

const DEFAULT_MEMORIES = [
  {
    id: "m1",
    title: "Tendangan Sabit Penentu di Detik Terakhir",
    athlete: "Riki Alfiansyah",
    category: "Tanding",
    className: "Kelas D Putra (60–65 kg)",
    medal: "Emas",
    round: "Final",
    date: "2025-12-14",
    story:
      "Babak ketiga berjalan sangat ketat dengan skor imbang. Di 10 detik terakhir, instruksi pelatih dari sudut merah terdengar jelas: tahan jarak dan masuk dengan sabit kanan. Eksekusi bersih menghasilkan poin penentu sekaligus mengunci medali emas pertama kontingen.",
    photoDataUrl: "",
  },
   {
    id: "m1",
    title: "Tendangan Sabit Penentu di Detik Terakhir",
    athlete: "Riki Alfiansyah",
    category: "Tanding",
    className: "Kelas D Putra (60–65 kg)",
    medal: "Emas",
    round: "Final",
    date: "2025-12-14",
    story:
      "Babak ketiga berjalan sangat ketat dengan skor imbang. Di 10 detik terakhir, instruksi pelatih dari sudut merah terdengar jelas: tahan jarak dan masuk dengan sabit kanan. Eksekusi bersih menghasilkan poin penentu sekaligus mengunci medali emas pertama kontingen.",
    photoDataUrl: "",
  }, {
    id: "m1",
    title: "Tendangan Sabit Penentu di Detik Terakhir",
    athlete: "Riki Alfiansyah",
    category: "Tanding",
    className: "Kelas D Putra (60–65 kg)",
    medal: "Emas",
    round: "Final",
    date: "2025-12-14",
    story:
      "Babak ketiga berjalan sangat ketat dengan skor imbang. Di 10 detik terakhir, instruksi pelatih dari sudut merah terdengar jelas: tahan jarak dan masuk dengan sabit kanan. Eksekusi bersih menghasilkan poin penentu sekaligus mengunci medali emas pertama kontingen.",
    photoDataUrl: "",
  },
];

const TIMELINE_ITEMS = [
  {
    time: "11 Des 2025 • Sore",
    title: "Kedatangan Kontingen & Timbang Badan",
    desc: "Registrasi atlet, pengecekan berat badan resmi per kelas tanding, dan technical meeting bersama wasit-juri.",
  },
  {
    time: "12 Des 2025 • Pagi",
    title: "Upacara Pembukaan & Babak Penyisihan",
    desc: "Parade kontingen membuka kejuaraan, dilanjutkan laga penyisihan kategori Tanding serta penampilan awal Regu.",
  },
  {
    time: "13 Des 2025 • Seharian",
    title: "Perempat Final, Semifinal & Kategori Seni",
    desc: "Tensi pertandingan meningkat. Nadia menyumbang emas dari Tunggal Putri dan ganda putra menembus partai final.",
  },
  {
    time: "14 Des 2025 • Puncak",
    title: "Partai Final & Pengalungan Medali",
    desc: "Laga puncak yang menggetarkan GOR Jatidiri, ditutup foto bersama seluruh pesilat, ofisial, dan pelatih di podium.",
  },
];

let memories = loadMemories();
let activeCategory = "Semua";
let activeModalId = null;

function loadMemories() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [...DEFAULT_MEMORIES];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...DEFAULT_MEMORIES];
  } catch {
    return [...DEFAULT_MEMORIES];
  }
}

function deleteMemory(id) {
  memories = memories.filter((m) => m.id !== id);
  saveMemories();
  if (activeModalId === id) closeModal();
  renderAll();
}

function saveMemories() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(memories));
    return true;
  } catch {
    return false;
  }
}

function formatDate(dateStr) {
  if (!dateStr) return "Tanggal tidak dicatat";
  const parsed = new Date(dateStr + "T00:00:00");
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsed);
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text ?? "";
  return div.innerHTML;
}

function createCategorySvg(category, medal) {
  const palette = {
    Tanding: { bg1: "#450a0a", bg2: "#991b1b", accent: "#f59e0b", label: "GELANGGANG TANDING" },
    Tunggal: { bg1: "#1e1b4b", bg2: "#3730a3", accent: "#fbbf24", label: "JURUS TUNGGAL" },
    Ganda: { bg1: "#0f2922", bg2: "#115e59", accent: "#fcd34d", label: "SENI GANDA" },
    Regu: { bg1: "#271a0c", bg2: "#92400e", accent: "#fde68a", label: "SENI REGU" },
    "Momen Kontingen": { bg1: "#1f2937", bg2: "#374151", accent: "#f87171", label: "KONTINGEN" },
  };
  const theme = palette[category] || palette["Momen Kontingen"];
  const medalBadge = medal && medal !== "Tanpa Medali" ? `MEDALI ${medal.toUpperCase()}` : "KENANGAN TIM";

  return `
    <svg viewBox="0 0 600 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(category)}">
      <defs>
        <linearGradient id="g-${escapeHtml(category.replace(/\s+/g, "-"))}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${theme.bg1}" />
          <stop offset="100%" stop-color="${theme.bg2}" />
        </linearGradient>
      </defs>
      <rect width="600" height="320" fill="url(#g-${escapeHtml(category.replace(/\s+/g, "-"))})" />
      <circle cx="485" cy="80" r="95" fill="${theme.accent}" fill-opacity="0.14" />
      <circle cx="110" cy="260" r="120" fill="#ffffff" fill-opacity="0.06" />
      <polygon points="300,72 355,165 300,258 245,165" fill="none" stroke="${theme.accent}" stroke-opacity="0.45" stroke-width="3" />
      <circle cx="300" cy="145" r="22" fill="${theme.accent}" fill-opacity="0.88" />
      <path d="M262 215 Q300 172 338 215" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" />
      <path d="M242 182 L285 162 M358 182 L315 162" stroke="#ffffff" stroke-width="6" stroke-linecap="round" />
      <text x="28" y="286" fill="#ffffff" fill-opacity="0.85" font-family="Segoe UI, sans-serif" font-size="16" font-weight="700" letter-spacing="2">
        ${escapeHtml(theme.label)} • ${escapeHtml(medalBadge)}
      </text>
    </svg>
  `;
}

function renderVisual(item) {
  if (item.photoDataUrl) {
    return `<img src="${item.photoDataUrl}" alt="${escapeHtml(item.title)}" />`;
  }
  return createCategorySvg(item.category, item.medal);
}

function renderEventInfo() {
  document.getElementById("event-title").textContent = DEFAULT_EVENT.title;
  document.getElementById("event-subtitle").textContent = DEFAULT_EVENT.subtitle;
  document.getElementById("event-location").textContent = DEFAULT_EVENT.location;
  document.getElementById("event-date").textContent = DEFAULT_EVENT.date;
  document.getElementById("event-team").textContent = DEFAULT_EVENT.team;
}

function renderStats() {
  const gold = memories.filter((m) => m.medal === "Emas").length;
  const silver = memories.filter((m) => m.medal === "Perak").length;
  const bronze = memories.filter((m) => m.medal === "Perunggu").length;

  document.getElementById("count-gold").textContent = gold;
  document.getElementById("count-silver").textContent = silver;
  document.getElementById("count-bronze").textContent = bronze;
  document.getElementById("count-athletes").textContent = `${DEFAULT_EVENT.totalAthletes} Atlet`;
  document.getElementById("count-memories").textContent = `${memories.length} Kenangan`;
}

function renderMemories() {
  const grid = document.getElementById("memory-grid");
  const emptyState = document.getElementById("empty-state");
  const keyword = document.getElementById("search-input").value.trim().toLowerCase();

  const filtered = memories.filter((item) => {
    const matchesCategory = activeCategory === "Semua" || item.category === activeCategory;
    const haystack = `${item.title} ${item.athlete} ${item.className} ${item.story}`.toLowerCase();
    const matchesQuery = !keyword || haystack.includes(keyword);
    return matchesCategory && matchesQuery;
  });

  if (!filtered.length) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  grid.innerHTML = filtered
    .map((item) => {
      const medalTag =
        item.medal && item.medal !== "Tanpa Medali"
          ? `<span class="tag tag-${escapeHtml(item.medal)}">🏅 ${escapeHtml(item.medal)}</span>`
          : `<span class="tag">✨ Momen</span>`;

      return `
        <article class="memory-card" data-id="${escapeHtml(item.id)}" tabindex="0" role="button">
          <div class="memory-cover">
            ${renderVisual(item)}
            <div class="memory-pill-group">
              <span class="tag">${escapeHtml(item.category)}</span>
              ${medalTag}
            </div>
          </div>
          <div class="memory-content">
            <h3>${escapeHtml(item.title)}</h3>
            <div class="memory-athlete">${escapeHtml(item.athlete)} • ${escapeHtml(item.className || "Kontingen")}</div>
            <p class="memory-excerpt">${escapeHtml(item.story)}</p>
            <div class="memory-meta-foot">
              <span>${escapeHtml(formatDate(item.date))}</span>
              <div class="card-actions">
                <button
                  class="card-delete-btn"
                  type="button"
                  data-delete-id="${escapeHtml(item.id)}"
                  aria-label="Hapus kenangan ${escapeHtml(item.title)}"
                >
                  Hapus
                </button>
                <span class="card-read-more">Detail →</span>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderMedalTable() {
  const tbody = document.getElementById("medal-table-body");
  const filterValue = document.getElementById("medal-select").value;

  const medalRows = memories.filter((m) => {
    const hasMedal = ["Emas", "Perak", "Perunggu"].includes(m.medal);
    if (!hasMedal) return false;
    return filterValue === "Semua" || m.medal === filterValue;
  });

  if (!medalRows.length) {
    tbody.innerHTML = `<tr><td colspan="5">Belum ada data peraih medali pada filter ini.</td></tr>`;
    return;
  }

  const iconMap = { Emas: "🥇", Perak: "🥈", Perunggu: "🥉" };

  tbody.innerHTML = medalRows
    .map(
      (row) => `
      <tr>
        <td><strong>${escapeHtml(row.athlete)}</strong></td>
        <td>${escapeHtml(row.category)}</td>
        <td>${escapeHtml(row.className || "-")}</td>
        <td>${escapeHtml(row.round || "Kejuaraan")}</td>
        <td>${iconMap[row.medal] || ""} ${escapeHtml(row.medal)}</td>
      </tr>
    `
    )
    .join("");
}

function renderTimeline() {
  const container = document.getElementById("timeline-list");
  container.innerHTML = TIMELINE_ITEMS.map(
    (item) => `
      <article class="timeline-item">
        <div class="timeline-time">${escapeHtml(item.time)}</div>
        <div class="timeline-body">
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.desc)}</p>
        </div>
      </article>
    `
  ).join("");
}

function openModal(id) {
  const item = memories.find((m) => m.id === id);
  if (!item) return;

  activeModalId = id;
  document.getElementById("modal-visual").innerHTML = renderVisual(item);

  const tags = [
    `<span class="tag">${escapeHtml(item.category)}</span>`,
    item.medal && item.medal !== "Tanpa Medali"
      ? `<span class="tag tag-${escapeHtml(item.medal)}">Medali ${escapeHtml(item.medal)}</span>`
      : `<span class="tag">Momen Kebersamaan</span>`,
  ];
  document.getElementById("modal-tags").innerHTML = tags.join("");
  document.getElementById("modal-title").textContent = item.title;
  document.getElementById("modal-subtitle").textContent = `${item.athlete} — ${item.className || "Kontingen"}`;
  document.getElementById("modal-story").textContent = item.story;
  document.getElementById("modal-date").textContent = formatDate(item.date);

  document.getElementById("memory-modal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  activeModalId = null;
  document.getElementById("memory-modal").classList.add("hidden");
  document.body.style.overflow = "";
}

function readPhotoAsDataUrl(file) {
  return new Promise((resolve) => {
    if (!file) {
      resolve("");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : "");
    reader.onerror = () => resolve("");
    reader.readAsDataURL(file);
  });
}

function bindEvents() {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.category;
      renderMemories();
    });
  });

  document.getElementById("search-input").addEventListener("input", renderMemories);
  document.getElementById("medal-select").addEventListener("change", renderMedalTable);

  const grid = document.getElementById("memory-grid");
  grid.addEventListener("click", (event) => {
    const deleteBtn = event.target.closest("[data-delete-id]");
    if (deleteBtn) {
      event.stopPropagation();
      if (deleteBtn.dataset.confirm === "true") {
        deleteMemory(deleteBtn.dataset.deleteId);
      } else {
        deleteBtn.dataset.confirm = "true";
        deleteBtn.textContent = "Yakin Hapus?";
        deleteBtn.classList.add("confirming");
        setTimeout(() => {
          if (deleteBtn.isConnected) {
            delete deleteBtn.dataset.confirm;
            deleteBtn.textContent = "Hapus";
            deleteBtn.classList.remove("confirming");
          }
        }, 3000);
      }
      return;
    }

    const card = event.target.closest(".memory-card");
    if (card) openModal(card.dataset.id);
  });

  grid.addEventListener("keydown", (event) => {
    if (event.target.closest("[data-delete-id]")) return;
    if (event.key === "Enter" || event.key === " ") {
      const card = event.target.closest(".memory-card");
      if (card) {
        event.preventDefault();
        openModal(card.dataset.id);
      }
    }
  });

  document.getElementById("modal-close").addEventListener("click", closeModal);
  document.getElementById("modal-backdrop").addEventListener("click", closeModal);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && activeModalId) closeModal();
  });

  document.getElementById("modal-delete").addEventListener("click", () => {
    if (!activeModalId) return;
    deleteMemory(activeModalId);
  });

  document.getElementById("memory-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const feedback = document.getElementById("form-feedback");
    const photoFile = document.getElementById("input-photo").files[0];
    const photoDataUrl = await readPhotoAsDataUrl(photoFile);

    const newMemory = {
      id: `m-${Date.now()}`,
      title: document.getElementById("input-title").value.trim(),
      athlete: document.getElementById("input-athlete").value.trim(),
      category: document.getElementById("input-category").value,
      className: document.getElementById("input-class").value.trim() || "Kelas Umum",
      medal: document.getElementById("input-medal").value,
      round: "Kejuaraan",
      date: document.getElementById("input-date").value || new Date().toISOString().slice(0, 10),
      story: document.getElementById("input-story").value.trim(),
      photoDataUrl,
    };

    memories.unshift(newMemory);
    const saved = saveMemories();
    renderAll();
    event.target.reset();

    const statusText = saved
      ? "Kenangan berhasil ditambahkan!"
      : "Kenangan ditambahkan di sesi ini (ukuran foto terlalu besar untuk localStorage).";
    feedback.innerHTML = `
      <span class="feedback-row">
        <span>${escapeHtml(statusText)}</span>
        <button type="button" class="btn-inline-delete" id="undo-added-btn">Hapus kenangan ini</button>
      </span>
    `;
    document.getElementById("undo-added-btn").addEventListener("click", () => {
      deleteMemory(newMemory.id);
      feedback.textContent = "Kenangan yang baru ditambahkan sudah dihapus. Kenangan sebelumnya tetap aman.";
    });
  });

  document.getElementById("reset-demo-btn").addEventListener("click", () => {
    memories = [...DEFAULT_MEMORIES];
    saveMemories();
    renderAll();
    document.getElementById("form-feedback").textContent = "Data contoh berhasil dikembalikan.";
  });
}

function renderAll() {
  renderStats();
  renderMemories();
  renderMedalTable();
}

renderEventInfo();
renderTimeline();
renderAll();
bindEvents();
