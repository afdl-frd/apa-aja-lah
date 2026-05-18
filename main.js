const projectData = {
  'pdf-compressor': {
    title: 'PDF-to-Image Compressor',
    tech: ['JavaScript', 'Google Apps Script', 'CSS3'],
    description: 'Aplikasi berbasis web satu halaman (Single Page Application) yang berfungsi untuk mengonversi dokumen PDF menjadi file gambar terkompresi secara instan. Menggunakan integrasi Google Apps Script untuk otomatisasi penyimpanan data langsung ke Google Drive pengguna secara aman dan rapi.'
  },
  'mgmt-system': {
    title: 'Management System',
    tech: ['HTML5', 'Custom CSS', 'Vanilla JS'],
    description: 'Sistem manajemen organisasi internal yang dibangun untuk melacak registrasi, pendataan aset, serta manajemen alur kerja harian. Sistem ini dilengkapi antarmuka modern yang sepenuhnya responsif dan terhubung langsung ke backend spreadsheet sebagai database pusat.'
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // Inisialisasi library ikon Lucide
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
  
  setTimeout(() => {
    document.body.classList.add("loaded");
    rebindZoomImages();
  }, 1500);
});

function showTab(id, btn) {
  const sections = document.querySelectorAll("section");
  sections.forEach(sec => sec.classList.remove("active"));

  document.getElementById(id).classList.add("active");

  const buttons = document.querySelectorAll(".menu button");
  buttons.forEach(b => b.classList.remove("active"));

  btn.classList.add("active");

  // Trigger animasi progress bar khusus tab skills
  if (id === "skills") {
    const bars = document.querySelectorAll(".progress");
    bars.forEach(bar => {
      bar.style.width = "0";
      setTimeout(() => {
        bar.style.width = bar.dataset.width;
      }, 200);
    });
  }

  // RE-BINDING LIGHTBOX SETIAP KALI PINDAH HALAMAN BARU AGAR FOTO BISA DI-ZOOM
  rebindZoomImages();
}

// LOGIKA POPUP DETAIL PROYEK
const detailModal = document.getElementById("projectDetailModal");

function openDetail(key) {
  const data = projectData[key];
  if (!data) return;

  document.getElementById("detailTitle").innerText = data.title;
  document.getElementById("detailDescription").innerText = data.description;
  
  const techContainer = document.getElementById("detailTech");
  techContainer.innerHTML = "";
  data.tech.forEach(t => {
    const span = document.createElement("span");
    span.innerText = t;
    techContainer.appendChild(span);
  });

  detailModal.style.display = "flex";
  setTimeout(() => detailModal.classList.add("open"), 10);
}

function closeDetail() {
  detailModal.classList.remove("open");
  setTimeout(() => detailModal.style.display = "none", 300);
}

detailModal.addEventListener("click", (e) => {
  if (e.target === detailModal) closeDetail();
});

// LOGIKA LIGHTBOX / ZOOM FOTO (Otomatis mendeteksi gambar baru di halaman sertifikat)
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");

function rebindZoomImages() {
  const images = document.querySelectorAll(".zoomable");
  images.forEach(img => {
    img.removeEventListener("click", handleImageZoom);
    img.addEventListener("click", handleImageZoom);
  });
}

function handleImageZoom(e) {
  if (document.body.classList.contains("loaded")) {
    modal.classList.add("open");
    modal.style.display = "flex";
    modalImg.src = e.target.src;
  }
}

document.querySelector(".close").addEventListener("click", () => {
  modal.classList.remove("open");
  setTimeout(() => { modal.style.display = "none"; }, 300);
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("open");
    setTimeout(() => { modal.style.display = "none"; }, 300);
  }
});