const ICONS = {
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><path d="M5 3h3l2 5-2 1a12 12 0 0 0 6 6l1-2 5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="currentColor" class="h-4 w-4" aria-hidden="true"><path d="m12 17.3-6.2 3.3 1.2-6.9L2 8.8l7-1L12 1.5l3 6.3 7 1-5 4.9 1.2 6.9z"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><path d="M16 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1"/><circle cx="9" cy="7" r="3.2"/><path d="M22 19v-1a4 4 0 0 0-3-3.9M16 4.1a3.2 3.2 0 0 1 0 5.8"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><path d="m4 12.5 5 5L20 6.5"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true"><path d="M12 3l7 3v5.5c0 4.6-3 8-7 9.5-4-1.5-7-4.9-7-9.5V6z"/><path d="m9 12 2 2 4-4"/></svg>',
  dumbbell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true"><path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10"/></svg>',
  bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true"><path d="M13 2 4 14h6l-1 8 9-12h-6z"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="h-5 w-5" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
};

const GYM_FALLBACK_IMAGE = "./gym-hero.avif";

const gymsData = [
  {
    id: 1,
    urlSlug: "inspire-gym-salam",
    nameAr: "إنسباير جيم (فرع السلام) - INSPIRE GYM",
    nameEn: "INSPIRE GYM - El Salam",
    areaAr: "مدينة السلام - حي عتاقة",
    areaEn: "El Salam - Attaka",
    addressAr: "السويس - مدينة السلام - بجوار المستشفى العسكري",
    phone: "01050661939",
    priceAr: "550 ج.م / شهرياً",
    priceValue: 550,
    rating: 4.9,
    reviews: 120,
    currentPeople: 18,
    capacity: 45,
    descAr: "صالة رياضية متكاملة في مدينة السلام، أجهزة حديثة متكاملة، كلاسات فتنس وكروس فيت، وإشراف تدريبي محترف.",
    payments: ["إنستاباي", "فودافون كاش", "كاش"],
    lat: 29.9921,
    lng: 32.5204,
    mainImage: "./gym-hero.avif",
    gallery: ["./gym-hero.avif", "./gym-cardio.avif"],
    trainers: [
      {
        nameAr: "كابتن أميرة جمال",
        roleAr: "مدربة كلاسات وفتنس",
        image: "./coach.jpeg",
      },
    ],
  },
  {
    id: 2,
    urlSlug: "informa-gym-faisal",
    nameAr: "إنفورما جيم (فرع فيصل) - Informa Gym",
    nameEn: "Informa Gym - Faisal",
    areaAr: "حي فيصل - السويس",
    areaEn: "Faisal - Suez",
    addressAr: "السويس - حي فيصل - المنطقة التجارية",
    phone: "01000000000",
    priceAr: "450 ج.م / شهرياً",
    priceValue: 450,
    rating: 4.7,
    reviews: 95,
    currentPeople: 32,
    capacity: 60,
    descAr: "صالة واسعة في فيصل، تحتوي على أقسام ومواعيد مخصصة للسيدات، وأحدث أجهزة الكارديو.",
    payments: ["إنستاباي", "كاش"],
    lat: 29.981,
    lng: 32.5412,
    mainImage: "./gym-cardio.avif",
    gallery: ["./gym-hero.avif", "./weights.avif"],
    trainers: [
      {
        nameAr: "كابتن محمد إنفورما",
        roleAr: "مدرب رئيسي",
        image: "./coach.jpeg",
      },
    ],
  },
];

const storeProducts = [
  {
    id: 1,
    nameAr: "جهاز تعقيم البارات والدنابل بالبخار",
    category: "تعقيم",
    price: "1850 ج.م",
    desc: "تعقيم سريع وآمن لمعدات الجيم والأسطح عالية الاستخدام.",
    image: "./bakhar.jpg",
  },
  {
    id: 2,
    nameAr: "دعامة ركبة ودعامة معصم احترافية",
    category: "دعامات مفاصل",
    price: "420 ج.م",
    desc: "ثبات ودعم ممتاز للمفاصل أثناء الأوزان الثقيلة.",
    image: "./weights.avif",
  },
];

const WHATSAPP_NUMBER = "201002246725";

/* The Laravel API is optional. When it is not configured we never call it, so
   the static build does not fire requests at a dead localhost address. */
const API_BASE =
  typeof window !== "undefined" && typeof window.GYMAWAYA_API === "string"
    ? window.GYMAWAYA_API.replace(/\/$/, "")
    : "";

const apiEnabled = API_BASE.length > 0;

async function requestJson(path, options = {}) {
  if (!apiEnabled) return null;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    const res = await fetch(`${API_BASE}${path}`, {
      headers: { Accept: "application/json", ...(options.headers || {}) },
      signal: controller.signal,
      ...options,
    });
    clearTimeout(timer);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

function normalizeGym(gym) {
  return {
    id: gym.id,
    urlSlug: gym.urlSlug || gym.url_slug || "",
    nameAr: gym.nameAr || gym.name_ar || "",
    nameEn: gym.nameEn || gym.name_en || "",
    areaAr: gym.areaAr || gym.area_ar || "",
    addressAr: gym.addressAr || gym.address_ar || "",
    phone: gym.phone || "",
    priceAr: gym.priceAr || gym.price_ar || "",
    priceValue: Number(gym.priceValue ?? gym.price_value ?? 0),
    rating: Number(gym.ratingValue ?? gym.rating_value ?? gym.rating ?? 4.8) || 4.8,
    reviews: Number(gym.reviews ?? 0),
    currentPeople: Number(gym.currentPeople ?? gym.current_people ?? 0),
    capacity: Number(gym.capacity ?? 0),
    descAr: gym.descAr || gym.desc_ar || "",
    payments: Array.isArray(gym.payments) ? gym.payments : [],
    lat: gym.lat != null ? Number(gym.lat) : null,
    lng: gym.lng != null ? Number(gym.lng) : null,
    mainImage: gym.mainImage || gym.main_image || GYM_FALLBACK_IMAGE,
    gallery: Array.isArray(gym.gallery) ? gym.gallery : [],
    trainers: Array.isArray(gym.trainers) ? gym.trainers : [],
  };
}

function normalizeProduct(product) {
  return {
    id: product.id,
    nameAr: product.nameAr || product.name_ar || "",
    category: product.category || "",
    price: product.price || "",
    desc: product.desc || "",
    image: product.image || "./bakhar.jpg",
  };
}

function escapeHtml(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function showToast(message) {
  const toast = document.getElementById("toastNotification");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 3400);
}

function crowdLevel(gym) {
  if (!gym.capacity) return { label: "متوسط", tone: "text-lime", bar: 55 };
  const pct = Math.min(100, Math.round((gym.currentPeople / gym.capacity) * 100));
  if (pct < 45) return { label: "هادي", tone: "text-emerald-400", bar: Math.max(pct, 8) };
  if (pct < 75) return { label: "متوسط", tone: "text-lime", bar: pct };
  return { label: "زحمة", tone: "text-orange-400", bar: pct };
}

/* ------------------------------ Gyms ------------------------------ */

let currentGymsCache = gymsData.map(normalizeGym);

function gymCardTemplate(gym) {
  const crowd = crowdLevel(gym);
  return `
    <a href="gym-details.html?gym=${encodeURIComponent(gym.urlSlug)}" class="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-lime/50 hover:shadow-[0_20px_50px_-25px_rgba(163,255,18,.45)]">
      <div class="relative h-44 overflow-hidden">
        <img src="${escapeHtml(gym.mainImage)}" alt="${escapeHtml(gym.nameAr)}" loading="lazy" decoding="async" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div class="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent"></div>
        <span class="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-bold text-cyan backdrop-blur">
          ${ICONS.pin} ${escapeHtml(gym.areaAr)}
        </span>
        <span class="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-lime px-2.5 py-1 text-[11px] font-black text-black">
          ${gym.rating.toFixed(1)} ${ICONS.star}
        </span>
      </div>
      <div class="flex flex-1 flex-col p-4">
        <h3 class="text-base font-extrabold leading-snug">${escapeHtml(gym.nameAr)}</h3>
        <p class="mt-1 line-clamp-2 text-xs leading-6 text-muted">${escapeHtml(gym.descAr)}</p>

        <div class="mt-3 rounded-xl border border-line/80 bg-ink/60 p-3">
          <div class="flex items-center justify-between text-[11px] font-bold">
            <span class="inline-flex items-center gap-1.5 text-muted">${ICONS.users} متواجد الآن</span>
            <span class="${crowd.tone}">${gym.currentPeople} / ${gym.capacity || "—"} · ${crowd.label}</span>
          </div>
          <div class="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-line">
            <span class="block h-full rounded-full bg-current ${crowd.tone}" style="width:${crowd.bar}%"></span>
          </div>
        </div>

        <div class="mt-auto flex items-center justify-between pt-4">
          <span class="text-sm font-black text-lime">${escapeHtml(gym.priceAr)}</span>
          <span class="inline-flex items-center gap-1 text-xs font-bold text-muted transition-colors group-hover:text-lime">
            التفاصيل ${ICONS.arrow}
          </span>
        </div>
      </div>
    </a>
  `;
}

/* Arabic text is typed with and without hamza and diacritics, so both the
   query and the haystack are normalised before comparing. */
function normalizeArabic(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, "")
    .replace(/[\u0622\u0623\u0625\u0671]/g, "\u0627")
    .replace(/\u0649/g, "\u064A")
    .replace(/\u0629/g, "\u0647")
    .replace(/\u0640/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function filterGyms(list, search, area) {
  const q = normalizeArabic(search);
  return list.filter((gym) => {
    const haystack = normalizeArabic(
      [gym.nameAr, gym.nameEn, gym.areaAr, gym.addressAr, gym.descAr].join(" ")
    );
    const matchesSearch = !q || haystack.includes(q);
    const normalizedArea = normalizeArabic(area);
    const matchesArea =
      !area ||
      normalizeArabic(gym.areaAr).includes(normalizedArea) ||
      normalizeArabic(gym.addressAr).includes(normalizedArea);
    return matchesSearch && matchesArea;
  });
}

async function loadAndRenderGyms(search = "", area = "", sort = "crowd") {
  const grid = document.getElementById("gymGrid");
  if (!grid) return;

  const apiList = await requestJson(
    `/api/v1/gyms?${new URLSearchParams({ search, area }).toString()}`
  );
  const source = Array.isArray(apiList?.data) ? apiList.data.map(normalizeGym) : currentGymsCache;
  if (Array.isArray(apiList?.data)) currentGymsCache = source;

  let gyms = filterGyms(source, search, area);

  if (sort === "crowd") gyms = [...gyms].sort((a, b) => b.currentPeople - a.currentPeople);
  if (sort === "quiet") gyms = [...gyms].sort((a, b) => a.currentPeople - b.currentPeople);
  if (sort === "name") gyms = [...gyms].sort((a, b) => a.nameAr.localeCompare(b.nameAr, "ar"));

  const countEl = document.getElementById("gymCount");
  if (countEl) countEl.textContent = `${gyms.length} جيم`;
  const heroCount = document.getElementById("heroGymCount");
  if (heroCount) heroCount.textContent = String(currentGymsCache.length);

  if (!gyms.length) {
    grid.innerHTML = `
      <div class="col-span-full rounded-2xl border border-dashed border-line bg-surface/60 p-10 text-center">
        <p class="text-sm font-bold text-white">لا توجد جيمات مطابقة للبحث</p>
        <p class="mt-2 text-xs text-muted">جرّب اسم تاني أو اختار «جميع مناطق السويس».</p>
      </div>`;
    return;
  }

  grid.innerHTML = gyms.map(gymCardTemplate).join("");
}

/* ------------------------------ Store ------------------------------ */

async function loadAndRenderStore() {
  const grid = document.getElementById("storeGrid");
  if (!grid) return;

  const apiProducts = await requestJson("/api/v1/products");
  const list = (
    Array.isArray(apiProducts?.data) ? apiProducts.data.map(normalizeProduct) : storeProducts.map(normalizeProduct)
  );

  grid.innerHTML = list
    .map(
      (item) => `
      <article class="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface">
        <div class="relative h-44 overflow-hidden">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.nameAr)}" loading="lazy" decoding="async" class="h-full w-full object-cover" />
          <span class="absolute right-3 top-3 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-bold text-cyan backdrop-blur">${escapeHtml(item.category)}</span>
        </div>
        <div class="flex flex-1 flex-col p-4">
          <h3 class="text-base font-extrabold leading-snug">${escapeHtml(item.nameAr)}</h3>
          <p class="mt-1 text-xs leading-6 text-muted">${escapeHtml(item.desc)}</p>
          <div class="mt-auto flex items-center justify-between pt-4">
            <span class="text-sm font-black text-lime">${escapeHtml(item.price)}</span>
            <button type="button" class="btn-primary !px-4 !py-2 !text-xs" data-order-id="${item.id}">اطلب الآن</button>
          </div>
        </div>
      </article>`
    )
    .join("");

  grid.querySelectorAll("[data-order-id]").forEach((button) => {
    button.addEventListener("click", () => {
      const product = list.find((p) => String(p.id) === button.dataset.orderId);
      if (product) openOrderModal(product);
    });
  });
}

/* --------------------------- Order modal --------------------------- */

let orderProduct = null;

function openOrderModal(product) {
  const modal = document.getElementById("orderModal");
  if (!modal) {
    orderViaWhatsApp(product, {});
    return;
  }
  orderProduct = product;
  const title = document.getElementById("orderTitle");
  if (title) title.textContent = product.nameAr;
  const summary = document.getElementById("orderSummary");
  if (summary) summary.textContent = `${product.price} · ${product.category}`;
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  document.getElementById("orderName")?.focus();
}

function closeOrderModal() {
  const modal = document.getElementById("orderModal");
  if (!modal) return;
  modal.classList.add("hidden");
  document.body.style.overflow = "";
}

function orderViaWhatsApp(product, data) {
  const lines = [
    `مرحباً، عايز أطلب من متجر الجيماوية:`,
    `• ${product.nameAr} (${product.price})`,
    data.name ? `• الاسم: ${data.name}` : "",
    data.phone ? `• الموبايل: ${data.phone}` : "",
    data.notes ? `• ملاحظات: ${data.notes}` : "",
  ].filter(Boolean);
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(url, "_blank", "noopener");
}

async function submitOrder(event) {
  event.preventDefault();
  if (!orderProduct) return;

  const name = document.getElementById("orderName")?.value.trim() || "";
  const phone = document.getElementById("orderPhone")?.value.trim() || "";
  const notes = document.getElementById("orderNotes")?.value.trim() || "";
  const errorEl = document.getElementById("orderError");

  const phoneOk = /^01[0-9]{9}$/.test(phone);
  if (name.length < 3) {
    if (errorEl) errorEl.textContent = "اكتب اسمك بالكامل (3 حروف على الأقل).";
    return;
  }
  if (!phoneOk) {
    if (errorEl) errorEl.textContent = "رقم الموبايل لازم يكون 11 رقم ويبدأ بـ 01.";
    return;
  }
  if (errorEl) errorEl.textContent = "";

  const submitBtn = document.getElementById("orderSubmit");
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "جاري الإرسال…";
  }

  const res = await requestJson("/api/v1/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      product_id: orderProduct.id,
      customer_name: name,
      phone,
      notes,
    }),
  });

  if (submitBtn) {
    submitBtn.disabled = false;
    submitBtn.textContent = "تأكيد الطلب";
  }

  closeOrderModal();

  if (res && (res.status || res.success)) {
    showToast(res.message || "تم تسجيل طلبك، وهنتواصل معاك لتأكيد التوصيل.");
    return;
  }

  showToast("هنتابع طلبك على واتساب.");
  orderViaWhatsApp(orderProduct, { name, phone, notes });
}

/* --------------------------- BMI tool --------------------------- */

function calculateBMI() {
  const weight = parseFloat(document.getElementById("weightInput")?.value);
  const heightCm = parseFloat(document.getElementById("heightInput")?.value);
  const resultEl = document.getElementById("bmiResult");
  if (!resultEl) return;

  if (!weight || !heightCm || weight <= 0 || heightCm <= 0) {
    resultEl.innerHTML = `<span class="text-orange-400">من فضلك أدخل الوزن والطول بشكل صحيح.</span>`;
    return;
  }
  if (weight > 350 || heightCm < 100 || heightCm > 250) {
    resultEl.innerHTML = `<span class="text-orange-400">الأرقام خارج النطاق المتوقع. راجع الوزن (كجم) والطول (سم).</span>`;
    return;
  }

  const heightM = heightCm / 100;
  const bmi = weight / (heightM * heightM);
  let status = "";
  let tone = "text-lime";

  if (bmi < 18.5) {
    status = "نحافة — تحتاج زيادة سعرات وبروتين";
    tone = "text-cyan";
  } else if (bmi < 25) {
    status = "وزن مثالي — استمر على التمرين والتغذية المتوازنة";
    tone = "text-lime";
  } else if (bmi < 30) {
    status = "زيادة بسيطة في الوزن — ركز على الكارديو وعجز سعرات خفيف";
    tone = "text-yellow-300";
  } else {
    status = "سمنة — ابدأ بخطة تمرين تدريجية ونظام غذائي محسوب";
    tone = "text-orange-400";
  }

  resultEl.innerHTML = `
    <div class="rounded-xl border border-line bg-ink/70 p-4">
      <p class="text-sm text-muted">مؤشر كتلة الجسم (BMI)</p>
      <p class="mt-1 text-3xl font-black ${tone}">${bmi.toFixed(1)}</p>
      <p class="mt-1 text-sm font-bold text-white">${status}</p>
    </div>`;
}

/* ------------------------ Nearest gym ------------------------ */

function getDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
  return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

function findNearestGym() {
  if (!navigator.geolocation) {
    showToast("المتصفح لا يدعم تحديد الموقع الجغرافي.");
    return;
  }
  showToast("جاري تحديد موقعك للبحث عن أقرب جيم…");
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords;
      const withCoords = currentGymsCache.filter((g) => g.lat != null && g.lng != null);
      if (!withCoords.length) {
        showToast("لا تتوفر إحداثيات للجيمات حالياً.");
        return;
      }
      let nearest = withCoords[0];
      let minDist = getDistanceKm(latitude, longitude, nearest.lat, nearest.lng);
      for (const gym of withCoords) {
        const d = getDistanceKm(latitude, longitude, gym.lat, gym.lng);
        if (d < minDist) {
          minDist = d;
          nearest = gym;
        }
      }
      showToast(`أقرب جيم ليك: ${nearest.nameAr} (${minDist.toFixed(1)} كم)`);
    },
    () => showToast("تعذر الوصول لموقعك. تأكد من تفعيل الـ GPS."),
    { timeout: 8000, maximumAge: 60000 }
  );
}

/* ------------------------ Gym details page ------------------------ */

function detailsTemplate(gym) {
  const crowd = crowdLevel(gym);
  const payments = gym.payments.length ? gym.payments : ["كاش"];
  return `
    <article class="overflow-hidden rounded-3xl border border-line bg-surface">
      <div class="relative h-56 sm:h-80">
        <img src="${escapeHtml(gym.mainImage)}" alt="${escapeHtml(gym.nameAr)}" class="h-full w-full object-cover" />
        <div class="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent"></div>
        <div class="absolute bottom-4 right-4 left-4 flex flex-wrap items-center gap-2">
          <span class="inline-flex items-center gap-1 rounded-full bg-ink/85 px-3 py-1 text-xs font-bold text-cyan backdrop-blur">${ICONS.pin} ${escapeHtml(gym.areaAr)}</span>
          <span class="inline-flex items-center gap-1 rounded-full bg-lime px-3 py-1 text-xs font-black text-black">${gym.rating.toFixed(1)} ${ICONS.star} <span class="font-bold opacity-70">(${gym.reviews} تقييم)</span></span>
        </div>
      </div>

      <div class="grid gap-8 p-5 sm:p-8 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <h1 class="text-2xl font-black leading-snug sm:text-3xl">${escapeHtml(gym.nameAr)}</h1>
          <p class="mt-3 text-sm leading-7 text-muted">${escapeHtml(gym.descAr)}</p>

          <div class="mt-6 grid gap-3 sm:grid-cols-2">
            <div class="rounded-2xl border border-line bg-ink/60 p-4">
              <p class="text-[11px] font-bold text-muted">العنوان</p>
              <p class="mt-1 text-sm font-bold">${escapeHtml(gym.addressAr)}</p>
            </div>
            <div class="rounded-2xl border border-line bg-ink/60 p-4">
              <p class="text-[11px] font-bold text-muted">الهاتف</p>
              <a href="tel:${escapeHtml(gym.phone)}" class="mt-1 inline-flex items-center gap-2 text-sm font-bold text-lime">${ICONS.phone} ${escapeHtml(gym.phone)}</a>
            </div>
          </div>

          ${
            gym.gallery.length
              ? `<h2 class="mt-8 text-sm font-black text-cyan">صور من الجيم</h2>
                 <div class="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                   ${gym.gallery
                     .map(
                       (src) =>
                         `<img src="${escapeHtml(src)}" alt="صورة من ${escapeHtml(gym.nameAr)}" loading="lazy" class="h-32 w-full rounded-xl border border-line object-cover sm:h-36" />`
                     )
                     .join("")}
                 </div>`
              : ""
          }

          ${
            gym.trainers.length
              ? `<h2 class="mt-8 text-sm font-black text-cyan">المدربون</h2>
                 <div class="mt-3 grid gap-3 sm:grid-cols-2">
                   ${gym.trainers
                     .map(
                       (t) => `
                     <div class="flex items-center gap-3 rounded-2xl border border-line bg-ink/60 p-3">
                       <span class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-lime/60 bg-lime/10 text-lg font-black text-lime">${escapeHtml(
                         (t.nameAr || "؟").replace(/^كابتن\s*/, "").trim().charAt(0)
                       )}</span>
                       <div>
                         <p class="text-sm font-extrabold">${escapeHtml(t.nameAr)}</p>
                         <p class="text-xs text-muted">${escapeHtml(t.roleAr)}</p>
                       </div>
                     </div>`
                     )
                     .join("")}
                 </div>`
              : ""
          }
        </div>

        <aside class="space-y-4">
          <div class="rounded-2xl border border-line bg-ink/60 p-5">
            <p class="text-[11px] font-bold text-muted">الاشتراك الشهري</p>
            <p class="mt-1 text-2xl font-black text-lime">${escapeHtml(gym.priceAr)}</p>

            <div class="mt-4 rounded-xl border border-dashed border-lime/50 bg-lime/[.06] p-4">
              <div class="flex items-center justify-between text-xs font-bold">
                <span class="inline-flex items-center gap-1.5 text-muted">${ICONS.users} متواجد الآن</span>
                <span id="detailsPeopleVisible" data-capacity="${gym.capacity || 0}" class="${crowd.tone}">${gym.currentPeople} / ${gym.capacity || "—"}</span>
              </div>
              <div class="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-line">
                <span class="block h-full rounded-full bg-current ${crowd.tone}" style="width:${crowd.bar}%"></span>
              </div>
              <p class="mt-2 text-[11px] text-muted">الحالة: <span class="${crowd.tone} font-bold">${crowd.label}</span></p>
            </div>

            <button type="button" id="checkInBtn" data-slug="${escapeHtml(gym.urlSlug)}" class="btn-primary mt-4 w-full">
              ${ICONS.check} تسجيل دخول للجيم الآن
            </button>
            <p id="detailsPeopleCount" class="hidden">${gym.currentPeople}</p>
          </div>

          <div class="rounded-2xl border border-line bg-surface p-5">
            <p class="text-[11px] font-bold text-muted">طرق الدفع المتاحة</p>
            <div class="mt-2 flex flex-wrap gap-2">
              ${payments.map((p) => `<span class="chip">${escapeHtml(p)}</span>`).join("")}
            </div>
            <p class="mt-4 text-xs leading-6 text-muted">
              الاشتراك بيتم في الجيم نفسه. للتأكيد أو الاستفسار تواصل مع الجيم على واتساب.
            </p>
            <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              `مرحباً، عايز أستفسر عن الاشتراك في ${gym.nameAr}`
            )}" target="_blank" rel="noopener" class="btn-ghost mt-3 w-full">
              استفسر عن الاشتراك
            </a>
          </div>
        </aside>
      </div>
    </article>
  `;
}

async function loadGymDetailsPage() {
  const container =
    document.getElementById("gymDetailsContainer") || document.getElementById("detailsContainer");
  if (!container) return;

  const slug = new URLSearchParams(window.location.search).get("gym");

  if (!slug) {
    container.innerHTML = `
      <div class="rounded-2xl border border-dashed border-line bg-surface p-10 text-center">
        <p class="text-sm font-bold">مفيش جيم محدد في اللينك.</p>
        <a href="index.html#gyms" class="btn-primary mt-4">رجوع لدليل الجيمات</a>
      </div>`;
    return;
  }

  const apiGym = await requestJson(`/api/v1/gyms/${encodeURIComponent(slug)}`);
  const raw =
    (apiGym && apiGym.data) ||
    gymsData.find((g) => g.urlSlug === slug) ||
    null;

  if (!raw) {
    container.innerHTML = `
      <div class="rounded-2xl border border-dashed border-line bg-surface p-10 text-center">
        <p class="text-sm font-bold">الجيم ده مش موجود في الدليل.</p>
        <a href="index.html#gyms" class="btn-primary mt-4">شوف كل الجيمات</a>
      </div>`;
    return;
  }

  const gym = normalizeGym(raw);
  document.title = `${gym.nameAr} | الجيماوية - GYMAWAYA`;
  container.innerHTML = detailsTemplate(gym);

  const checkInBtn = document.getElementById("checkInBtn");
  if (checkInBtn) {
    checkInBtn.addEventListener("click", () => handleDetailsCheckIn(gym.urlSlug));
  }
}

async function handleDetailsCheckIn(slug) {
  const res = await requestJson(`/api/v1/gyms/${encodeURIComponent(slug)}/checkin`, {
    method: "POST",
  });
  const countEl = document.getElementById("detailsPeopleCount");
  if (res && (res.status || res.success)) {
    if (countEl) countEl.textContent = res.current_people ?? countEl.textContent;
    const visibleEl = document.getElementById("detailsPeopleVisible");
    if (visibleEl && res.current_people != null) {
      const cap = Number(visibleEl.dataset.capacity || 0);
      visibleEl.textContent = `${res.current_people} / ${cap > 0 ? cap : "—"}`;
    }
    showToast(res.message || "تم تسجيل الدخول بنجاح!");
    return;
  }
  if (countEl) countEl.textContent = String(Number(countEl.textContent || 0) + 1);
  showToast("تم تسجيل دخولك محلياً — النسخة دي مش متصلة بسيرفر الجيم.");
}

/* --------------------------- Boot --------------------------- */

function setupMobileNav() {
  const toggle = document.getElementById("navToggle");
  const panel = document.getElementById("mobileNav");
  if (!toggle || !panel) return;

  const close = () => {
    panel.classList.add("hidden");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const isOpen = !panel.classList.contains("hidden");
    panel.classList.toggle("hidden", isOpen);
    toggle.setAttribute("aria-expanded", String(!isOpen));
  });

  panel.querySelectorAll("a").forEach((link) => link.addEventListener("click", close));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });
}

function setupActiveNav() {
  const links = Array.from(document.querySelectorAll("[data-nav-link]"));
  if (!links.length) return;
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) =>
          link.classList.toggle("text-lime", link.getAttribute("href") === `#${entry.target.id}`)
        );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((section) => observer.observe(section));
}

document.addEventListener("DOMContentLoaded", () => {
  setupMobileNav();
  setupActiveNav();

  const searchInput = document.getElementById("searchInput");
  const areaFilter = document.getElementById("areaFilter");
  const sortFilter = document.getElementById("sortFilter");
  const nearestButtons = document.querySelectorAll("[data-nearest]");

  const refresh = () =>
    loadAndRenderGyms(
      searchInput ? searchInput.value.trim() : "",
      areaFilter ? areaFilter.value : "",
      sortFilter ? sortFilter.value : "crowd"
    );

  loadAndRenderGyms();
  loadAndRenderStore();
  loadGymDetailsPage();

  if (searchInput) searchInput.addEventListener("input", refresh);
  if (areaFilter) areaFilter.addEventListener("change", refresh);
  if (sortFilter) sortFilter.addEventListener("change", refresh);
  nearestButtons.forEach((btn) => btn.addEventListener("click", findNearestGym));

  const orderForm = document.getElementById("orderForm");
  if (orderForm) orderForm.addEventListener("submit", submitOrder);
  document.querySelectorAll("[data-close-order]").forEach((el) =>
    el.addEventListener("click", closeOrderModal)
  );

  const bmiButton = document.getElementById("bmiButton");
  if (bmiButton) bmiButton.addEventListener("click", calculateBMI);

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
