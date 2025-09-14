const kataSandi = document.getElementById("kataSandi");
const pengukurKekuatan = document.getElementById("pengukurKekuatan").querySelector(".bar");
const teksKekuatan = document.getElementById("teksKekuatan");
const tombolMata = document.getElementById("tombolMata");

const kriteria = {
  panjang: document.getElementById("panjang"),
  angka: document.getElementById("angka"),
  hurufBesar: document.getElementById("hurufBesar"),
  hurufKecil: document.getElementById("hurufKecil"),
  karakterKhusus: document.getElementById("karakterKhusus"),
};

kataSandi.addEventListener("input", function() {
  const nilai = kataSandi.value;
  let kekuatan = 0;

  const adaPanjang = nilai.length >= 8;
  const adaAngka = /[0-9]/.test(nilai);
  const adaHurufBesar = /[A-Z]/.test(nilai);
  const adaHurufKecil = /[a-z]/.test(nilai);
  const adaKarakterKhusus = /[\W_]/.test(nilai);

  perbaruiKriteria(kriteria.panjang, adaPanjang);
  perbaruiKriteria(kriteria.angka, adaAngka);
  perbaruiKriteria(kriteria.hurufBesar, adaHurufBesar);
  perbaruiKriteria(kriteria.hurufKecil, adaHurufKecil);
  perbaruiKriteria(kriteria.karakterKhusus, adaKarakterKhusus);

  if (adaPanjang) kekuatan++;
  if (adaAngka) kekuatan++;
  if (adaHurufBesar) kekuatan++;
  if (adaHurufKecil) kekuatan++;
  if (adaKarakterKhusus) kekuatan++;

  const warna = ["#dc3545", "#fd7e14", "#ffc107", "#28a745", "#006affff"];
  const lebar = ["20%", "40%", "60%", "80%", "100%"];
  const label = ["Sangat Lemah", "Lemah", "Cukup", "Baik", "Kuat"];

  if (nilai.length === 0) {
    pengukurKekuatan.style.width = "0%";
    pengukurKekuatan.style.background = "#ddd";
    teksKekuatan.textContent = "Memulai ketik untuk memeriksa kekuatan sandi...";
  } else {
    pengukurKekuatan.style.width = lebar[kekuatan - 1] || "20%";
    pengukurKekuatan.style.background = warna[kekuatan - 1] || "#dc3545";
    teksKekuatan.textContent = "Kekuatan Password: " + (label[kekuatan - 1] || "Sangat Lemah");
  }
});

function perbaruiKriteria(elemen, valid) {
  elemen.classList.remove("valid", "invalid");
  elemen.classList.add(valid ? "valid" : "invalid");
}

tombolMata.addEventListener("click", function() {
  const tipeSandi = kataSandi.type === "password";
  kataSandi.type = tipeSandi ? "text" : "password";
  
  if (tipeSandi) {
    tombolMata.src = "matatertutup.png";
  } else {
    tombolMata.src = "mataterbuka.png";
  }
});