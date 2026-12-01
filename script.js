/* =========================================================
   SOLANI PORTFOLIO — Data & interactions
   Untuk memperbarui isi portfolio, edit object portfolioData
   di bawah. Setiap item memiliki ID unik.
   ========================================================= */

const portfolioData = {
  // EXPERIENCE: tambahkan, edit, atau hapus objek pengalaman di array ini.
  experiences: [
    {
      id: "pentacore-qa",
      organization: "PentaCore Dynamics",
      role: "Quality Assurance (QA)",
      category: "QUALITY ASSURANCE",
      period: "Oktober 2026 - Sekarang",
      summary: "Mendukung kualitas fitur aplikasi melalui perencanaan skenario pengujian, functional testing, dan validasi API.",
      details: [
        "Menyusun test scenario dan test case berdasarkan Scope dan Acceptance Criteria (AC) dari Product Manager untuk fitur Authentication dan Event Management.",
        "Melakukan pengujian fungsional pada Frontend dan Backend API untuk fitur Authentication (Login, Logout, dan RBAC), serta pengujian bertahap pada fitur Event Management (Event Creation, Modification, dan Deletion).",
        "Menggunakan Swagger dan Postman untuk pengujian endpoint API serta validasi respons."
      ],
      tools: ["Postman", "Swagger", "Manual Testing", "Functional Testing", "API Testing", "Test Scenario & Test Case"]
    },
    {
      id: "bps-intern",
      organization: "BPS Kota Surakarta",
      role: "Web Development Intern",
      category: "PROFESSIONAL EXPERIENCE",
      period: "Juli – Agustus 2024",
      summary: "Mengembangkan aplikasi web disposisi surat masuk untuk mendukung pengelolaan surat dan proses disposisi.",
      details: [
        "Mengembangkan aplikasi web disposisi surat masuk menggunakan PHP, CodeIgniter 3 (CI3), dan MySQL.",
        "Menganalisis kebutuhan pengguna serta mengembangkan fitur dan antarmuka untuk dua peran pengguna, yaitu Admin dan Operator, menggunakan HTML, CSS, dan JavaScript.",
        "Merancang diagram UML, menyusun basis data, serta menerapkan tahapan pengembangan sistem menggunakan metode SDLC Waterfall.",
        "Melakukan pengujian fungsional menggunakan metode Black Box Testing serta membantu pengolahan data survei dan basis data BPS Kota Surakarta."
      ],
      tools: ["PHP", "CodeIgniter 3", "MySQL", "HTML", "CSS", "JavaScript", "UML", "Black Box Testing"]
    },
    {
      id: "kkn-danasri",
      organization: "KKN Desa Danasri",
      role: "Pelayanan Desa dan Media",
      category: "COMMUNITY ENGAGEMENT",
      period: "Januari – Februari 2025",
      summary: "Terlibat dalam pemutakhiran data kependudukan, pengelolaan media informasi desa, dan dukungan administrasi.",
      details: [
        "Melakukan pemutakhiran data kependudukan pada website desa berdasarkan Kartu Keluarga (KK), termasuk menambahkan anggota keluarga baru dan memperbarui status data warga yang telah meninggal.",
        "Mengelola dan memperbarui konten website serta media sosial desa (Instagram dan TikTok), termasuk editing foto dan video untuk publikasi informasi dan dokumentasi kegiatan.",
        "Mendukung pelayanan administrasi desa serta pengelolaan arsip dokumen digital menggunakan Google Drive."
      ],
      tools: ["Website Desa", "Instagram", "TikTok", "Google Drive", "Editing Foto & Video"]
    },
    {
      id: "seeo-hrd",
      organization: "SEEO (Soedirman Engineering Entrepreneurship Organization)",
      role: "Human Resources Department (HRD)",
      category: "ORGANIZATIONAL EXPERIENCE",
      period: "2023 - 2025",
      summary: "Berkontribusi dalam pengembangan sumber daya manusia, koordinasi program kerja, serta pengawasan organisasi.",
      positions: ["Staff", "Manager", "Dewan Pengawas Organisasi (DPO)"],
      details: [
        "Melakukan proses rekrutmen anggota baru dan pengembangan sumber daya manusia melalui program Upgrading, Entrepreneur Class, pelatihan, dan webinar untuk meningkatkan kemampuan soft skills dan hard skills anggota.",
        "Mengoordinasikan dan memantau pelaksanaan program kerja departemen, serta membantu mengidentifikasi dan menyelesaikan kendala dalam kegiatan organisasi.",
        "Melakukan pengawasan dan evaluasi terhadap kinerja pengurus serta pelaksanaan program kerja organisasi."
      ],
      tools: ["Recruitment", "Human Resource Development", "Program Coordination", "Evaluation"]
    },
    {
      id: "hmif-infinity-wear",
      organization: "HMIF — Divisi Kreasi dan Usaha",
      role: "Ketua Pelaksana Infinity Wear",
      category: "ORGANIZATIONAL EXPERIENCE",
      period: "2023",
      summary: "Memimpin koordinasi pengadaan jaket pengurus, jaket himpunan, dan merchandise HMIF.",
      details: [
        "Mengelola perencanaan dan pelaksanaan proyek pengadaan jaket pengurus, jaket himpunan, serta merchandise HMIF.",
        "Mengoordinasikan tim dan vendor dalam proses pengadaan, produksi, hingga distribusi produk sesuai timeline kegiatan.",
        "Melakukan pencatatan dan pemantauan pesanan, pembayaran, serta penjualan produk untuk mendukung administrasi dan pengelolaan keuangan kegiatan."
      ],
      tools: ["Project Coordination", "Vendor Coordination", "Order Administration"]
    }
  ],

  // PROJECTS: tambahkan maksimal tiga gambar pada properti images, contoh:
  // images: ["assets/images/projects/nama-proyek-1.png", "...-2.png", "...-3.png"]
  projects: [
    {
      id: "ecommerce-analytics",
      title: "Analisis Tren dan Pola Penjualan E-Commerce Multi-Platform",
      client: "Tugas Akhir | Studi Kasus EraTextile | 2026",
      category: "DATA ANALYTICS & WEB DEVELOPMENT",
      description: "Aplikasi berbasis website untuk menganalisis tren dan pola penjualan produk dari Shopee, Lazada, dan TikTok Shop menggunakan Exploratory Data Analysis (EDA) dan algoritma K-Medoids.",
      contribution: "Data Analyst & Web Developer. Bertanggung jawab pada pengolahan data, eksplorasi, visualisasi, clustering, evaluasi, dan pengembangan aplikasi analisis berbasis web.",
      technologies: ["Python", "Streamlit", "MySQL", "Pandas", "Scikit-learn"],
      images: [
        "assets/images/projects/Analisis3.png",
        "assets/images/projects/Analisis1.png",
        "assets/images/projects/Analisis.png"
      ], github: "", demo: "",
      details: [
        "Mengolah data transaksi penjualan dari tiga platform e-commerce menggunakan Python.",
        "Melakukan data cleaning, preprocessing, dan transformasi data untuk mempersiapkan dataset.",
        "Melakukan Exploratory Data Analysis (EDA) untuk mengidentifikasi karakteristik, distribusi, dan pola penjualan.",
        "Menerapkan algoritma K-Medoids untuk mengelompokkan data penjualan menjadi beberapa cluster.",
        "Mengevaluasi kualitas clustering menggunakan Silhouette Score dan Davies-Bouldin Index.",
        "Mengembangkan aplikasi Streamlit yang mengintegrasikan pengolahan data, EDA, clustering, visualisasi, dan evaluasi.",
        "Mengolah 23.463 data awal menjadi 14.699 data akhir dengan 8 atribut; menghasilkan 2 cluster dengan Silhouette Score 0,7731 dan Davies-Bouldin Index 0,3151."
      ]
    },
    {
      id: "sosmedcare",
      title: "SOSMEDCARE — Sistem Pakar Deteksi Kecanduan Media Sosial",
      client: "Proyek kelompok akademik", category: "WEB DEVELOPMENT",
      description: "Pengembangan aplikasi sistem pakar berbasis web untuk mendukung proses deteksi kecanduan media sosial dengan tiga jenis pengguna: Admin, Pakar, dan User.",
      contribution: "UI/UX, Frontend & Backend Developer.",
      technologies: ["Laravel", "PHP", "Laravel Blade", "HTML", "CSS", "JavaScript", "SQLite"],
      images: [
        "assets/images/projects/SosmedCare-Admin.png",
        "assets/images/projects/SosmedCare-Dash.png",
        "assets/images/projects/SosmedCare-UI.png"
      ], github: "", demo: "",
      details: [
        "Berkolaborasi dalam pengembangan website sistem pakar menggunakan Laravel dan SQLite.",
        "Berkontribusi dalam perancangan UI/UX dan alur pengguna.",
        "Mengembangkan antarmuka menggunakan Laravel Blade, HTML, CSS, dan JavaScript berdasarkan pembagian fitur atau halaman dalam tim.",
        "Berkontribusi dalam pengembangan Backend serta integrasi logika sistem dan basis data.",
        "Menyesuaikan fungsionalitas aplikasi dengan kebutuhan Admin, Pakar, dan User."
      ]
    },
    {
      id: "erp-scm-restoran",
      title: "ERP_SCM-Restoran — Supply Chain Management",
      client: "Proyek akademik", category: "SYSTEM ANALYSIS & WEB DEVELOPMENT",
      description: "Perancangan sistem ERP berbasis Supply Chain Management untuk mendukung pengelolaan rantai pasokan bahan baku restoran dari pengadaan hingga distribusi ke cabang.",
      contribution: "Analisis kebutuhan dan perancangan sistem.",
      technologies: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
      images: [
        "assets/images/projects/SCM-Supplyer.png",
        "assets/images/projects/SCM-Home.png",
        "assets/images/projects/SCM-UI.png"
      ], github: "", demo: "",
      details: [
        "Merancang proses Procurement, Inventory Management, Distribution Management, Production Management, dan Reporting & Analysis.",
        "Menyusun kebutuhan pengguna dan kebutuhan fungsional sistem.",
        "Membuat Business Flowchart untuk proses distribusi, transfer antarcabang, pemesanan bahan baku, dan pengecekan stok.",
        "Merancang Software Architecture untuk menggambarkan struktur dan interaksi antarkomponen sistem.",
        "Sistem dirancang dengan hak akses Manajer Restoran, Manajer Gudang, dan Supplier."
      ]
    },
    {
      id: "destinycafe", title: "DestinyCafe — Website Profil dan Layanan Online Kafe",
      client: "Proyek akademik", category: "WEB DEVELOPMENT",
      description: "Website profil kafe dan layanan online pelanggan yang dilengkapi informasi kafe, manajemen menu, reservasi, ulasan, kontak, dan dashboard Admin.",
      contribution: "Web Developer.", technologies: ["PHP", "CodeIgniter 3", "MySQL"],
      images: [
        "assets/images/projects/DestinyCafe-Admin.png",
        "assets/images/projects/DestinyCafe-Menu.png",
        "assets/images/projects/DestinyCafe-Home.png"
      ], github: "", demo: "",
      details: [
        "Mengembangkan halaman profil kafe yang menampilkan informasi, event, galeri, dan ulasan pelanggan.",
        "Menyediakan manajemen menu makanan dan minuman, pencarian, serta detail produk.",
        "Mengembangkan fitur reservasi online dan ulasan pelanggan berupa rating serta pesan.",
        "Menyediakan formulir kontak untuk pengiriman pesan kepada pihak kafe.",
        "Membangun Dashboard Admin untuk mengelola menu, reservasi, ulasan, dan pesan pelanggan.",
        "Menyediakan registrasi, login, pengelolaan profil pelanggan, dan logout."
      ]
    },
    {
      id: "nuviera", title: "Nuviera — Digital Wedding Invitation",
      client: "Personal project", category: "WEB DEVELOPMENT",
      description: "Proyek personal pengembangan undangan pernikahan digital dengan dua template yang memiliki tampilan dan karakter desain berbeda.",
      contribution: "Frontend & Backend Developer (Personal Project).",
      technologies: ["HTML", "CSS", "JavaScript", "Supabase"],
      images: [
        "assets/images/projects/Nuviera3.png",
        "assets/images/projects/Nuviera2.png",
        "assets/images/projects/Nuviera1.png"
      ], github: "", demo: "",
      details: [
        "Mengembangkan dua template undangan digital menggunakan HTML, CSS, dan JavaScript.",
        "Membuat personalisasi nama tamu melalui parameter URL.",
        "Mengembangkan fitur RSVP dan ucapan tamu.",
        "Mengintegrasikan Supabase sebagai basis data informasi undangan, RSVP, dan ucapan.",
        "Mengembangkan navigasi undangan, animasi, dan pemutar musik."
      ]
    },
    {
      id: "disposisi-bps", title: "Sistem Informasi Disposisi Surat Masuk",
      client: "Proyek magang | BPS Kota Surakarta", category: "WEB DEVELOPMENT",
      description: "Aplikasi web untuk membantu pengelolaan surat masuk dan proses disposisi di BPS Kota Surakarta.",
      contribution: "Web Development Intern. Berkontribusi pada analisis kebutuhan, perancangan, pengembangan fitur, basis data, dan pengujian.",
      technologies: ["PHP", "CodeIgniter 3", "MySQL", "HTML", "CSS", "JavaScript"],
      images: [
        "assets/images/projects/Dokumentasi.jpeg",
        "assets/images/projects/web BPS.jpeg",
        "assets/images/projects/BPS-Operator.png"
      ], github: "", demo: "",
      details: [
        "Mengembangkan aplikasi web disposisi surat masuk menggunakan PHP, CodeIgniter 3, dan MySQL.",
        "Menganalisis kebutuhan pengguna serta mengembangkan fitur dan antarmuka untuk Admin dan Operator.",
        "Merancang diagram UML dan basis data serta menerapkan tahapan SDLC Waterfall.",
        "Melakukan pengujian fungsional menggunakan Black Box Testing."
      ]
    },
    {
      id: "quality-assurance", title: "Quality Assurance (Manual Testing)",
      client: "Volunteer | PentaCoce Dynamics", category: "QUALITY ASSURANCE",
      description: "Kegiatan pengujian perangkat lunak untuk memastikan fungsionalitas fitur Authentication dan Event Management berjalan sesuai Scope dan Acceptance Criteria (AC) yang ditetapkan Product Manager.",
      contribution: "Quality Assurance (Manual Testing)",
      technologies: ["Postman", "Swagger"],
      images: [
        "assets/images/projects/PentaCore Dynamics.png",
        "assets/images/projects/EventSpace-AuthQa.png",
        "assets/images/projects/EventSpace-DraftEventQA.png"
      ], github: "", demo: "",
      details: [
        "Menyusun test scenario dan test case berdasarkan Scope dan Acceptance Criteria (AC) dari Product Manager untuk fitur Authentication dan Event Management.",
        "Melakukan pengujian fungsional pada Frontend dan Backend API untuk fitur Authentication (Login, Logout, dan RBAC), serta pengujian bertahap pada fitur Event Management (Event Creation, Modification, dan Deletion).",
        "Menggunakan Swagger dan Postman untuk pengujian endpoint API serta validasi respons."
      ]
    }
  ],

  // TECHNICAL SKILLS: seluruh skill teknis berada dalam satu kategori utama.
  technicalSkills: [
    "Python", "PHP", "JavaScript", "HTML", "CSS", "Laravel", "CodeIgniter 3",
    "Streamlit", "Exploratory Data Analysis (EDA)", "K-Medoids", "MySQL", "SQLite",
    "Microsoft Excel", "Microsoft Word", "Git/GitHub", "VS Code", "Google Colab",
    "Laragon", "Postman", "Swagger", "Figma", "Canva", "Draw.io"
  ],

  // SOFT SKILLS: tambahkan nama skill sebagai string baru.
  softSkills: [
    "Komunikasi", "Kerja Sama Tim", "Berpikir Analitis", "Pemecahan Masalah",
    "Manajemen Waktu", "Ketelitian", "Adaptabilitas"
  ],

  // CERTIFICATES & ACHIEVEMENTS: image boleh dikosongkan sampai gambar asli tersedia.
  certificates: [
    {
      id: "wisudawan-terbaik",
      title: "Wisudawan Terbaik Program Studi Informatika",
      issuer: "Fakultas Teknik",
      year: "2026",
      type: "ACHIEVEMENT",
      image: "assets/images/certificates/WisudawanTerbaik.jpg",
      url: "assets/images/certificates/WisudawanTerbaik.jpg"
    },
    {
      id: "seeo-manager-hr",
      title: "Manager Human Resource SEEO",
      issuer: "SEEO",
      year: "2024",
      type: "ORGANIZATION",
      image: "assets/images/certificates/Manager HR.jpg",
      url: ""
    },
    {
      id: "seeo-entclass",
      title: "Entrepreneur Class SEEO",
      issuer: "SEEO",
      year: "2024",
      type: "ORGANIZATION",
      image: "assets/images/certificates/Entrepreneur Class.png",
      url: ""
    },
    {
      id: "seeo-staff-hr",
      title: "Staff Human Resource SEEO",
      issuer: "SEEO",
      year: "2023",
      type: "ORGANIZATION",
      image: "assets/images/certificates/Staff HR.jpg",
      url: ""
    },
    {
      id: "hmif-documentation",
      title: "Divisi Kreasi & Usaha HMIF",
      issuer: "HMIF",
      year: "2023",
      type: "ORGANIZATION",
      image: "assets/images/certificates/HMIF.jpg",
      url: ""
    },
    {
      id: "seeo-peserta-ukmk",
      title: "Peserta UKMK Internship",
      issuer: "SEEO",
      year: "2022",
      type: "ORGANIZATION",
      image: "assets/images/certificates/Peserta UKMK.jpg",
      url: ""
    },
    {
      id: "qa-fundamental-myskill",
      title: "Quality Assurance Fundamental",
      issuer: "MySkill",
      year: "2026",
      type: "CERTIFICATE",
      image: "assets/images/certificates/QA-Fundamental.jpg",
      url: ""
    },
    {
      id: "qa-technique-myskill",
      title: "QA Technique ( Test Level & Test Type )",
      issuer: "MySkill",
      year: "2026",
      type: "CERTIFICATE",
      image: "assets/images/certificates/QA-Technique.jpg",
      url: ""
    },
    
    {
      id: "coding-camp-revou",
      title: "Coding Camp Software Engineer",
      issuer: "RevoU",
      year: "2026",
      type: "CERTIFICATE",
      image: "assets/images/certificates/CodingCamp-SoftwereEngineer.jpg",
      url: ""
    },
    {
      id: "fullstack-dibimbing",
      title: "Event Online Fullstack Web Development",
      issuer: "Dibimbing",
      year: "2026",
      type: "CERTIFICATE",
      image: "assets/images/certificates/Fullstack Web - Dibimbing.jpg",
      url: "https://drive.google.com/file/d/1M7Q4Xe-_JEHlvR3QLLkuZ--_HvrpT2an/view?usp=sharing"
    },
    {
      id: "fullstack-harisenin",
      title: "Full-Stack Web Development",
      issuer: "Harisenin.com",
      year: "2026",
      type: "CERTIFICATE",
      image: "assets/images/certificates/FullStack-Harisenin.png",
      url: "https://drive.google.com/file/d/1xTy9cmtW73hn1_mbpDZoE0fpNQX1zs4C/view?usp=drive_link"
    },

    {
      id: "data-analytics-revou",
      title: "Data Analytics",
      issuer: "RevoU",
      year: "2026",
      type: "CERTIFICATE",
      image: "assets/images/certificates/DataAnalytics _ RevoU.jpg",
      url: "https://drive.google.com/file/d/1-PFJLx5XgDHFhoyXE8tUb8PqvEUA41pG/view?usp=sharing"
    },
    {
      id: "data-science-sinau",
      title: "Data Science End-to-End dan Integrasi ke Web",
      issuer: "Sinau Jogja",
      year: "2025",
      type: "CERTIFICATE",
      image: "assets/images/certificates/Data Science End to End dan Integrasi ke Web.jpg",
      url: "https://drive.google.com/file/d/1DE0VBM_MSddjau6xo9hb54pwHyN_GGkh/view?usp=sharing"
    }
  ]
};

// Helper: escape data sebelum dimasukkan ke HTML agar teks tidak dianggap markup.
function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function renderExperiences() {
  const container = document.getElementById("experienceList");
  if (!container) return;
  container.innerHTML = "";

  if (!portfolioData.experiences.length) {
    container.innerHTML = '<p class="empty-state">Pengalaman akan ditampilkan di sini.</p>';
    return;
  }

  portfolioData.experiences.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "experience-card reveal";
    const period = item.period ? escapeHTML(item.period) : "Periode tidak dicantumkan";
    const positions = item.positions?.length
      ? `<div class="experience-positions">${item.positions.map(position => `<span class="position-chip">${escapeHTML(position)}</span>`).join("")}</div>` : "";
    const tools = item.tools?.length
      ? `<div class="tag-row">${item.tools.map(tool => `<span class="mini-tag">${escapeHTML(tool)}</span>`).join("")}</div>` : "";
    card.innerHTML = `
      <div class="experience-meta">
        <span class="period">${period}</span>
        <h3>${escapeHTML(item.organization)}</h3>
        <p>${escapeHTML(item.category || "EXPERIENCE")}</p>
      </div>
      <div class="experience-content">
        <h4>${escapeHTML(item.role)}</h4>
        <p class="experience-summary">${escapeHTML(item.summary || "")}</p>
        ${positions}
        <div class="experience-extra" id="experience-extra-${escapeHTML(item.id)}" hidden>
          <ul class="experience-detail">${(item.details || []).map(detail => `<li>${escapeHTML(detail)}</li>`).join("")}</ul>
        </div>
        ${tools}
        ${(item.details || []).length ? `<button class="expand-button" type="button" aria-expanded="false" aria-controls="experience-extra-${escapeHTML(item.id)}">Lihat selengkapnya +</button>` : ""}
      </div>`;
    container.appendChild(card);
    const button = card.querySelector(".expand-button");
    if (button) {
      button.addEventListener("click", () => {
        const detail = card.querySelector(".experience-extra");
        const isOpen = button.getAttribute("aria-expanded") === "true";
        button.setAttribute("aria-expanded", String(!isOpen));
        detail.hidden = isOpen;
        button.textContent = isOpen ? "Lihat selengkapnya +" : "Tutup detail −";
      });
    }
  });
  observeReveals();
}

function projectImages(project) {
  const images = Array.isArray(project.images) ? project.images.filter(Boolean).slice(0, 3) : [];
  if (!images.length && project.image) images.push(project.image);
  return images;
}

function projectImageTile(src, title, index, compact = false) {
  const label = `Gambar ${index + 1}`;
  return compact ? `<span class="project-stack-card" aria-hidden="true">
    ${src ? `<img src="${escapeHTML(src)}" alt="${escapeHTML(title)} — ${label}" onerror="this.style.display='none';this.nextElementSibling.hidden=false">` : ""}
    <span class="image-placeholder" ${src ? "hidden" : ""}><b>${index + 1}</b><small>${label}</small></span>
  </span>` : `<button class="project-gallery-thumb" type="button" data-image-index="${index}" aria-label="Lihat ${label} ${escapeHTML(title)}">
    ${src ? `<img src="${escapeHTML(src)}" alt="${escapeHTML(title)} — ${label}" onerror="this.style.display='none';this.nextElementSibling.hidden=false">` : ""}
    <span class="image-placeholder" ${src ? "hidden" : ""}><b>${index + 1}</b><small>${label}</small></span>
  </button>`;
}

function renderProjects() {
  const container = document.getElementById("projectGrid");
  if (!container) return;
  container.innerHTML = "";
  if (!portfolioData.projects.length) {
    container.innerHTML = '<p class="empty-state">Proyek akan ditampilkan di sini.</p>';
    return;
  }

  portfolioData.projects.forEach(project => {
    const card = document.createElement("article");
    card.className = "project-card reveal";
    const images = projectImages(project);
    const stackMarkup = [0, 1, 2].map(index => projectImageTile(images[index] || "", project.title, index, true)).join("");
    const tags = (project.technologies || []).map(tech => `<span class="mini-tag">${escapeHTML(tech)}</span>`).join("");
    const github = project.github ? `<a class="project-external" href="${escapeHTML(project.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>` : "";
    const demo = project.demo ? `<a class="project-external" href="${escapeHTML(project.demo)}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>` : "";
    card.innerHTML = `
      <div class="project-visual">
        <button class="project-image-stack" type="button" aria-label="Buka galeri ${escapeHTML(project.title)}">${stackMarkup}<span class="stack-count">3 <small>foto</small></span></button>
      </div>
      <div class="project-body">
        <p class="project-category">${escapeHTML(project.category || "PROJECT")}</p>
        <h3>${escapeHTML(project.title)}</h3>
        <p>${escapeHTML(project.description || "")}</p>
        <div class="tag-row">${tags}</div>
        <div class="project-actions"><button class="project-link" type="button">Detail Proyek ↗</button>${github}${demo}</div>
      </div>`;
    const openGallery = index => openProjectGallery(project, index);
    card.querySelector(".project-image-stack").addEventListener("click", () => openGallery(0));
    card.querySelector(".project-link").addEventListener("click", () => {
      const detailGallery = [0, 1, 2].map(index => projectImageTile(images[index] || "", project.title, index, false)).join("");
      openDetail({
        kicker: project.category || "PROJECT",
        title: project.title,
        body: `<p>${escapeHTML(project.description || "")}</p><p><strong>Peran / kontribusi:</strong> ${escapeHTML(project.contribution || "Belum ditambahkan.")}</p><p><strong>Studi kasus / klien:</strong> ${escapeHTML(project.client || "—")}</p><h4>Galeri Proyek</h4><div class="project-detail-gallery">${detailGallery}</div><p class="gallery-caption">Pilih gambar untuk melihat tampilan lebih besar. Ganti placeholder dengan dokumentasi proyek milikmu.</p><h4>Kontribusi dan proses pengerjaan</h4><ul>${(project.details || []).map(detail => `<li>${escapeHTML(detail)}</li>`).join("")}</ul><p><strong>Teknologi:</strong> ${escapeHTML((project.technologies || []).join(", "))}</p>`
      });
      document.querySelectorAll("#dialogContent .project-gallery-thumb").forEach(button => button.addEventListener("click", () => openGallery(Number(button.dataset.imageIndex))));
    });
    container.appendChild(card);
  });
  observeReveals();
}

let activeProjectGallery = null;
let activeProjectImageIndex = 0;
function openProjectGallery(project, index = 0) {
  activeProjectGallery = project;
  activeProjectImageIndex = Math.max(0, Math.min(index, 2));
  renderProjectGallery();
  const dialog = document.getElementById("projectGalleryDialog");
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
  document.body.classList.add("dialog-open");
}

function renderProjectGallery() {
  if (!activeProjectGallery) return;
  const images = projectImages(activeProjectGallery);
  const src = images[activeProjectImageIndex] || "";
  const image = document.getElementById("projectGalleryImage");
  const placeholder = document.getElementById("projectGalleryPlaceholder");
  image.hidden = !src;
  image.src = src || "";
  image.alt = `${activeProjectGallery.title} — Gambar ${activeProjectImageIndex + 1}`;
  image.onerror = () => { image.hidden = true; placeholder.hidden = false; };
  placeholder.hidden = Boolean(src);
  placeholder.innerHTML = `<b>${activeProjectImageIndex + 1}</b><span>Gambar ${activeProjectImageIndex + 1}</span><small>Tambahkan file gambar proyek pada folder assets/images/projects/</small>`;
  document.getElementById("projectGalleryTitle").textContent = activeProjectGallery.title;
  document.getElementById("projectGalleryCount").textContent = `${activeProjectImageIndex + 1} / 3`;
  document.getElementById("projectGalleryPrev").disabled = activeProjectImageIndex === 0;
  document.getElementById("projectGalleryNext").disabled = activeProjectImageIndex === 2;
  document.querySelectorAll(".project-gallery-dot").forEach((dot, i) => dot.classList.toggle("active", i === activeProjectImageIndex));
}


function renderTechnicalSkills() {
  const container = document.getElementById("technicalSkills");
  if (!container) return;
  container.innerHTML = portfolioData.technicalSkills.length
    ? portfolioData.technicalSkills.map(skill => `<span class="skill-tag">${escapeHTML(skill)}</span>`).join("")
    : '<p class="empty-state">Technical Skills belum ditambahkan.</p>';
}

function renderSoftSkills() {
  const container = document.getElementById("softSkills");
  if (!container) return;
  container.innerHTML = portfolioData.softSkills.length
    ? portfolioData.softSkills.map(skill => `<span class="skill-tag">${escapeHTML(skill)}</span>`).join("")
    : '<p class="empty-state">Soft Skills belum ditambahkan.</p>';
}

let certificateIndex = 0;
let certificateVisible = 3;
let certificateTouchStart = 0;

function getCertificateVisible() {
  if (window.innerWidth <= 440) return 1;
  if (window.innerWidth <= 700) return 2;
  return 3;
}

function renderCertificates() {
  const track = document.getElementById("certificateTrack");
  const dots = document.getElementById("certificateDots");
  const count = document.getElementById("certificateCount");
  if (!track || !dots) return;
  track.innerHTML = "";
  dots.innerHTML = "";
  certificateVisible = getCertificateVisible();
  const items = portfolioData.certificates;

  if (count) count.textContent = `${items.length} item`;
  if (!items.length) {
    track.innerHTML = '<p class="empty-state">Belum ada sertifikat atau pencapaian yang ditambahkan.</p>';
    updateCertificateControls();
    return;
  }

  items.forEach(item => {
    const card = document.createElement("article");
    card.className = "certificate-card";
    const art = document.createElement("div");
    art.className = "certificate-art";
    art.setAttribute("role", "button");
    art.setAttribute("tabindex", "0");
    art.setAttribute("aria-label", `Pratinjau ${item.title}`);
    if (item.image) {
      const img = document.createElement("img");
      img.src = item.image;
      img.alt = `Gambar ${item.title}`;
      img.addEventListener("error", () => {
        img.remove();
        art.insertAdjacentHTML("beforeend", '<div class="certificate-placeholder"><span>✧</span><small>CERTIFICATE / ACHIEVEMENT</small></div>');
      });
      art.appendChild(img);
    } else {
      art.innerHTML = '<div class="certificate-placeholder"><span>✧</span><small>CERTIFICATE / ACHIEVEMENT</small></div>';
    }
    const info = document.createElement("div");
    info.className = "certificate-info";
    info.innerHTML = `<h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.issuer || "")}</p>${item.year ? `<p class="cert-year">${escapeHTML(item.year)}</p>` : ""}${item.url ? `<a class="certificate-link" href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">Lihat Sertifikat ↗</a>` : ""}`;
    card.append(art, info);
    track.appendChild(card);

    const showImage = () => {
      if (item.image) openLightbox(item.image, item.title);
      else openDetail({ kicker: item.type || "CERTIFICATE", title: item.title, body: `<p>${escapeHTML(item.issuer || "")}${item.year ? ` · ${escapeHTML(item.year)}` : ""}</p><p>Gambar dokumentasi dapat ditambahkan melalui properti <code>image</code> pada data sertifikat di <code>script.js</code>.</p>${item.url ? `<p><a class="project-link" href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">Buka sertifikat ↗</a></p>` : ""}` });
    };
    art.addEventListener("click", showImage);
    art.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); showImage(); }
    });
  });

  const pages = Math.max(1, Math.ceil(items.length / certificateVisible));
  for (let i = 0; i < pages; i++) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = `carousel-dot${i === 0 ? " active" : ""}`;
    dot.setAttribute("aria-label", `Ke halaman sertifikat ${i + 1}`);
    dot.addEventListener("click", () => { certificateIndex = i; updateCertificateCarousel(); });
    dots.appendChild(dot);
  }
  certificateIndex = Math.min(certificateIndex, pages - 1);
  updateCertificateCarousel();
}

function updateCertificateCarousel() {
  const track = document.getElementById("certificateTrack");
  const dots = [...document.querySelectorAll(".carousel-dot")];
  if (!track) return;
  const firstCard = track.querySelector(".certificate-card");
  if (!firstCard) return;
  const gap = parseFloat(getComputedStyle(track).gap) || 0;
  const step = firstCard.getBoundingClientRect().width + gap;
  track.style.transform = `translateX(${-certificateIndex * certificateVisible * step}px)`;
  dots.forEach((dot, index) => dot.classList.toggle("active", index === certificateIndex));
  updateCertificateControls();
}

function updateCertificateControls() {
  const maxIndex = Math.max(0, Math.ceil(portfolioData.certificates.length / certificateVisible) - 1);
  const previous = document.getElementById("certPrev");
  const next = document.getElementById("certNext");
  if (previous) previous.disabled = certificateIndex <= 0 || maxIndex === 0;
  if (next) next.disabled = certificateIndex >= maxIndex || maxIndex === 0;
}

function openDetail({ kicker = "DETAIL", title = "", body = "" }) {
  const dialog = document.getElementById("detailDialog");
  const content = document.getElementById("dialogContent");
  content.innerHTML = `<p class="dialog-kicker">${escapeHTML(kicker)}</p><h2 class="dialog-title" id="dialogTitle">${escapeHTML(title)}</h2><div class="dialog-body">${body}</div>`;
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
  document.body.classList.add("dialog-open");
}

function openLightbox(src, title) {
  const dialog = document.getElementById("lightboxDialog");
  const image = document.getElementById("lightboxImage");
  image.src = src;
  image.alt = `Pratinjau ${title}`;
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
  document.body.classList.add("dialog-open");
}

function closeDialog(dialog) {
  if (dialog?.close) dialog.close();
  else dialog?.removeAttribute("open");
  if (!document.querySelector("dialog[open]")) document.body.classList.remove("dialog-open");
}

function observeReveals() {
  const elements = document.querySelectorAll(".reveal:not([data-observed])");
  if (!("IntersectionObserver" in window)) {
    elements.forEach(element => element.classList.add("is-visible"));
    return;
  }
  elements.forEach(element => {
    element.dataset.observed = "true";
    revealObserver.observe(element);
  });
}
const revealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver(entries => entries.forEach(entry => {
      entry.target.classList.toggle("is-visible", entry.isIntersecting);
    }), { threshold: 0.12 })
  : null;

function initNavigation() {
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");
  const links = [...document.querySelectorAll(".nav-link")];

  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    menu.classList.toggle("open", !expanded);
  });
  links.forEach(link => link.addEventListener("click", () => {
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));

  const sections = ["home", "about", "experience", "projects", "skills", "contact"]
    .map(id => document.getElementById(id)).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => navObserver.observe(section));
  }
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("contactMessage").value.trim();
    const subject = encodeURIComponent(`Pesan portfolio dari ${name}`);
    const body = encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`);
    status.textContent = "Aplikasi email akan dibuka. Silakan periksa dan kirim pesan dari aplikasi email Anda.";
    window.location.href = `mailto:laniisa2207@gmail.com?subject=${subject}&body=${body}`;
  });
}

function initCarousel() {
  document.getElementById("certPrev").addEventListener("click", () => {
    certificateIndex = Math.max(0, certificateIndex - 1);
    updateCertificateCarousel();
  });
  document.getElementById("certNext").addEventListener("click", () => {
    const max = Math.max(0, Math.ceil(portfolioData.certificates.length / certificateVisible) - 1);
    certificateIndex = Math.min(max, certificateIndex + 1);
    updateCertificateCarousel();
  });
  const viewport = document.getElementById("certificateViewport");
  viewport.addEventListener("touchstart", event => { certificateTouchStart = event.changedTouches[0].screenX; }, { passive: true });
  viewport.addEventListener("touchend", event => {
    const delta = event.changedTouches[0].screenX - certificateTouchStart;
    if (Math.abs(delta) > 45) {
      const max = Math.max(0, Math.ceil(portfolioData.certificates.length / certificateVisible) - 1);
      certificateIndex = Math.min(max, Math.max(0, certificateIndex + (delta < 0 ? 1 : -1)));
      updateCertificateCarousel();
    }
  }, { passive: true });
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => renderCertificates(), 120);
  });
}

function initDialogs() {
  const detail = document.getElementById("detailDialog");
  const lightbox = document.getElementById("lightboxDialog");
  document.getElementById("dialogClose").addEventListener("click", () => closeDialog(detail));
  document.getElementById("lightboxClose").addEventListener("click", () => closeDialog(lightbox));
  const projectGallery = document.getElementById("projectGalleryDialog");
  document.getElementById("projectGalleryClose").addEventListener("click", () => closeDialog(projectGallery));
  document.getElementById("projectGalleryPrev").addEventListener("click", () => { activeProjectImageIndex = Math.max(0, activeProjectImageIndex - 1); renderProjectGallery(); });
  document.getElementById("projectGalleryNext").addEventListener("click", () => { activeProjectImageIndex = Math.min(2, activeProjectImageIndex + 1); renderProjectGallery(); });
  document.querySelectorAll(".project-gallery-dot").forEach((dot, i) => dot.addEventListener("click", () => { activeProjectImageIndex = i; renderProjectGallery(); }));
  [detail, lightbox, projectGallery].forEach(dialog => {
    dialog.addEventListener("click", event => {
      if (event.target === dialog) closeDialog(dialog);
    });
    dialog.addEventListener("close", () => {
      if (!document.querySelector("dialog[open]")) document.body.classList.remove("dialog-open");
    });
  });
}

function initBackToTop() {
  const button = document.getElementById("backToTop");
  window.addEventListener("scroll", () => button.classList.toggle("visible", window.scrollY > 500), { passive: true });
  button.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

document.addEventListener("DOMContentLoaded", () => {
  renderExperiences();
  renderProjects();
  renderTechnicalSkills();
  renderSoftSkills();
  renderCertificates();
  initNavigation();
  initContactForm();
  initCarousel();
  initDialogs();
  initBackToTop();
  observeReveals();
  document.getElementById("currentYear").textContent = new Date().getFullYear();
});