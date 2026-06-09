// ============================================================
// dom.js — Demo JavaScript DOM P7
// ============================================================

// ── BAGIAN 4: classList ─────────────────────────────────────

function updateClassDisplay() {
  const el    = document.getElementById('kotak-class');
  const disp  = document.getElementById('class-display');
  const hint  = document.getElementById('contains-hint');

  // ambil semua class kecuali class base
  const classes = [...el.classList].filter(c => c !== 'class-demo-box');
  disp.textContent = classes.length ? classes.join(', ') : '—';

  // tunjukkan hasil classList.contains
  const hasSorot = el.classList.contains('state-sorot');
  const hasBold  = el.classList.contains('state-bold');
  hint.textContent =
    'classList.contains("state-sorot") → ' + hasSorot +
    ' | classList.contains("state-bold") → ' + hasBold;
}

// panggil sekali saat halaman load
updateClassDisplay();


// ── BAGIAN 5: addEventListener ──────────────────────────────

let counter = 0;

function updateCounter() {
  const el = document.getElementById('counter-num');
  el.textContent = counter;
  // animasi kecil
  el.style.transform = 'scale(1.2)';
  setTimeout(() => { el.style.transform = ''; }, 100);
}

function log(msg) {
  const logEl  = document.getElementById('event-log');
  const empty  = logEl.querySelector('.log-empty');
  if (empty) empty.remove();

  const now    = new Date();
  const time   = now.toLocaleTimeString('id', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  const entry  = document.createElement('p');
  entry.className = 'log-entry';
  entry.innerHTML = '<span class="time">' + time + '</span>' + msg;

  logEl.insertBefore(entry, logEl.firstChild);

  // batasi 20 baris
  const entries = logEl.querySelectorAll('.log-entry');
  if (entries.length > 20) entries[entries.length - 1].remove();
}

// counter buttons
document.getElementById('btn-plus').addEventListener('click', function () {
  counter++;
  updateCounter();
  log('click btn-plus → counter = <b style="color:#F2C94C">' + counter + '</b>');
});

document.getElementById('btn-min').addEventListener('click', function () {
  counter--;
  updateCounter();
  log('click btn-min → counter = <b style="color:#F2C94C">' + counter + '</b>');
});

document.getElementById('btn-reset').addEventListener('click', function () {
  counter = 0;
  updateCounter();
  log('click btn-reset → counter = <b style="color:#F2C94C">0</b>');
});

// hover zone
const hoverZone = document.getElementById('hover-zone');

hoverZone.addEventListener('mouseover', function () {
  this.textContent = 'mouseover! ← event ini terpicu';
  log('mouseover di hover-zone');
});

hoverZone.addEventListener('mouseout', function () {
  this.textContent = 'arahkan mouse ke sini';
  log('mouseout dari hover-zone');
});

hoverZone.addEventListener('click', function () {
  log('click di hover-zone!');
});

// keyboard zone
const keyZone   = document.getElementById('key-zone');
const keyOutput = document.getElementById('key-output');

keyZone.addEventListener('keydown', function (e) {
  e.preventDefault();
  keyOutput.textContent =
    'key: "' + e.key + '"  |  code: "' + e.code + '"  |  keyCode: ' + e.keyCode;
  log('keydown → key = <b style="color:#F2C94C">"' + e.key + '"</b>');
});

keyZone.addEventListener('focus', function () {
  this.textContent = 'siap! tekan tombol keyboard...';
  this.classList.add('aktif');
});

keyZone.addEventListener('blur', function () {
  this.textContent = 'klik sini, lalu tekan keyboard';
  this.classList.remove('aktif');
});


// ── BAGIAN 6: createElement + appendChild + remove ─────────

const itemInput    = document.getElementById('item-input');
const daftarEl     = document.getElementById('daftar-item');
const daftarKosong = document.getElementById('daftar-kosong');
let   itemCount    = 0;

function tambahItem() {
  const val = itemInput.value.trim();
  if (!val) {
    itemInput.focus();
    return;
  }

  itemCount++;

  // createElement — buat elemen baru
  const li    = document.createElement('li');
  const span  = document.createElement('span');
  const btn   = document.createElement('button');

  // isi konten
  span.textContent = itemCount + '. ' + val;
  btn.textContent  = 'hapus';

  // pasang event hapus
  btn.addEventListener('click', function () {
    li.remove();
    log('remove() → item "' + val + '" dihapus dari DOM');
    if (!daftarEl.children.length) {
      daftarKosong.style.display = '';
    }
  });

  // appendChild — tambahkan ke DOM
  li.appendChild(span);
  li.appendChild(btn);
  daftarEl.appendChild(li);

  daftarKosong.style.display = 'none';
  log('appendChild() → item "' + val + '" ditambahkan ke daftar');

  itemInput.value = '';
  itemInput.focus();
}

document.getElementById('btn-add-item').addEventListener('click', tambahItem);

itemInput.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') tambahItem();
});

// clone node
let klonCount = 0;

document.getElementById('btn-clone').addEventListener('click', function () {
  const original = document.getElementById('kartu-asli');
  const kontainer = document.getElementById('kontainer-klon');

  klonCount++;

  // cloneNode(true) — salin elemen beserta anak-anaknya
  const klon = original.cloneNode(true);
  klon.removeAttribute('id');

  // ubah isi klon
  klon.querySelector('strong').textContent = 'Klon #' + klonCount;
  klon.querySelector('span').textContent   = 'dibuat dengan cloneNode(true)';

  kontainer.appendChild(klon);
  log('cloneNode(true) → klon #' + klonCount + ' ditambahkan');
});

document.getElementById('btn-clear-klon').addEventListener('click', function () {
  const kontainer = document.getElementById('kontainer-klon');
  kontainer.innerHTML = '';
  klonCount = 0;
  log('innerHTML = "" → semua klon dihapus');
});
