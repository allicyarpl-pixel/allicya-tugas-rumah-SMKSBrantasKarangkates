// JavaScript portofolio Allicya Bunga
// Dipasang di ketiga halaman dengan defer

// 1. Daftar keahlian (halaman Beranda), data dari data/keahlian.json
const daftarSkill = document.querySelector("#daftar-skill");
const jumlahSkill = document.querySelector("#jumlah-skill");
async function muatKeahlian() {
  try {
    const response = await fetch("data/keahlian.json");
    if (!response.ok) {
      throw new Error(`Status ${response.status}`);
    }
    const skills = await response.json();
    skills.forEach((skill) => {
      const item = document.createElement("li");
      item.textContent = `${skill.nama} (${skill.level})`;
      daftarSkill.appendChild(item);
    });
    jumlahSkill.textContent = `Ada ${skills.length} keahlian yang sedang saya kembangkan.`;
  } catch (error) {
    jumlahSkill.textContent = "Daftar keahlian gagal dimuat.";
    console.error(error);
  }
}
if (daftarSkill) {
  muatKeahlian();
}

// 2. Tema gelap (semua halaman)
const tombolTema = document.querySelector("#tombol-tema");
tombolTema.addEventListener("click", () => {
  document.body.classList.toggle("gelap");
  if (document.body.classList.contains("gelap")) {
    tombolTema.textContent = "Mode Terang";
  } else {
    tombolTema.textContent = "Mode Gelap";
  }
  localStorage.setItem("tema", document.body.classList.contains("gelap") ? "gelap" : "terang");
});
// Tantangan: ingat pilihan tema saat halaman dibuka
if (localStorage.getItem("tema") === "gelap") {
  document.body.classList.add("gelap");
  tombolTema.textContent = "Mode Terang";
}

// 3. Penghitung karakter pesan (halaman Kontak)
const kotakPesan = document.querySelector("#pesan");
const hitungKarakter = document.querySelector("#hitung-karakter");
if (kotakPesan) {
  kotakPesan.addEventListener("input", () => {
    hitungKarakter.textContent = `${kotakPesan.value.length}/300 karakter`;
  });
}

// 4. Daftar proyek dan filter (halaman Proyek), data dari data/proyek.json
let proyek = [];
const daftarProyek = document.querySelector("#daftar-proyek");
const jumlahProyek = document.querySelector("#jumlah-proyek");
function buatKartu(item) {
  return `
<article class="kartu">
<span class="label">${item.kategori}</span>
<h3>${item.judul}</h3>
<img src="${item.gambar}" alt="${item.alt}" width="280">
<p>${item.deskripsi}</p>
</article>`;
}
function tampilkanProyek(daftar) {
  const semuaKartu = daftar.map((item) => buatKartu(item));
  daftarProyek.innerHTML = semuaKartu.join("");
  jumlahProyek.textContent = `Menampilkan ${daftar.length} dari ${proyek.length} proyek`;
}
function pasangFilter(idTombol, kategori) {
  const tombol = document.querySelector(idTombol);
  tombol.addEventListener("click", () => {
    const aktif = document.querySelector(".tombol-filter.aktif");
    if (aktif) {
      aktif.classList.remove("aktif");
    }
    tombol.classList.add("aktif");
    if (kategori === "Semua") {
      tampilkanProyek(proyek);
    } else {
      tampilkanProyek(proyek.filter((item) => item.kategori === kategori));
    }
  });
}
async function muatProyek() {
  jumlahProyek.textContent = "Memuat proyek...";
  try {
    const response = await fetch("data/proyek.json");
    if (!response.ok) {
      throw new Error(`Status ${response.status}`);
    }
    proyek = await response.json();
    tampilkanProyek(proyek);
  } catch (error) {
    jumlahProyek.textContent = "Data proyek gagal dimuat.";
    console.error(error);
  }
}
if (daftarProyek) {
  pasangFilter("#filter-semua", "Semua");
  pasangFilter("#filter-html", "HTML");
  pasangFilter("#filter-css", "CSS");
  pasangFilter("#filter-javascript", "JavaScript");
  muatProyek();
}

// 5. Repositori GitHub terbaru (halaman Proyek)
const username = "allicyarpl-pixel";
const alamatRepo = `https://api.github.com/users/${username}/repos`;
const pilihan = "?per_page=100";
const daftarRepo = document.querySelector("#daftar-repo");
const statusRepo = document.querySelector("#status-repo");
async function ambilRepo() {
  statusRepo.textContent = "Memuat...";
  try {
    const response = await fetch(alamatRepo + pilihan);
    if (!response.ok) {
      throw new Error(`Status ${response.status}`);
    }
    let repos = await response.json();
    repos.sort((a, b) => b.updated_at.localeCompare(a.updated_at));
    repos = repos.slice(0, 6);
    repos.forEach((repo) => {
      const item = document.createElement("li");
      const tautan = document.createElement("a");
      tautan.href = repo.html_url;
      tautan.target = "_blank";
      tautan.textContent = `${repo.name} (${repo.language || "tanpa bahasa"}, ${repo.stargazers_count} bintang)`;
      item.appendChild(tautan);
      daftarRepo.appendChild(item);
    });
    statusRepo.textContent = `${repos.length} repositori yang terakhir diperbarui:`;
  } catch (error) {
    statusRepo.textContent = "Maaf, daftar repositori gagal dimuat. Periksa username atau coba lagi nanti.";
    console.error(error);
  }
}
if (daftarRepo) {
  ambilRepo();
}

// 6. Tambah keahlian baru (halaman Beranda)
const formTambahSkill = document.querySelector("#form-tambah-skill");
const inputSkillNama = document.querySelector("#input-skill-nama");
const inputSkillLevel = document.querySelector("#input-skill-level");

if (formTambahSkill) {
  formTambahSkill.addEventListener("submit", (e) => {
    e.preventDefault();
    const namaBaru = inputSkillNama.value.trim();
    const levelBaru = inputSkillLevel.value;

    if (namaBaru) {
      const item = document.createElement("li");
      item.textContent = `${namaBaru} (${levelBaru})`;
      daftarSkill.appendChild(item);

      const total = daftarSkill.children.length;
      jumlahSkill.textContent = `Ada ${total} keahlian yang sedang saya kembangkan.`;

      inputSkillNama.value = "";
      inputSkillLevel.value = "Dasar";
    }
  });
}
