// =============================================
//   UNDANGAN PERNIKAHAN - Septian & Uun 2028
// =============================================

// --- 1. NAMA TAMU DARI URL (dijalankan PERTAMA sebelum apapun) ---
// Cara berbagi link:
//   ?to=NamaTamu   →  undangan/?to=Babun
//   #NamaTamu      →  undangan/#Babun
function getNamaFromURL() {
    // Prioritas 1: query param ?to=
    const urlParams = new URLSearchParams(window.location.search);
    const fromQuery = urlParams.get('to');
    if (fromQuery) return decodeURIComponent(fromQuery.replace(/\+/g, ' '));

    // Prioritas 2: Hash #Nama
    const hash = window.location.hash.replace('#', '').trim();
    if (hash) return decodeURIComponent(hash.replace(/\+/g, ' '));

    return null;
}

// Jalankan segera saat script dimuat (setelah DOM tersedia karena script di bawah body)
const namaURL = getNamaFromURL();

function terapkanNama(nama) {
    const guestBox     = document.getElementById('guest-name');
    const inputWrapper = document.getElementById('input-name-wrapper');
    const btnOpen      = document.getElementById('btn-open');
    const formNamaEl   = document.getElementById('formNama');

    if (guestBox)     guestBox.innerText           = nama;
    if (formNamaEl)   formNamaEl.value              = nama;
    if (inputWrapper) inputWrapper.style.display    = 'none';
    if (btnOpen)      btnOpen.style.display         = 'block';
}

// Jika ada nama di URL → langsung terapkan tanpa perlu ketik
if (namaURL) {
    terapkanNama(namaURL);
}

// =============================================
// --- 2. INIT AOS (Animate on Scroll) ---
// =============================================
document.addEventListener('DOMContentLoaded', function () {
    AOS.init({
        once: true,
        offset: 40,
        easing: 'ease-out-cubic',
    });
});

// =============================================
// --- 3. INPUT NAMA MANUAL (jika tidak ada URL) ---
// =============================================
function simpanNama() {
    const val = document.getElementById('guest-input').value.trim();
    if (val) {
        terapkanNama(val);
    } else {
        shakeInput();
    }
}

document.addEventListener('DOMContentLoaded', function () {
    const inputEl = document.getElementById('guest-input');
    if (inputEl) {
        inputEl.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') simpanNama();
        });
    }
});

function shakeInput() {
    const input = document.getElementById('guest-input');
    if (!input) return;
    input.style.borderColor = '#e74c3c';
    input.style.transition = 'none';
    let count = 0;
    const shake = setInterval(() => {
        input.style.transform = count % 2 === 0 ? 'translateX(6px)' : 'translateX(-6px)';
        count++;
        if (count > 5) {
            clearInterval(shake);
            input.style.transform = '';
            input.style.borderColor = '';
        }
    }, 60);
}

// =============================================
// --- 4. BUKA UNDANGAN ---
// =============================================
function openInvitation() {
    const cover = document.getElementById('cover');
    document.documentElement.classList.remove('cover-locked');
    cover.style.transform = "translateY(-100%)";
    setTimeout(() => {
        cover.style.pointerEvents = 'none';
        if (typeof AOS !== 'undefined') AOS.refresh();
    }, 600);
    toggleMusic(true);
}

// Swipe ke atas pada cover untuk langsung membuka undangan (jika nama sudah terisi)
(function initCoverSwipe() {
    const cover = document.getElementById('cover');
    if (!cover) return;
    let startY = 0;
    cover.addEventListener('touchstart', function (e) {
        startY = e.touches[0].clientY;
    }, { passive: true });
    cover.addEventListener('touchend', function (e) {
        const endY = e.changedTouches[0].clientY;
        const btnOpen = document.getElementById('btn-open');
        if (startY - endY > 50 && btnOpen && btnOpen.style.display !== 'none') {
            openInvitation();
        }
    }, { passive: true });
})();

// =============================================
// --- 5. MUSIK ---
// =============================================
const audio      = document.getElementById('lagu');
const btnMusicEl = document.getElementById('music-btn');
let isPlaying    = false;

function toggleMusic(forcePlay = false) {
    if (forcePlay || !isPlaying) {
        audio.play().catch(e => console.log("Audio blocked by browser."));
        isPlaying = true;
        btnMusicEl.innerHTML = '<i class="fas fa-compact-disc fa-spin"></i>';
        btnMusicEl.title     = 'Matikan musik';
    } else {
        stopMusic();
    }
}

function stopMusic() {
    audio.pause();
    isPlaying = false;
    btnMusicEl.innerHTML = '<i class="fas fa-play"></i>';
    btnMusicEl.title     = 'Putar musik';
}

document.addEventListener('visibilitychange', function () {
    const cover = document.getElementById('cover');
    if (document.visibilityState === 'visible') {
        if (cover.style.transform === "translateY(-100%)") {
            toggleMusic(true);
        }
    } else {
        stopMusic();
    }
});

// =============================================
// --- 6. COUNTDOWN ---
// =============================================
const tanggalAcara = new Date("Jun 27, 2028 08:00:00").getTime();
const nomorWA      = "6282132742993";

const countInterval = setInterval(function () {
    const now      = new Date().getTime();
    const distance = tanggalAcara - now;

    if (distance < 0) {
        clearInterval(countInterval);
        document.getElementById('countdown').innerHTML =
            '<p style="font-size:1.2rem;font-weight:bold;color:var(--gold-dark)">🎉 Acara Telah Dimulai!</p>';
        return;
    }

    const days    = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours   = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText    = String(days).padStart(2, '0');
    document.getElementById("hours").innerText   = String(hours).padStart(2, '0');
    document.getElementById("minutes").innerText = String(minutes).padStart(2, '0');
    document.getElementById("seconds").innerText = String(seconds).padStart(2, '0');
}, 1000);

// =============================================
// --- 7. GALERI LIGHTBOX ---
// =============================================
document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.gallery-item img').forEach(img => {
        img.addEventListener('click', function () {
            const lb = document.getElementById('lightbox');
            document.getElementById('lb-img').src = this.src;
            lb.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });
});

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('active');
    document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
});

// =============================================
// --- 8. UCAPAN (Local Storage) ---
// =============================================
const STORAGE_KEY = 'undangan_ucapan_babun_sept';

function loadUcapan() {
    const list = document.getElementById('ucapan-list');
    if (!list) return;
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (data.length === 0) {
        list.innerHTML = '<p class="ucapan-empty">Jadilah yang pertama memberikan ucapan 💌</p>';
        return;
    }
    list.innerHTML = '';
    [...data].reverse().forEach(item => {
        const div       = document.createElement('div');
        div.className   = 'ucapan-item';
        const emoji     = item.hadir === 'Hadir' ? '✅' : '❌';
        div.innerHTML   = `
            <div class="ucapan-name">👤 ${item.nama}</div>
            <div class="ucapan-kehadiran">${emoji} ${item.hadir}</div>
            <div class="ucapan-pesan">"${item.pesan || '-'}"</div>
        `;
        list.appendChild(div);
    });
}

function simpanUcapanLocal(nama, hadir, pesan) {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    data.push({ nama, hadir, pesan, waktu: new Date().toISOString() });
    if (data.length > 50) data.shift();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    loadUcapan();
}

document.addEventListener('DOMContentLoaded', loadUcapan);

// =============================================
// --- 9. RSVP: KIRIM VIA WHATSAPP ---
// =============================================
function kirimRSVP(e) {
    e.preventDefault();
    const nama   = document.getElementById('formNama').value.trim();
    const hadir  = document.getElementById('formKehadiran').value;
    const pesan  = document.getElementById('formPesan').value.trim();

    if (!nama) { document.getElementById('formNama').focus(); return; }

    // Simpan ucapan ke local
    simpanUcapanLocal(nama, hadir, pesan);

    // Simpan juga ke data absensi admin
    simpanAbsensiAdmin(nama, hadir);

    stopMusic();
    const text = `Assalamualaikum 🙏\n\nSaya *${nama}*\nKonfirmasi: *${hadir}*\nUcapan: _${pesan || '-'}_\n\nTerima kasih 😊`;
    window.open(`https://wa.me/${nomorWA}?text=${encodeURIComponent(text)}`, '_blank');
}

// Simpan konfirmasi ke tabel absensi admin (jika dibuka di browser yang sama)
function simpanAbsensiAdmin(nama, status) {
    try {
        const KEY = 'admin_absensi';
        const ab  = JSON.parse(localStorage.getItem(KEY) || '[]');
        // Hindari duplikat nama pada hari yang sama
        const today = new Date().toDateString();
        const dup   = ab.find(a => a.nama === nama && new Date(a.waktu).toDateString() === today);
        if (!dup) {
            ab.push({ id: Date.now(), nama, status, jumlah: 1, waktu: new Date().toISOString(), source: 'Undangan' });
            localStorage.setItem(KEY, JSON.stringify(ab));
        }
    } catch(e) { /* silent */ }
}

function kirimUcapan() {
    const nama  = document.getElementById('formNama').value.trim();
    const hadir = document.getElementById('formKehadiran').value;
    const pesan = document.getElementById('formPesan').value.trim();

    if (!nama)  { document.getElementById('formNama').focus();  showToast('Mohon isi nama terlebih dahulu.'); return; }
    if (!pesan) { document.getElementById('formPesan').focus(); showToast('Mohon isi ucapan terlebih dahulu.'); return; }

    simpanUcapanLocal(nama, hadir, pesan);
    simpanAbsensiAdmin(nama, hadir);
    document.getElementById('formPesan').value = '';
    showToast('✨ Ucapan berhasil dikirim! Terima kasih.');
    document.getElementById('ucapan-list').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// =============================================
// --- 10. COPY REKENING ---
// =============================================
function copyRek() {
    navigator.clipboard.writeText("1418527232").then(() => {
        showToast('✅ No. Rekening BNI berhasil disalin!');
    }).catch(() => {
        showToast('No. Rek: 1418527232');
    });
}

// =============================================
// --- 11. TOAST NOTIFICATION ---
// =============================================
function showToast(msg) {
    let toast = document.getElementById('toast-notif');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast-notif';
        toast.style.cssText = `
            position:fixed; bottom:90px; left:50%; transform:translateX(-50%);
            background:#2c2c2c; color:white; padding:12px 25px;
            border-radius:50px; font-size:0.9rem; z-index:99999;
            box-shadow:0 4px 20px rgba(0,0,0,0.3);
            transition:opacity 0.4s; opacity:0; white-space:nowrap;
            pointer-events:none;
        `;
        document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.opacity = '1';
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => { toast.style.opacity = '0'; }, 3000);
}
