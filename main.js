// Smouha Hospital Academy - Main Script (Playlist-based Library)
const defaultContent = {
  centers: [
    { en: "Stroke & Neurointervention", ar: "السكتة الدماغية والتدخل العصبي", descEn: "Comprehensive stroke center with international SILC accreditation from SVIN. Advanced neurointerventional procedures and training.", descAr: "مركز شامل للسكتة الدماغية معتمد دولياً من SVIN. إجراءات تدخل عصبي متقدمة وتدريب." },
    { en: "Cardiac Intervention & Open Heart", ar: "التدخل القلبي وجراحة القلب المفتوح", descEn: "State-of-the-art catheterization labs and cardiac surgery services.", descAr: "معامل قسطرة حديثة وخدمات جراحة القلب." },
    { en: "Specialized Diagnostic Radiology", ar: "الأشعة التشخيصية المتخصصة", descEn: "Advanced MRI, CT, and Ultrasound center supporting all specialties.", descAr: "مركز متقدم للرنين المغناطيسي والأشعة المقطعية والموجات فوق الصوتية." },
    { en: "Peripheral Vascular Surgery & Intervention", ar: "جراحة وتدخل الأوعية الدموية الطرفية", descEn: "Expert vascular surgery and endovascular interventions.", descAr: "جراحة أوعية دموية وتدخلات داخلية متخصصة." },
    { en: "Advanced ICU", ar: "العناية المركزة المتقدمة", descEn: "High-acuity intensive care with multidisciplinary teams.", descAr: "رعاية مركزة عالية التخصص مع فرق متعددة التخصصات." },
    { en: "Pediatric Cardiology & Intervention", ar: "أمراض القلب والتدخل عند الأطفال", descEn: "Specialized pediatric cardiac care and interventions.", descAr: "رعاية قلبية تدخلية متخصصة للأطفال." },
    { en: "Pediatric Endoscopy", ar: "مناظير الأطفال", descEn: "Advanced pediatric endoscopic procedures.", descAr: "إجراءات منظارية متقدمة للأطفال." },
    { en: "Pediatric Nephrology & Dialysis", ar: "أمراض الكلى والغسيل الكلوي للأطفال", descEn: "Comprehensive pediatric kidney care and dialysis services.", descAr: "رعاية شاملة لأمراض الكلى والغسيل الكلوي عند الأطفال." },
    { en: "Pediatric Hematology", ar: "أمراض الدم عند الأطفال", descEn: "Specialized hematology services for children.", descAr: "خدمات أمراض الدم المتخصصة للأطفال." },
    { en: "Pediatric Urology", ar: "جراحة المسالك البولية للأطفال", descEn: "Expert pediatric urological care.", descAr: "رعاية جراحة المسالك البولية المتخصصة للأطفال." },
    { en: "PICU & NICU", ar: "العناية المركزة للأطفال والحديثي الولادة", descEn: "Pediatric and Neonatal Intensive Care Units of excellence.", descAr: "وحدات العناية المركزة للأطفال والحديثي الولادة على أعلى مستوى." }
  ],
  sections: [
    { en: "Smouha Activities", ar: "أنشطة سموحة", descEn: "Events, workshops, conferences, and community activities organized by the campus.", descAr: "الفعاليات وورش العمل والمؤتمرات والأنشطة المجتمعية." },
    { en: "Quality Team", ar: "فريق الجودة", descEn: "Dedicated quality improvement and GAHAR compliance team.", descAr: "فريق تحسين الجودة والامتثال لمعايير GAHAR." },
    { en: "Technicians", ar: "الفنيون", descEn: "Training and resources for medical technicians across all specialties.", descAr: "تدريب وموارد للفنيين الطبيين في جميع التخصصات." },
    { en: "Nursing Staff", ar: "هيئة التمريض", descEn: "Continuous professional development and excellence programs for nursing.", descAr: "برامج التطوير المهني المستمر والتميز للتمريض." },
    { en: "Clinical Pharmacy", ar: "الصيدلة الإكلينيكية", descEn: "Advanced clinical pharmacy education, critical decision summits, and practice resources.", descAr: "تعليم وممارسة الصيدلة الإكلينيكية المتقدمة وقمة القرارات الحرجة." },
    { en: "HR & Non-Medical Staff", ar: "الموارد البشرية والكوادر غير الطبية", descEn: "Administrative, support, and professional development for non-clinical staff.", descAr: "التطوير الإداري والمهني للموظفين غير السريريين." },
    { en: "Research & Bio-Technology", ar: "البحث العلمي والتكنولوجيا الحيوية", descEn: "Research opportunities, biotech initiatives, and scientific publications.", descAr: "فرص البحث والمبادرات الحيوية والمنشورات العلمية." },
    { en: "Medical Innovation Center", ar: "مركز الابتكار الطبي", descEn: "MEDRA · SMITT — Translational medical innovation and technology transfer at Smouha.", descAr: "مدرا · سميت — الابتكار الطبي الانتقالي ونقل التكنولوجيا الطبية في سموحة." },
    { en: "Other Departments", ar: "الأقسام الأخرى", descEn: "Additional clinical and support departments within the campus.", descAr: "الأقسام السريرية والداعمة الأخرى داخل المجمع." }
  ],
  library: [
    { titleEn: "Yasmine Yousry - Clinical Pharmacist", titleAr: "ياسمين يسري - صيدلانية إكلينيكية", cat: "Clinical Pharmacy", subcat: "1st Smouha Clinical Pharmacy Meeting", type: "Lecture", url: "https://youtu.be/8FhhHtOxIm0", likes: 0, liked: false },
    { titleEn: "Reem Abdulmaksoud Orz - Clinical Nutritionist", titleAr: "ريم عبدالمقصود - أخصائية تغذية إكلينيكية", cat: "Clinical Pharmacy", subcat: "1st Smouha Clinical Pharmacy Meeting", type: "Lecture", url: "https://youtu.be/e9Skol3HdIY", likes: 0, liked: false },
    { titleEn: "Rowan Ahmed Gadelkarim - Nutrition in Healthcare", titleAr: "روان أحمد جاد الكريم - التغذية في الرعاية الصحية", cat: "Clinical Pharmacy", subcat: "1st Smouha Clinical Pharmacy Meeting", type: "Lecture", url: "https://youtu.be/ENefs_Zj0UU", likes: 0, liked: false },
    { titleEn: "Rana Yasser Saeed - Clinical Pharmacist", titleAr: "رنا ياسر سعيد - صيدلانية إكلينيكية", cat: "Clinical Pharmacy", subcat: "1st Smouha Clinical Pharmacy Meeting", type: "Lecture", url: "https://youtu.be/L-KfMmJV2jE", likes: 0, liked: false },
    { titleEn: "Sherouk Hosny Abd El Aal - Clinical Pharmacy & Nutrition", titleAr: "شروق حسني عبد العال - الصيدلة والتغذية الإكلينيكية", cat: "Clinical Pharmacy", subcat: "1st Smouha Clinical Pharmacy Meeting", type: "Lecture", url: "https://youtu.be/emBZ11frQ70", likes: 0, liked: false },
    { titleEn: "Dr. Asmaa Abdelghany Abouzeid - Senior Registrar", titleAr: "د. أسماء عبد الغني أبو زيد - مسجلة أولى", cat: "Clinical Pharmacy", subcat: "1st Smouha Clinical Pharmacy Meeting", type: "Lecture", url: "https://youtu.be/C2IaEZYHTsA", likes: 0, liked: false },
    { titleEn: "Salma Said Elmaghraby - Clinical Pharmacist", titleAr: "سلمى سعيد المغربي - صيدلانية إكلينيكية", cat: "Clinical Pharmacy", subcat: "1st Smouha Clinical Pharmacy Meeting", type: "Lecture", url: "https://youtu.be/Yzkgmq_yvh8", likes: 0, liked: false },
    { titleEn: "Part 16", titleAr: "الجزء 16", cat: "Clinical Pharmacy", subcat: "1st Smouha Clinical Pharmacy Meeting", type: "Lecture", url: "https://youtu.be/QAj-PadX9DM", likes: 0, liked: false },
    { titleEn: "Aya Ahmed - Clinical Pharmacist", titleAr: "آية أحمد - صيدلانية إكلينيكية", cat: "Clinical Pharmacy", subcat: "1st Smouha Clinical Pharmacy Meeting", type: "Lecture", url: "https://youtu.be/sIaeQjYdoiA", likes: 0, liked: false },
    { titleEn: "Miral Abou El Dahab - Clinical Pharmacist", titleAr: "ميرال أبو الدهب - صيدلانية إكلينيكية", cat: "Clinical Pharmacy", subcat: "1st Smouha Clinical Pharmacy Meeting", type: "Lecture", url: "https://youtu.be/NvXPL8IKvVc", likes: 0, liked: false },
    { titleEn: "Nadeen Abdulkareem Shamekh - Clinical Pharmacist", titleAr: "نادين عبد الكريم شمّيخ - صيدلانية إكلينيكية", cat: "Clinical Pharmacy", subcat: "1st Smouha Clinical Pharmacy Meeting", type: "Lecture", url: "https://youtu.be/Gr0rbrITYAQ", likes: 0, liked: false },
    { titleEn: "Discussion", titleAr: "نقاش", cat: "Clinical Pharmacy", subcat: "1st Smouha Clinical Pharmacy Meeting", type: "Lecture", url: "https://youtu.be/bpoqPrgBgzg", likes: 0, liked: false },
    { titleEn: "Rowan Alam - Clinical Pharmacist", titleAr: "روان عالم - صيدلانية إكلينيكية", cat: "Clinical Pharmacy", subcat: "1st Smouha Clinical Pharmacy Meeting", type: "Lecture", url: "https://youtu.be/DyxeIvShuiM", likes: 0, liked: false },
    { titleEn: "Marwa Atef Alsakhawy - Clinical Pharmacist", titleAr: "مروة عاطف السخاوي - صيدلانية إكلينيكية", cat: "Clinical Pharmacy", subcat: "1st Smouha Clinical Pharmacy Meeting", type: "Lecture", url: "https://youtu.be/8UI3iqplzl4", likes: 0, liked: false },
    { titleEn: "Summit Session", titleAr: "جلسة القمة", cat: "Clinical Pharmacy", subcat: "1st Smouha Clinical Pharmacy Meeting", type: "Lecture", url: "https://youtu.be/twiIBhpsj2s", likes: 0, liked: false },
    { titleEn: "Prof. Mohamed Sobhy - Cardiology", titleAr: "أ.د. محمد صبحي - أمراض القلب", cat: "Educational Podcasts", subcat: "Cardiology", type: "Podcast", url: "https://youtu.be/O5T0As-9g30", likes: 0, liked: false },
    { titleEn: "Prof. Reham Wagdy - Pediatric Cardiology", titleAr: "أ.د. ريهام وجدي - قلب الأطفال", cat: "Educational Podcasts", subcat: "Pediatric Cardiology", type: "Podcast", url: "https://youtu.be/H5EOTZ_EC6s", likes: 0, liked: false },
    { titleEn: "Dr. Rana Ehab Kandil - Pediatric ECG", titleAr: "د. رنا إيهاب قنديل - كهرباء قلب الأطفال", cat: "Educational Podcasts", subcat: "Pediatric Cardiology", type: "Podcast", url: "https://youtu.be/KpyzTprHEx8", likes: 0, liked: false },
    { titleEn: "Dr. Nesma Salah Howary - Echo in Pediatric Emergencies", titleAr: "د. نسمة صلاح هواري - الإيكو في طوارئ الأطفال", cat: "Educational Podcasts", subcat: "Pediatric Cardiology", type: "Podcast", url: "https://youtu.be/eScLQEw0vHE", likes: 0, liked: false },
    { titleEn: "Eng. Raafat Ahmed - Pediatric Cath Lab", titleAr: "م. رافت أحمد - وحدة قسطرة قلب الأطفال", cat: "Educational Podcasts", subcat: "Pediatric Cardiology", type: "Podcast", url: "https://youtu.be/yVRtMgvH458", likes: 0, liked: false },
    { titleEn: "Smouha Videos 5", titleAr: "فيديوهات سموحة 5", cat: "Educational Podcasts", type: "Podcast", url: "https://youtu.be/bEaJw4KApeA", likes: 0, liked: false },
    { titleEn: "Dr. Moataz Shoufy - Pediatrics & Neonatology", titleAr: "د. معتز شوفي - طب الأطفال وحديثي الولادة", cat: "Pediatric Cardiology", subcat: "Pediatric Lectures", type: "Lecture", url: "https://youtu.be/gWV_MpXrJ5c", likes: 0, liked: false },
    { titleEn: "Dr. Rana Ehab Kandil - Pediatric Cardiology Workshop", titleAr: "د. رنا إيهاب قنديل - ورشة قلب الأطفال", cat: "Pediatric Cardiology", subcat: "Workshop", type: "Workshop", url: "https://youtu.be/vBEEQu4yrBk", likes: 0, liked: false },
    { titleEn: "Prof. Hany Adel - Pediatric Cardiology", titleAr: "أ.د. هاني عادل - قلب الأطفال", cat: "Pediatric Cardiology", subcat: "Lecture", type: "Lecture", url: "https://youtu.be/xbRVWVZbz_c", likes: 0, liked: false }
  ]
};

let currentLang = localStorage.getItem('academyLang') || 'en';
let content = JSON.parse(localStorage.getItem('academyContent')) || JSON.parse(JSON.stringify(defaultContent));
let activeCategory = null; // always start with category view on homepage
localStorage.removeItem('activeCategory');

function mergeNewVideos() {
  const existingUrls = new Set(content.library.map(v => v.url).filter(Boolean));
  const newOnes = defaultContent.library.filter(v => v.url && !existingUrls.has(v.url));
  if (newOnes.length > 0) {
    content.library.push(...newOnes);
    localStorage.setItem('academyContent', JSON.stringify(content));
  }
}
mergeNewVideos();

function reloadContent() {
  const fresh = localStorage.getItem('academyContent');
  if (fresh) content = JSON.parse(fresh);
  mergeNewVideos();
}

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('academyLang', lang);
  document.body.classList.toggle('rtl', lang === 'ar');
  document.documentElement.lang = lang;
  document.getElementById('langSwitch').textContent = lang === 'en' ? 'العربية' : 'English';
  document.querySelectorAll('[data-en]').forEach(el => {
    el.textContent = el.getAttribute(lang === 'en' ? 'data-en' : 'data-ar');
  });
  renderAll();
}

function getEmbedUrl(url) {
  if (!url) return null;
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  if (yt) return `https://www.youtube.com/embed/${yt[1]}?rel=0&modestbranding=1`;
  return null;
}

function getThumbnail(url) {
  if (!url) return null;
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  if (yt) return `https://img.youtube.com/vi/${yt[1]}/hqdefault.jpg`;
  return null;
}

function getCategories() {
  const cats = {};
  content.library.forEach(v => {
    const key = v.cat || 'General';
    if (!cats[key]) cats[key] = { count: 0, sampleUrl: v.url };
    cats[key].count++;
    if (!cats[key].sampleUrl && v.url) cats[key].sampleUrl = v.url;
  });
  return cats;
}

function showCategory(cat) {
  activeCategory = cat;
  localStorage.setItem('activeCategory', cat || '');
  renderAll();
  document.getElementById('library').scrollIntoView({ behavior: 'smooth' });
}

function renderAll() {
  reloadContent();
  const centersGrid = document.getElementById('centersGrid');
  if (centersGrid) {
    centersGrid.innerHTML = content.centers.map(c => `
      <div class="card">
        <h4>${currentLang === 'en' ? c.en : c.ar}</h4>
        <p>${currentLang === 'en' ? c.descEn : c.descAr}</p>
      </div>
    `).join('');
  }
  const sectionsGrid = document.getElementById('sectionsGrid');
  if (sectionsGrid) {
    sectionsGrid.innerHTML = content.sections.map(s => `
      <div class="card">
        <h4>${currentLang === 'en' ? s.en : s.ar}</h4>
        <p>${currentLang === 'en' ? s.descEn : s.descAr}</p>
      </div>
    `).join('');
  }
  const libraryGrid = document.getElementById('libraryGrid');
  if (libraryGrid) {
    const categories = getCategories();
    // Homepage always shows category thumbs only — videos play on dedicated pages
    if (true) {
      libraryGrid.innerHTML = Object.keys(categories).map(cat => {
        const sample = categories[cat].sampleUrl;
        const thumb = getThumbnail(sample) || '';
        const media = thumb
          ? `<img src="${thumb}" alt="${cat}" style="width:100%;height:180px;object-fit:cover;border-radius:8px 8px 0 0;">`
          : `<div style="height:180px;background:#1B4F8A;display:flex;align-items:center;justify-content:center;color:var(--gold);font-size:2.5rem;border-radius:8px 8px 0 0;">▶</div>`;
        let page = '#';
        if (cat === 'Clinical Pharmacy') page = 'clinical-pharmacy.html';
        else if (cat === 'Educational Podcasts') page = 'educational-podcasts.html';
        else if (cat === 'Pediatric Cardiology') page = 'pediatric-cardiology.html';
        return `
          <div class="video-card" style="cursor:pointer;" onclick="location.href='${page}'">
            ${media}
            <div class="video-info">
              <h5>${cat}</h5>
              <p style="font-size:0.85rem; color:#666;">${categories[cat].count} videos</p>
              <span style="color:var(--gold); font-weight:600;">Explore →</span>
            </div>
          </div>
        `;
      }).join('');
    } else {
      const videos = content.library.map((v, idx) => ({...v, idx})).filter(v => v.cat === activeCategory);
      let html = `<div style="grid-column:1/-1; margin-bottom:1rem;">
        <button onclick="showCategory(null)" class="btn" style="background:var(--navy);">← Back to Categories</button>
        <h4 style="display:inline-block; margin-left:1rem; color:var(--navy);">${activeCategory}</h4>
      </div>`;
      html += videos.map(v => {
        const embed = getEmbedUrl(v.url);
        const thumb = getThumbnail(v.url);
        let media = `<div class="video-thumb" style="display:flex;align-items:center;justify-content:center;font-size:3rem;color:var(--gold);">▶</div>`;
        if (embed) {
          media = `<div class="video-thumb" style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;">
            <iframe src="${embed}" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
          </div>`;
        } else if (thumb) {
          media = `<div class="video-thumb"><img src="${thumb}" alt="Thumbnail" style="width:100%;height:100%;object-fit:cover;"></div>`;
        }
        const sub = v.subcat ? `<br><small style="color:var(--gold);">${v.subcat}</small>` : '';
        return `
          <div class="video-card">
            ${media}
            <div class="video-info">
              <h5>${currentLang === 'en' ? v.titleEn : v.titleAr}</h5>
              <p style="font-size:0.85rem; color:#666;">${v.cat} · ${v.type}${sub}</p>
              <div style="display:flex; align-items:center; gap:0.8rem; margin-top:0.6rem;">
                <button onclick="toggleLike(${v.idx})" style="background:none; border:none; cursor:pointer; font-size:1.1rem; color:${v.liked ? 'var(--red)' : '#888'};" title="Like">
                  ${v.liked ? '♥' : '♡'} <span style="font-size:0.85rem;">${v.likes || 0}</span>
                </button>
              </div>
            </div>
          </div>
        `;
      }).join('');
      libraryGrid.innerHTML = html;
    }
  }
}

document.getElementById('langSwitch').addEventListener('click', () => {
  setLanguage(currentLang === 'en' ? 'ar' : 'en');
});

setLanguage(currentLang);

function toggleLike(index) {
  const item = content.library[index];
  if (!item.likes) item.likes = 0;
  if (item.liked) {
    item.likes = Math.max(0, item.likes - 1);
    item.liked = false;
  } else {
    item.likes += 1;
    item.liked = true;
  }
  localStorage.setItem('academyContent', JSON.stringify(content));
  renderAll();
}

document.querySelectorAll('nav a').forEach(a => {
  a.addEventListener('click', e => {
    const target = a.getAttribute('href');
    if (!target || !target.startsWith('#')) return; // allow normal navigation for page links
    e.preventDefault();
    if (target === '#library') activeCategory = null;
    const el = document.querySelector(target);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  });
});

window.addEventListener('focus', () => { reloadContent(); renderAll(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) { reloadContent(); renderAll(); } });
// setInterval(() => { reloadContent(); renderAll(); }, 8000); // disabled to avoid reloading embeds
