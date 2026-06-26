// =====================================================================
// Data layer berbasis localStorage (tanpa backend).
// Semua data demo disimpan di browser pengguna.
// =====================================================================

const KEY = "sim_rampa_db_v1";

const SEED = {
  users: [
    { id: 1, name: "Admin", email: "admin@simrampa.id", password: "admin123", role: "Administrator" },
  ],
  relawan: [
    { id: 1, nama_relawan: "Andi Saputra", no_hp: "081234567890", email: "andi@gmail.com", alamat: "Bogor" },
    { id: 2, nama_relawan: "Siti Aisyah", no_hp: "081298765432", email: "siti@email.com", alamat: "Bogor" },
    { id: 3, nama_relawan: "Rizky Maulana", no_hp: "081377788899", email: "rizky@mail.com", alamat: "Bogor" },
    { id: 4, nama_relawan: "Dewi Lestari", no_hp: "081266655544", email: "dewi@mail.com", alamat: "Bogor" },
  ],
  mitra: [
    { id: 1, nama_mitra: "Yayasan Sejahtera", kontak: "085612345678", alamat: "Bogor" },
    { id: 2, nama_mitra: "Komunitas Peduli", kontak: "089912345678", alamat: "Bogor" },
    { id: 3, nama_mitra: "Relawan Nusantara", kontak: "081234987654", alamat: "Jakarta" },
    { id: 4, nama_mitra: "Solidaritas Air Bersih", kontak: "087812345678", alamat: "Depok" },
  ],
  penyaluran: [
    { id: 1, tanggal: "2024-05-20", lokasi: "Kp. Cibodas, Bogor", jumlah_air: 20000, relawan_id: 1, mitra_id: 1, catatan: "" },
    { id: 2, tanggal: "2024-05-18", lokasi: "Desa Sukamaju, Bogor", jumlah_air: 15000, relawan_id: 2, mitra_id: 2, catatan: "" },
    { id: 3, tanggal: "2024-05-16", lokasi: "Kp. Pasir Jaya, Bogor", jumlah_air: 10000, relawan_id: 3, mitra_id: 3, catatan: "" },
    { id: 4, tanggal: "2024-05-14", lokasi: "Kp. Cisarua, Bogor", jumlah_air: 25000, relawan_id: 4, mitra_id: 4, catatan: "" },
  ],
};

function read() {
  const raw = localStorage.getItem(KEY);
  if (!raw) {
    localStorage.setItem(KEY, JSON.stringify(SEED));
    return JSON.parse(JSON.stringify(SEED));
  }
  try {
    return JSON.parse(raw);
  } catch {
    localStorage.setItem(KEY, JSON.stringify(SEED));
    return JSON.parse(JSON.stringify(SEED));
  }
}

function write(db) {
  localStorage.setItem(KEY, JSON.stringify(db));
}

function nextId(arr) {
  return arr.length ? Math.max(...arr.map((x) => x.id)) + 1 : 1;
}

// Reset data ke kondisi awal (data contoh wireframe)
export function resetDB() {
  localStorage.setItem(KEY, JSON.stringify(SEED));
}

// ---------- AUTH ----------
export function login(email, password) {
  const db = read();
  const user = db.users.find((u) => u.email === email && u.password === password);
  if (!user) throw new Error("Email atau password salah.");
  const { password: _, ...safe } = user;
  return safe;
}

export function getProfile() {
  const db = read();
  const { password: _, ...safe } = db.users[0];
  return safe;
}

// ---------- RELAWAN ----------
export function getRelawan(q = "") {
  const db = read();
  let data = db.relawan;
  if (q) data = data.filter((r) => r.nama_relawan.toLowerCase().includes(q.toLowerCase()));
  return data;
}

export function createRelawan(payload) {
  const db = read();
  const item = { id: nextId(db.relawan), ...payload };
  db.relawan.push(item);
  write(db);
  return item;
}

export function updateRelawan(id, payload) {
  const db = read();
  const i = db.relawan.findIndex((r) => r.id === id);
  if (i === -1) throw new Error("Relawan tidak ditemukan.");
  db.relawan[i] = { ...db.relawan[i], ...payload };
  write(db);
  return db.relawan[i];
}

export function deleteRelawan(id) {
  const db = read();
  db.relawan = db.relawan.filter((r) => r.id !== id);
  write(db);
}

// ---------- MITRA ----------
export function getMitra(q = "") {
  const db = read();
  let data = db.mitra;
  if (q) data = data.filter((m) => m.nama_mitra.toLowerCase().includes(q.toLowerCase()));
  return data;
}

export function createMitra(payload) {
  const db = read();
  const item = { id: nextId(db.mitra), ...payload };
  db.mitra.push(item);
  write(db);
  return item;
}

export function updateMitra(id, payload) {
  const db = read();
  const i = db.mitra.findIndex((m) => m.id === id);
  if (i === -1) throw new Error("Mitra tidak ditemukan.");
  db.mitra[i] = { ...db.mitra[i], ...payload };
  write(db);
  return db.mitra[i];
}

export function deleteMitra(id) {
  const db = read();
  db.mitra = db.mitra.filter((m) => m.id !== id);
  write(db);
}

// ---------- PENYALURAN ----------
function joinNames(db, p) {
  const r = db.relawan.find((x) => x.id === Number(p.relawan_id));
  const m = db.mitra.find((x) => x.id === Number(p.mitra_id));
  return { ...p, nama_relawan: r?.nama_relawan || null, nama_mitra: m?.nama_mitra || null };
}

export function getPenyaluran(q = "") {
  const db = read();
  let data = db.penyaluran.map((p) => joinNames(db, p));
  if (q) {
    const k = q.toLowerCase();
    data = data.filter(
      (p) => p.lokasi.toLowerCase().includes(k) || (p.nama_mitra || "").toLowerCase().includes(k)
    );
  }
  return data.sort((a, b) => (a.tanggal < b.tanggal ? 1 : -1));
}

export function createPenyaluran(payload) {
  const db = read();
  const item = { id: nextId(db.penyaluran), ...payload };
  db.penyaluran.push(item);
  write(db);
  return joinNames(db, item);
}

export function updatePenyaluran(id, payload) {
  const db = read();
  const i = db.penyaluran.findIndex((p) => p.id === id);
  if (i === -1) throw new Error("Data tidak ditemukan.");
  db.penyaluran[i] = { ...db.penyaluran[i], ...payload };
  write(db);
  return joinNames(db, db.penyaluran[i]);
}

export function deletePenyaluran(id) {
  const db = read();
  db.penyaluran = db.penyaluran.filter((p) => p.id !== id);
  write(db);
}

export function getLaporan(dari = "", sampai = "") {
  const db = read();
  let data = db.penyaluran.map((p) => joinNames(db, p));
  if (dari) data = data.filter((p) => p.tanggal >= dari);
  if (sampai) data = data.filter((p) => p.tanggal <= sampai);
  data = data.sort((a, b) => (a.tanggal < b.tanggal ? 1 : -1));
  const total = data.reduce((s, r) => s + Number(r.jumlah_air || 0), 0);
  return { data, total };
}

// ---------- DASHBOARD ----------
export function getDashboard() {
  const db = read();
  const now = new Date();
  const kegiatanBulanIni = db.penyaluran.filter((p) => {
    const d = new Date(p.tanggal);
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }).length;
  const totalAir = db.penyaluran.reduce((s, p) => s + Number(p.jumlah_air || 0), 0);
  const kegiatanTerbaru = db.penyaluran
    .map((p) => joinNames(db, p))
    .sort((a, b) => (a.tanggal < b.tanggal ? 1 : -1))
    .slice(0, 5);
  return {
    totalRelawan: db.relawan.length,
    totalMitra: db.mitra.length,
    kegiatanBulanIni,
    totalAir,
    kegiatanTerbaru,
  };
}
