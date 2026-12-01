// Kalkulator Nilai Interaktif - Tantangan Minggu 06
// Pakai ulang fungsi hitungRataRata dan predikat dari latihan.js

const hitungRataRata = (tugas, uts, uas) => (tugas + uts + uas) / 3;

function predikat(nilai) {
  if (nilai >= 90) {
    return "A";
  } else if (nilai >= 80) {
    return "B";
  } else if (nilai >= 70) {
    return "C";
  } else {
    return "D";
  }
}

const tombol = document.querySelector("#hitung");
const hasil = document.querySelector("#hasil");

tombol.addEventListener("click", () => {
  const inputTugas = document.querySelector("#tugas");
  const inputUts = document.querySelector("#uts");
  const inputUas = document.querySelector("#uas");
  const tugas = Number(inputTugas.value);
  const uts = Number(inputUts.value);
  const uas = Number(inputUas.value);
  const rata = hitungRataRata(tugas, uts, uas);
  hasil.textContent = `Rata-rata: ${rata.toFixed(1)}, predikat ${predikat(rata)}`;
});