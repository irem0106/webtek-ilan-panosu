import { ilanlariGetir } from "./veri.js";

const ADRES = "ilanlar.json";

// DOM Ögeleri
const durumEl = document.getElementById("durum");
const ilanlarUl = document.getElementById("ilanlar");
const alanSelect = document.getElementById("alan");
const aramaInput = document.getElementById("arama");
const listeSayisiEl = document.getElementById("liste-sayisi");

let tumIlanlar = [];
let basvuracaklarim = JSON.parse(localStorage.getItem("basvuracaklarim")) || [];

// Durum Güncelleme
function durum(tip, mesaj = "") {
  durumEl.dataset.durum = tip;
  durumEl.textContent = mesaj;
}

// Başvuracaklarım Sayacını Güncelle
function sayaciGuncelle() {
  if (listeSayisiEl) {
    listeSayisiEl.textContent = `Başvuracaklarım: ${basvuracaklarim.length}`;
  }
}

// İlanları Ekrana Çizme
function ciz(liste) {
  ilanlarUl.innerHTML = "";
  
  if (liste.length === 0) {
    durum("bos", "Kriterlere uygun ilan bulunamadı.");
    return;
  }
  
  durum("veri", "");

  liste.forEach((ilan) => {
    const li = document.createElement("li");
    li.className = "ilan-karti";

    const eklendiMi = basvuracaklarim.includes(Number(ilan.id));

    li.innerHTML = `
      <h3>${ilan.pozisyon}</h3>
      <p><strong>Firma:</strong> ${ilan.firma}</p>
      <p><strong>Alan:</strong> ${ilan.alan}</p>
      <p>${ilan.tanim}</p>
      <button class="basvur" data-id="${ilan.id}">
        ${eklendiMi ? "Listemden çıkar" : "Listeme ekle"}
      </button>
    `;

    ilanlarUl.appendChild(li);
  });
}

// Süzgeç ve Arama İşlevi (Adım 6)
function filtrele() {
  const secilenAlan = alanSelect ? alanSelect.value : "";
  const arananMetin = aramaInput ? aramaInput.value.toLowerCase().trim() : "";

  const filtrelenmis = tumIlanlar.filter((ilan) => {
    const alanUygun = secilenAlan === "" || ilan.alan === secilenAlan;
    const metinUygun =
      ilan.pozisyon.toLowerCase().includes(arananMetin) ||
      ilan.firma.toLowerCase().includes(arananMetin);

    return alanUygun && metinUygun;
  });

  ciz(filtrelenmis);
}

// Olay Delegasyonu (Adım 7)
ilanlarUl.addEventListener("click", (e) => {
  if (e.target.classList.contains("basvur")) {
    const id = Number(e.target.dataset.id);
    const index = basvuracaklarim.indexOf(id);

    if (index === -1) {
      basvuracaklarim.push(id);
      e.target.textContent = "Listemden çıkar";
    } else {
      basvuracaklarim.splice(index, 1);
      e.target.textContent = "Listeme ekle";
    }

    localStorage.setItem("basvuracaklarim", JSON.stringify(basvuracaklarim));
    sayaciGuncelle();
  }
});

// Başlangıç Fonksiyonu (Adım 5 & 8)
async function baslat() {
  durum("yukleniyor", "İlanlar yükleniyor...");
  sayaciGuncelle();

  try {
    tumIlanlar = await ilanlariGetir(ADRES);
    ciz(tumIlanlar);
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

// Dinleyiciler
if (alanSelect) alanSelect.addEventListener("change", filtrele);
if (aramaInput) aramaInput.addEventListener("input", filtrele);

baslat();