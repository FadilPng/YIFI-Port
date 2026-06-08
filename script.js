/* ====================================================
   WEBDEV STUDIO - Main JavaScript
   ==================================================== */

// ============ DATA ============
const slidesData = [
  {
    title: ["Make Your", "Ide Come", "True"],
    desc: "Kami membantu Anda mewujudkan ide menjadi aplikasi web yang modern dan responsif.",
    image: "assets/1.jpeg",
  },
  {
    title: ["Build Your", "Dream", "Website"],
    desc: "Desain menarik, performa cepat, dan kode yang bersih untuk produk digital Anda.",
    image: "assets/2.jpeg",
  },
  {
    title: ["Let's Create", "Something", "Great"],
    desc: "Tim profesional kami siap mengubah visi Anda menjadi kenyataan digital.",
    image: "assets/3.jpeg",
  },
];

const projectsData = {
  1: {
    title: "Project 1 - Landing Page Patompo",
    label: "Landing Page",
    desc: "ge modern untuk memperkenalkan layanan dan informasi utama secara efektif. Dirancang dengan tampilan responsif, navigasi yang intuitif, serta optimasi pengalaman pengguna untuk meningkatkan interaksi pengunjung.  ",
    tags: ["HTML5", "CSS3", "Javascript", "SUPABASE"],
    url: "https://example.com/project-1",
    image: "assets/patompo.png",
  },
  2: {
    title: "Project 2 - Aplikasi Web",
    label: "Web Application",
    desc: "Aplikasi web yang dikembangkan untuk membantu pengelolaan data dan proses bisnis secara digital. Dilengkapi sistem autentikasi, manajemen data, dashboard interaktif, serta integrasi database yang aman dan efisien.",
    tags: ["HTML5", "CSS3", "JavaScript", "PYTHON"],
    url: "https://example.com/project-2",
    image: "assets/aplikasi web.png",
  },
  3: {
    title: "Project 3 - Aplikasi Mobile",
    label: "Mobile Application",
    desc: "Aplikasi mobile berbasis Android dengan antarmuka modern dan performa optimal. Mendukung berbagai fitur seperti autentikasi pengguna, pengelolaan data, notifikasi, serta integrasi API untuk memberikan pengalaman pengguna yang lebih baik.",
    tags: ["DART", "FLUTTER"],
    url: "https://example.com/project-3",
    image: "assets/aplikasi mobile.png",
  },
};

const projectCards = [
  {
    id: 1,
    title: "Landing Page Patompo",
    subtitle: "Landing Page",
    image: "assets/patompo.png",
  },
  {
    id: 2,
    title: "Aplikasi Web",
    subtitle: "Web Application",
    image: "assets/aplikasi web.png",
  },
  {
    id: 3,
    title: "Aplikasi Mobile",
    subtitle: "Mobile Application",
    image: "assets/aplikasi mobile.png",
  },
];

// ============ HERO SLIDER ============
let currentSlide = 0;
let slideInterval;

const slidesContainer = document.getElementById("slides");
const dotsContainer = document.getElementById("sliderDots");

function renderSlides() {
  if (!slidesContainer || !dotsContainer) return;

  slidesContainer.innerHTML = slidesData
    .map(
      (slide, index) => `
        <div class="slide ${index === 0 ? "active" : ""}" data-slide="${index}">
          <h1 class="slide-title">
            ${slide.title.map((line) => `<span style="display:block">${line}</span>`).join("")}
          </h1>
          <p class="slide-desc">${slide.desc}</p>
        </div>
      `
    )
    .join("");

  dotsContainer.innerHTML = slidesData
    .map(
      (_, index) =>
        `<button class="dot ${index === 0 ? "active" : ""}" data-dot="${index}" aria-label="Go to slide ${index + 1}"></button>`
    )
    .join("");
}

// INI FUNCTION YANG NGUBAH FOTO HERO SESUAI SLIDE
function updateHeroImage(index) {
  const heroPhoto = document.getElementById("heroPhoto");
  const heroPhotoWrap = document.getElementById("heroPhotoWrap");
  const image = slidesData[index]?.image;

  if (!heroPhoto || !heroPhotoWrap || !image) return;

  heroPhotoWrap.classList.remove("image-missing");
  heroPhotoWrap.dataset.missingSrc = image;
  heroPhoto.style.display = "block";
  heroPhoto.src = image;
}

// Dibuat global supaya bisa dicek di console browser: updateHeroImage(0)
window.updateHeroImage = updateHeroImage;

function goToSlide(index) {
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");
  if (!slides.length || !dots.length) return;

  slides[currentSlide]?.classList.remove("active");
  dots[currentSlide]?.classList.remove("active");

  currentSlide = (index + slidesData.length) % slidesData.length;

  slides[currentSlide]?.classList.add("active");
  dots[currentSlide]?.classList.add("active");
  updateHeroImage(currentSlide);
}

function nextSlide() {
  goToSlide(currentSlide + 1);
}

function prevSlide() {
  goToSlide(currentSlide - 1);
}

function startAutoSlide() {
  stopAutoSlide();
  slideInterval = setInterval(nextSlide, 5000);
}

function stopAutoSlide() {
  if (slideInterval) clearInterval(slideInterval);
}

// ============ PROJECTS GRID ============
function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  grid.innerHTML = projectCards
    .map(
      (project) => `
        <div class="project-card" data-project="${project.id}">
          <div class="project-thumb">
            <img
              src="${project.image}"
              alt="Preview ${project.title}"
              loading="lazy"
              onerror="this.style.display='none'; this.parentElement.parentElement.classList.add('image-missing');"
            />
          </div>
          <div class="card-overlay">
            <div class="card-title">${project.title}</div>
            <div class="card-subtitle">${project.subtitle} • Klik untuk detail</div>
          </div>
        </div>
      `
    )
    .join("");
}

// ============ MODAL ============
const modalOverlay = document.getElementById("modalOverlay");

function openProject(id) {
  const project = projectsData[id];
  if (!project) {
    showToast(`Project ${id} belum tersedia`, "info");
    return;
  }

  document.getElementById("modalLabel").textContent = project.label;
  document.getElementById("modalTitle").textContent = project.title;
  document.getElementById("modalDesc").textContent = project.desc;
  document.getElementById("btnVisit").href = project.url;

  const modalImage = document.getElementById("modalImage");
  modalImage.classList.remove("image-missing");
  modalImage.innerHTML = `<img src="${project.image}" alt="Preview ${project.title}" onerror="this.style.display='none'; this.parentElement.classList.add('image-missing');" />`;

  const tagsContainer = document.getElementById("modalTags");
  tagsContainer.innerHTML = project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("");

  modalOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modalOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

// ============ TOAST ============
function showToast(message, type = "success") {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.className = `toast show ${type}`;

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// ============ DOWNLOAD CV ============
function downloadCV() {
  const cvContent = `
============================================================
                    CURRICULUM VITAE
                    WEBDEV STUDIO TEAM
============================================================

PROFIL
-------
Nama        : WebDev Studio
Profesi     : Web Application Developer
Email       : hello@webdevstudio.com
Website     : www.webdevstudio.com
Lokasi      : Indonesia

TENTANG KAMI
------------
Kami adalah tim developer berpengalaman yang berfokus pada
pengembangan aplikasi web modern, responsif, dan berkualitas tinggi.

============================================================
        Terima kasih atas perhatian Anda!
============================================================
`;

  const blob = new Blob([cvContent], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "CV-WebDev-Studio.txt";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  showToast("✓ CV berhasil di-download!", "success");
}

// ============ NAVIGATION ACTIVE STATE ============
function setupNavActive() {
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const targetId = link.getAttribute("href").substring(1);
      const target = document.getElementById(targetId);

      if (target) {
        const navHeight = document.getElementById("navbar").offsetHeight;
        const top = target.offsetTop - navHeight + 1;
        window.scrollTo({ top, behavior: "smooth" });
      }

      navLinks.forEach((navLink) => navLink.classList.remove("active"));
      link.classList.add("active");
    });
  });

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY + 120;
    let currentSection = "";

    sections.forEach((section) => {
      if (scrollY >= section.offsetTop) {
        currentSection = section.getAttribute("id");
      }
    });

    if (currentSection) {
      navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("data-nav") === currentSection) {
          link.classList.add("active");
        }
      });
    }
  });
}

// ============ CONTACT FORM ============
function setupContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const pesan = document.getElementById("pesan").value.trim();

    if (!nama || !email || !pesan) {
      showToast("Mohon lengkapi semua field!", "info");
      return;
    }

    // Kirim via mailto ke yunussalam20@gmail.com
    const tujuan = "yunussalam20@gmail.com";
    const subject = `Project Inquiry dari ${nama}`;
    const body =
      `Halo YIFI Team,\n\n` +
      `${pesan}\n\n` +
      `---\n` +
      `Nama  : ${nama}\n` +
      `Email : ${email}\n`;

    const mailtoUrl = `mailto:${tujuan}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;

    showToast(`✓ Terima kasih ${nama}! Membuka aplikasi email...`, "success");
    form.reset();
  });
}

// ============ MOBILE NAV (HAMBURGER) ============
function setupMobileNav() {
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");
  if (!toggle || !menu) return;

  const closeMenu = () => {
    toggle.classList.remove("is-open");
    menu.classList.remove("is-open");
    document.body.classList.remove("nav-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Buka menu");
  };

  const openMenu = () => {
    toggle.classList.add("is-open");
    menu.classList.add("is-open");
    document.body.classList.add("nav-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Tutup menu");
  };

  toggle.addEventListener("click", () => {
    if (menu.classList.contains("is-open")) closeMenu();
    else openMenu();
  });

  // Tutup pas klik link mana pun
  menu.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Tutup pas resize ke desktop
  window.addEventListener("resize", () => {
    if (window.innerWidth > 860) closeMenu();
  });

  // Tutup pas tekan Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });
}

// ============ INIT ============
document.addEventListener("DOMContentLoaded", () => {
  renderSlides();
  renderProjects();
  updateHeroImage(0);

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  document.getElementById("sliderPrev")?.addEventListener("click", () => {
    prevSlide();
    startAutoSlide();
  });

  document.getElementById("sliderNext")?.addEventListener("click", () => {
    nextSlide();
    startAutoSlide();
  });

  dotsContainer?.addEventListener("click", (event) => {
    const dot = event.target.closest(".dot");
    if (dot) {
      goToSlide(parseInt(dot.dataset.dot));
      startAutoSlide();
    }
  });

  const hero = document.querySelector(".hero");
  hero?.addEventListener("mouseenter", stopAutoSlide);
  hero?.addEventListener("mouseleave", startAutoSlide);

  document.querySelectorAll(".btn-project").forEach((button) => {
    button.addEventListener("click", () => openProject(button.dataset.project));
  });

  document.getElementById("projectsGrid")?.addEventListener("click", (event) => {
    const card = event.target.closest(".project-card");
    if (card) openProject(card.dataset.project);
  });

  document.getElementById("modalClose")?.addEventListener("click", closeModal);
  document.getElementById("btnCloseModal")?.addEventListener("click", closeModal);
  modalOverlay?.addEventListener("click", (event) => {
    if (event.target === modalOverlay) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modalOverlay?.classList.contains("active")) closeModal();
    if (event.key === "ArrowLeft") prevSlide();
    if (event.key === "ArrowRight") nextSlide();
  });

  document.getElementById("btnVisit")?.addEventListener("click", (event) => {
    const url = event.currentTarget.href;
    if (url.includes("example.com")) {
      event.preventDefault();
      showToast("Demo: URL project akan dibuka di tab baru", "info");
    }
  });

  // Tombol Download CV di-disable (CV belum tersedia)
  // document.getElementById("btnDownloadCV")?.addEventListener("click", downloadCV);

  setupNavActive();
  setupContactForm();
  setupMobileNav();
  startAutoSlide();
});
