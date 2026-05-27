// ═══════════════════════════════════════════════════
// BYTEFEST 2026 — main.js (compiled from TypeScript logic)
// ═══════════════════════════════════════════════════

// ── Navbar scroll effect ──
const navbar = document.getElementById('navbar') as HTMLElement | null;
window.addEventListener('scroll', () => {
  if (!navbar) return;
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ── Mobile menu ──
const menuBtn  = document.getElementById('menu-btn');
const closeBtn = document.getElementById('close-menu');
const mobileMenu = document.getElementById('mobile-menu');

menuBtn?.addEventListener('click', () => {
  mobileMenu?.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
});

function closeMobileMenu() {
  mobileMenu?.classList.add('hidden');
  document.body.style.overflow = '';
}
closeBtn?.addEventListener('click', closeMobileMenu);

// Close on nav link click
mobileMenu?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});

// ── Smooth active nav highlight ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 100;
  sections.forEach(sec => {
    const el = sec as HTMLElement;
    if (scrollY >= el.offsetTop && scrollY < el.offsetTop + el.offsetHeight) {
      navLinks.forEach(l => l.classList.remove('active'));
      document.querySelector(`.nav-link[href="#${sec.id}"]`)?.classList.add('active');
    }
  });
});

// ── Lomba Filter ──
const filterBtns = document.querySelectorAll('.filter-tab');
const lombaCards = document.querySelectorAll('.lomba-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = (btn as HTMLElement).dataset.filter ?? 'all';
    lombaCards.forEach(card => {
      const c = card as HTMLElement;
      if (filter === 'all' || c.dataset.category === filter) {
        c.classList.remove('hidden');
        c.style.animation = 'fadeInUp .35s ease both';
      } else {
        c.classList.add('hidden');
      }
    });
  });
});

// ── Lomba Modal Data ──
interface LombaData {
  emoji: string;
  title: string;
  desc: string;
  deskripsi: string;
  ketentuan: string[];
  hadiah: { juara: string; nominal: string }[];
}

const lombaData: Record<string, LombaData> = {
  web: {
    emoji: '⌨️',
    title: 'Web Development',
    desc: 'Buat aplikasi web terbaik versi kamu!',
    deskripsi: 'Peserta diminta untuk membuat aplikasi web inovatif yang dapat memberikan solusi terhadap permasalahan di sekitar kita.',
    ketentuan: [
      'Peserta adalah siswa/mahasiswa aktif',
      'Tim beranggotakan 1–3 orang',
      'Mengisi formulir pendaftaran',
      'Keputusan juri bersifat mutlak',
    ],
    hadiah: [
      { juara: 'Juara 1', nominal: 'IDR 50.000.000' },
      { juara: 'Juara 2', nominal: 'IDR 30.000.000' },
      { juara: 'Juara 3', nominal: 'IDR 20.000.000' },
      { juara: 'Favorit',  nominal: 'IDR 10.000.000' },
    ],
  },
  design: {
    emoji: '🎨',
    title: 'UI/UX Design',
    desc: 'Tampilkan ide kreatifmu dalam desain yang inovatif!',
    deskripsi: 'Peserta merancang antarmuka aplikasi yang intuitif, menarik, dan memecahkan masalah nyata pengguna.',
    ketentuan: [
      'Peserta adalah siswa/mahasiswa aktif',
      'Tim beranggotakan 1–2 orang',
      'Menggunakan tools desain apapun',
      'Keputusan juri bersifat mutlak',
    ],
    hadiah: [
      { juara: 'Juara 1', nominal: 'IDR 40.000.000' },
      { juara: 'Juara 2', nominal: 'IDR 25.000.000' },
      { juara: 'Juara 3', nominal: 'IDR 15.000.000' },
    ],
  },
  mobile: {
    emoji: '📱',
    title: 'Mobile Development',
    desc: 'Kembangkan aplikasi mobile yang bermanfaat!',
    deskripsi: 'Peserta membuat aplikasi mobile (Android/iOS) yang bermanfaat bagi masyarakat luas.',
    ketentuan: [
      'Peserta adalah siswa/mahasiswa aktif',
      'Tim beranggotakan 1–3 orang',
      'Aplikasi harus original dan fungsional',
      'Keputusan juri bersifat mutlak',
    ],
    hadiah: [
      { juara: 'Juara 1', nominal: 'IDR 50.000.000' },
      { juara: 'Juara 2', nominal: 'IDR 30.000.000' },
      { juara: 'Juara 3', nominal: 'IDR 20.000.000' },
    ],
  },
  game: {
    emoji: '🎮',
    title: 'Game Development',
    desc: 'Ciptakan game seru dan menarik!',
    deskripsi: 'Peserta membuat game 2D atau 3D dengan gameplay yang seru dan tema yang kreatif.',
    ketentuan: [
      'Peserta adalah siswa/mahasiswa aktif',
      'Tim beranggotakan 1–4 orang',
      'Game harus original dan dapat dimainkan',
      'Keputusan juri bersifat mutlak',
    ],
    hadiah: [
      { juara: 'Juara 1', nominal: 'IDR 45.000.000' },
      { juara: 'Juara 2', nominal: 'IDR 28.000.000' },
      { juara: 'Juara 3', nominal: 'IDR 17.000.000' },
    ],
  },
  data: {
    emoji: '📊',
    title: 'Data Science',
    desc: 'Ubah data menjadi solusi inovatif!',
    deskripsi: 'Peserta menganalisis dataset nyata dan membangun model atau visualisasi yang memberikan insight berharga.',
    ketentuan: [
      'Peserta adalah siswa/mahasiswa aktif',
      'Tim beranggotakan 1–3 orang',
      'Menyertakan laporan analisis',
      'Keputusan juri bersifat mutlak',
    ],
    hadiah: [
      { juara: 'Juara 1', nominal: 'IDR 45.000.000' },
      { juara: 'Juara 2', nominal: 'IDR 28.000.000' },
      { juara: 'Juara 3', nominal: 'IDR 17.000.000' },
    ],
  },
};

// ── Open / Close Modal ──
function openModal(key: string): void {
  const data = lombaData[key];
  if (!data) return;

  const modal = document.getElementById('lomba-modal');
  const content = document.getElementById('modal-content');
  if (!modal || !content) return;

  const hadiah = data.hadiah
    .map(h => `<div class="flex justify-between py-2 border-b border-gray-100">
      <span class="font-semibold text-navy">${h.juara}</span>
      <span class="font-bold" style="color:var(--teal)">🏆 ${h.nominal}</span>
    </div>`).join('');

  const ketentuan = data.ketentuan
    .map(k => `<li class="flex gap-2 items-start"><span style="color:var(--teal)">•</span>${k}</li>`)
    .join('');

  content.innerHTML = `
    <div class="flex items-center gap-4 mb-6">
      <div style="font-size:3rem">${data.emoji}</div>
      <div>
        <h2 style="font-family:'Baloo 2',cursive;font-weight:800;color:var(--navy);font-size:1.5rem">${data.title}</h2>
        <p style="color:var(--navy);opacity:.6;font-size:.9rem">${data.desc}</p>
      </div>
    </div>
    <div style="background:var(--teal-pale);border:2px solid var(--teal);border-radius:10px;padding:14px;margin-bottom:20px;">
      <h4 style="font-weight:700;color:var(--navy);margin-bottom:6px;font-size:.85rem;text-transform:uppercase;letter-spacing:.08em">Deskripsi</h4>
      <p style="color:var(--navy);opacity:.75;line-height:1.7;font-size:.95rem">${data.deskripsi}</p>
    </div>
    <h4 style="font-weight:800;color:var(--navy);margin-bottom:10px;font-family:'Baloo 2',cursive">KETENTUAN</h4>
    <ul style="list-style:none;padding:0;margin:0 0 20px;display:flex;flex-direction:column;gap:6px;font-size:.9rem;color:var(--navy)">
      ${ketentuan}
    </ul>
    <h4 style="font-weight:800;color:var(--navy);margin-bottom:10px;font-family:'Baloo 2',cursive">HADIAH</h4>
    <div style="background:white;border:2px solid var(--outline);border-radius:10px;overflow:hidden;box-shadow:3px 3px 0 var(--outline);margin-bottom:20px">
      ${hadiah}
    </div>
    <a href="#daftar" onclick="closeModal()" style="
      display:block;text-align:center;
      background:var(--teal);color:white;
      font-weight:800;padding:14px;
      border-radius:10px;border:2px solid var(--outline);
      box-shadow:3px 3px 0 var(--outline);
      text-decoration:none;font-family:'Baloo 2',cursive;
      transition:transform .15s
    " onmouseover="this.style.transform='translate(-2px,-2px)'" onmouseout="this.style.transform=''">
      Daftar Sekarang →
    </a>
  `;

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';
}

function closeModal(): void {
  const modal = document.getElementById('lomba-modal');
  modal?.classList.add('hidden');
  modal?.classList.remove('flex');
  document.body.style.overflow = '';
}

// Expose to global (called from HTML onclick)
(window as any).openModal = openModal;
(window as any).closeModal = closeModal;

// ── FAQ Toggle ──
function toggleFaq(btn: HTMLButtonElement): void {
  const item = btn.closest('.faq-item');
  const answer = item?.querySelector('.faq-answer') as HTMLElement | null;
  const isOpen = btn.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-question.open').forEach(q => {
    q.classList.remove('open');
    const a = q.closest('.faq-item')?.querySelector('.faq-answer');
    a?.classList.remove('open');
  });

  if (!isOpen) {
    btn.classList.add('open');
    answer?.classList.add('open');
  }
}
(window as any).toggleFaq = toggleFaq;

// ── FAQ Search ──
function filterFaq(query: string): void {
  const q = query.toLowerCase();
  document.querySelectorAll('.faq-item').forEach(item => {
    const el = item as HTMLElement;
    const text = el.textContent?.toLowerCase() ?? '';
    el.style.display = text.includes(q) ? '' : 'none';
  });
}
(window as any).filterFaq = filterFaq;

// ── Scroll Reveal ──
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(
  '.section-card, .join-card, .lomba-card, .timeline-content, .feature-item, .visi-card, .misi-card, .faq-item, .contact-box, .cta-card, .sponsor-logo, .stat-chip'
).forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});
