let kavramlar = [];
let aktifHafta = "tumu";
let aramaMetni = "";

const kartListesi = document.getElementById("kart-listesi");
const durumMesaji = document.getElementById("durum-mesaji");
const sonucSayisi = document.getElementById("sonuc-sayisi");
const aramaKutusu = document.getElementById("arama");
const haftaDugmeleri = document.querySelectorAll(".hafta-dugmeleri button");

async function kavramlariYukle() {
  try {
    durumMesaji.textContent = "Kavramlar yükleniyor...";
    const yanit = await fetch("kavramlar.json");
    if (!yanit.ok) {
      throw new Error("HTTP " + yanit.status);
    }

    kavramlar = await yanit.json();
    durumMesaji.textContent = "";
    listeyiGuncelle();
  } catch (hata) {
    durumMesaji.textContent = "Kavramlar yüklenirken bir hata oluştu: " + hata.message;
    sonucSayisi.textContent = "";
  }
}

function kartlariCiz(liste) {
  kartListesi.innerHTML = "";

  if (liste.length === 0) {
    sonucSayisi.textContent = "0 kavram gösteriliyor";
    durumMesaji.textContent = "Aramanıza uygun kavram yok.";
    return;
  }

  durumMesaji.textContent = "";
  sonucSayisi.textContent = `${liste.length} kavram gösteriliyor`;

  liste.forEach((kavram) => {
    const kart = document.createElement("article");
    kart.className = "kart";

    const baslik = document.createElement("h2");
    baslik.textContent = kavram.terim;

    const ingilizce = document.createElement("p");
    ingilizce.className = "ingilizce";
    ingilizce.textContent = kavram.ingilizce;

    const haftaEtiket = document.createElement("span");
    haftaEtiket.className = "hafta-etiket";
    haftaEtiket.textContent = `Hafta ${kavram.hafta}`;

    const tanim = document.createElement("p");
    tanim.textContent = kavram.tanim;

    const ornek = document.createElement("p");
    ornek.className = "ornek";
    ornek.textContent = "Örnek: " + kavram.ornek;

    kart.append(baslik, ingilizce, haftaEtiket, tanim, ornek);
    kartListesi.appendChild(kart);
  });
}

function listeyiGuncelle() {
  const aranan = aramaMetni.toLocaleLowerCase("tr").trim();

  const filtrelenmis = kavramlar.filter((k) => {
    const haftaUygun = aktifHafta === "tumu" || String(k.hafta) === aktifHafta;
    const terimUygun = k.terim.toLocaleLowerCase("tr").includes(aranan);
    const ingilizceUygun = k.ingilizce.toLocaleLowerCase("tr").includes(aranan);
    const tanimUygun = k.tanim.toLocaleLowerCase("tr").includes(aranan);
    return haftaUygun && (terimUygun || ingilizceUygun || tanimUygun);
  });

  kartlariCiz(filtrelenmis);
}

aramaKutusu.addEventListener("input", (e) => {
  aramaMetni = e.target.value;
  listeyiGuncelle();
});

haftaDugmeleri.forEach((btn) => {
  btn.addEventListener("click", () => {
    haftaDugmeleri.forEach((d) => d.classList.remove("aktif"));
    btn.classList.add("aktif");

    const metin = btn.textContent.trim();
    if (metin === "Tümü") {
      aktifHafta = "tumu";
    } else {
      aktifHafta = metin.replace("Hafta ", "");
    }

    listeyiGuncelle();
  });
});

kavramlariYukle();
const temaDugmesi = document.getElementById("tema-dugmesi");

if (temaDugmesi) {
  temaDugmesi.addEventListener("click", () => {
    document.body.classList.toggle("koyu-tema");
    const koyuMu = document.body.classList.contains("koyu-tema");
    temaDugmesi.textContent = koyuMu ? "Açık Tema" : "Koyu Tema";
  });
}