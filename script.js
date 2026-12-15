let hasilIkan = "";
let tmancing = 0;
let coins = 5;
let umpanb = 1;
let umpane = 0;
let umpans = 1;
let umpand = 0;
let luck = 1;
let ikanbiasa = 0;
let ikanlele = 0;
let ikanhiu = 0;
let nagaair = 0;
let dioaward = 0;
let produkDipilih = "biasa";
let jumlahPembelian = 1;

const daftarProduk = {
  biasa: {
    nama: "Umpan Biasa",
    harga: 2,
    gambar: "umpan-biasa.png"
  },
  bagus: {
    nama: "Umpan Bagus",
    harga: 12,
    gambar: "umpan-bagus.png"
  },
  emas: {
    nama: "Umpan Emas",
    harga: 25,
    gambar: "umpan-emas.png"
  }
};

function pilihProduk(jenis) {
  produkDipilih = jenis;
  jumlahPembelian = 1;

  let produk = daftarProduk[jenis];

  document.getElementById("namaProduk").innerText = produk.nama;
  document.getElementById("gambarProduk").src = produk.gambar;
  document.getElementById("hargaProduk").innerText = produk.harga;
  document.getElementById("pesanBeli").innerText = "";

  updateJumlahBeli();
}

function ubahJumlah(angka) {
  jumlahPembelian += angka;

  if (jumlahPembelian < 1) {
    jumlahPembelian = 1;
  }

  if (jumlahPembelian > 99) {
    jumlahPembelian = 99;
  }

  updateJumlahBeli();
}

function updateJumlahBeli() {
  let produk = daftarProduk[produkDipilih];
  let total = produk.harga * jumlahPembelian;

  document.getElementById("jumlahBeli").innerText = jumlahPembelian;
  document.getElementById("totalHarga").innerText = total;
}

function beliProduk() {
  let produk = daftarProduk[produkDipilih];
  let total = produk.harga * jumlahPembelian;

  if (coins < total) {
    document.getElementById("pesanBeli").innerText =
      "Can't Afford!";
    return;
  }

  coins -= total;

  if (produkDipilih === "biasa") {
    umpanb += jumlahPembelian;
  } else if (produkDipilih === "bagus") {
    umpans += jumlahPembelian;
  } else if (produkDipilih === "emas") {
    umpane += jumlahPembelian;
  }

  document.getElementById("pesanBeli").innerText =
    "Berhasil membeli " + jumlahPembelian + " " + produk.nama + "!";

  updateTampilan();
}

  let jumlahKlikLogo = 0;
let waktuKlikLogo;

function klikLogo() {
  jumlahKlikLogo++;

  clearTimeout(waktuKlikLogo);

  waktuKlikLogo = setTimeout(function() {
    jumlahKlikLogo = 0;
  }, 2000);

  if (jumlahKlikLogo >= 5) {
    jumlahKlikLogo = 0;
  }
  }

// ===== TAMPILKAN UMPAN SESUAI STOK =====
function updateMenuMancing() {
  document.getElementById("kartuBiasa").style.display =
    umpanb > 0 ? "block" : "none";

  document.getElementById("kartuBagus").style.display =
    umpans > 0 ? "block" : "none";

  document.getElementById("kartuEmas").style.display =
    umpane > 0 ? "block" : "none";

  document.getElementById("kartuDio").style.display =
    umpand > 0 ? "block" : "none";
}
  

function updateTampilan() {
  console.log("MULAI UPDATE");
  document.getElementById("coins").innerText = coins;
  document.getElementById("coinsToko").innerText = coins;
  document.getElementById("umpanb").innerText = umpanb;
  document.getElementById("umpans").innerText = umpans;
  document.getElementById("umpane").innerText = umpane;
  document.getElementById("umpand").innerText = umpand;
  document.getElementById("luck").innerText = luck;
  document.getElementById("jualBiasaStok").innerText = ikanbiasa;
  document.getElementById("jualLeleStok").innerText = ikanlele;
  document.getElementById("jualHiuStok").innerText = ikanhiu;
  document.getElementById("jualNagaStok").innerText = nagaair;
  document.getElementById("jualDioStok").innerText = dioaward;
  updateJumlahJual();
  renderInventaris();
  updateMenuMancing();
  simpanData();
}

// SISTEM MENU
function bukaMenu(id) {
  document.getElementById("menuUtama").style.display = "none";
  document.getElementById("menuArea").style.display = "block";

  let menus = document.querySelectorAll("#menuArea .menu");

  menus.forEach(function(menu) {
    menu.style.display = "none";
  });

  let menuDipilih = document.getElementById(id);

  if (menuDipilih) {
    menuDipilih.style.display = "block";
  }

  // UPDATE ACTIVE TAB
  let tabs = document.querySelectorAll(".tab-navigation button");

  tabs.forEach(function(tab) {
    tab.classList.remove("tab-active");

    if (tab.getAttribute("onclick").includes(id)) {
      tab.classList.add("tab-active");
    }
  });

  document.getElementById("pesanMenu").innerText = "";
}

function kembaliMenu() {
  document.getElementById("menuArea").style.display = "none";
  document.getElementById("menuUtama").style.display = "block";
}


// TOKO
function BeliBiasa() {
  if (coins >= 2) {
    coins -= 2;
    umpanb++;
    document.getElementById("pesanMenu").innerText = "Berhasil membeli Umpan Biasa!";
    updateTampilan();
  } else {
    document.getElementById("pesanMenu").innerText = "Coins tidak cukup!";
  }
}

function BeliBagus() {
  if (coins >= 12) {
    coins -= 12;
    umpans++;
    document.getElementById("pesanMenu").innerText = "Berhasil membeli Umpan Bagus!";
    updateTampilan();
  } else {
    document.getElementById("pesanMenu").innerText = "Coins tidak cukup!";
  }
}

// ===== SISTEM JUMLAH JUAL =====
let jumlahJual = {
  biasa: 1,
  lele: 1,
  hiu: 1,
  naga: 1,
  dio: 1
};

function ambilStokJual(jenis) {
  if (jenis === "biasa") return ikanbiasa;
  if (jenis === "lele") return ikanlele;
  if (jenis === "hiu") return ikanhiu;
  if (jenis === "naga") return nagaair;
  if (jenis === "dio") return dioaward;

  return 0;
}

function ubahJumlahJual(jenis, angka) {
  let stok = ambilStokJual(jenis);

  jumlahJual[jenis] += angka;

  if (jumlahJual[jenis] < 1) {
    jumlahJual[jenis] = 1;
  }

  if (jumlahJual[jenis] > stok) {
    jumlahJual[jenis] = stok;
  }

  updateJumlahJual();
}

function updateJumlahJual() {
  let daftar = {
    biasa: "qtyBiasa",
    lele: "qtyLele",
    hiu: "qtyHiu",
    naga: "qtyNaga",
    dio: "qtyDio"
  };

  for (let jenis in daftar) {
    let stok = ambilStokJual(jenis);

    if (jumlahJual[jenis] > stok) {
      jumlahJual[jenis] = stok;
    }

    if (jumlahJual[jenis] < 1 && stok > 0) {
      jumlahJual[jenis] = 1;
    }

    document.getElementById(daftar[jenis]).innerText =
      jumlahJual[jenis];
  }
}

// ===== JUAL IKAN BANYAK SEKALIGUS =====
function prosesJual(jenis, nama, harga, variabel) {
  let jumlah = jumlahJual[jenis];
  let stok = ambilStokJual(jenis);

  if (stok <= 0 || jumlah < 1) {
    document.getElementById("pesanMenu").innerText =
      nama + " habis!";
    return;
  }

  if (jumlah > stok) {
    jumlah = stok;
  }

  let hasilJual = hitungCoin(harga) * jumlah;

  if (jenis === "biasa") ikanbiasa -= jumlah;
  else if (jenis === "lele") ikanlele -= jumlah;
  else if (jenis === "hiu") ikanhiu -= jumlah;
  else if (jenis === "naga") nagaair -= jumlah;
  else if (jenis === "dio") dioaward -= jumlah;

  coins += hasilJual;

  document.getElementById("pesanMenu").innerText =
    jumlah + " " + nama + " terjual! +" +
    hasilJual + " Coins";

  jumlahJual[jenis] = 1;

  updateTampilan();
}

function jualBiasa() {
  prosesJual("biasa", "Ikan Biasa", 3);
}

function jualLele() {
  prosesJual("lele", "Ikan Lele", 6);
}

function jualHiu() {
  prosesJual("hiu", "Ikan Hiu", 15);
}

function jualNaga() {
  prosesJual("naga", "Naga Air", 50);
}

function jualDioaward() {
  if (dioaward <= 0) {
    document.getElementById("pesanMenu").innerText =
      "DioAward Tidak Ada!";
    return;
  }

  let yakin = confirm(
    "Yakin mau menjual " + jumlahJual.dio +
    " DioAward? Item ini sangat langka!"
  );

  if (!yakin) return;

  prosesJual("dio", "DioAward", 1000);
}

// ===== SISTEM ANIMASI MANCING =====
let timerAnimasiMancing;
let faseAnimasi = "kosong";
let gambarIkanDidapat = "";
let namaIkanDidapat = "";

function mulaiMancing(jenis) {

  // CEK STOK UMPAN
  if (jenis === "biasa" && umpanb < 1) {
    alert("Umpan Biasa Habis!");
    return;
  }

  if (jenis === "bagus" && umpans < 1) {
    alert("Umpan Bagus Habis!");
    return;
  }

  if (jenis === "emas" && umpane < 1) {
    alert("Umpan Emas Habis!");
    return;
  }

  if (jenis === "dio" && umpand < 1) {
    alert("DioBite Habis!");
    return;
  }

  // KURANGI STOK UMPAN
  if (jenis === "biasa") umpanb--;
  else if (jenis === "bagus") umpans--;
  else if (jenis === "emas") umpane--;
  else if (jenis === "dio") umpand--;

  tmancing++;

  // HITUNG LUCK
  let luckEfektif = luck;

  if (jenis === "bagus") luckEfektif *= 2;
  if (jenis === "emas") luckEfektif *= 5;
  if (jenis === "dio") luckEfektif *= 10;

  // SISTEM RNG
  let bonus = Math.min(luckEfektif - 1, 39);
  let batasBiasa = 70 - (bonus * 2);
  let batasLele = 90 - (bonus * 2);
  let batasHiu = 99 - bonus;

  let roll = Math.random() * 100;

  if (roll < batasBiasa) {
    ikanbiasa++;
    hasilIkan = "Dapat Ikan Biasa!";
    namaIkanDidapat = "IKAN BIASA";
    gambarIkanDidapat = "ikan-biasa.png";

  } else if (roll < batasLele) {
    ikanlele++;
    hasilIkan = "Dapat Ikan Lele!";
    namaIkanDidapat = "IKAN LELE";
    gambarIkanDidapat = "ikan-lele.png";

  } else if (roll < batasHiu) {
    ikanhiu++;
    hasilIkan = "Dapat Ikan Hiu!";
    namaIkanDidapat = "IKAN HIU";
    gambarIkanDidapat = "ikan-hiu.png";

  } else {
    nagaair++;
    hasilIkan = "Dapat Naga Air!";
    namaIkanDidapat = "NAGA AIR";
    gambarIkanDidapat = "ikan-nagaair.png";
  }

  // SIMPAN HASIL DAN STOK
  document.getElementById("hasil").innerText = hasilIkan;
  updateTampilan();

  // TAMPILKAN LAYAR ANIMASI
  clearTimeout(timerAnimasiMancing);

  document.getElementById("menuUtama").style.display = "none";
  document.getElementById("menuArea").style.display = "none";

  let layar = document.getElementById("layarMancing");
  layar.style.display = "flex";

  document.getElementById("judulAnimasi").innerText = "Memancing...";

  document.getElementById("teksAnimasi").innerText =
    "Menunggu ikan menyambar...";

  document.getElementById("gambarIkanAnimasi").src =
    gambarIkanDidapat;

  document.getElementById("gambarHasil").src =
    gambarIkanDidapat;

  document.getElementById("namaHasil").innerText =
    namaIkanDidapat;

  document.getElementById("hasilAnimasi").style.display = "none";
  document.getElementById("efekLedakan").style.display = "none";
  document.getElementById("ikanTerbang").style.display = "block";
  document.getElementById("tombolSkip").style.display = "block";

  // MULAI ANIMASI IKAN
  let ikan = document.getElementById("ikanTerbang");

  ikan.classList.remove("animasi-terbang");
  void ikan.offsetWidth;
  ikan.classList.add("animasi-terbang");

  faseAnimasi = "terbang";

  timerAnimasiMancing = setTimeout(function() {
    tampilkanLedakan();
  }, 2600);
}


// ===== EFEK LEDAKAN =====
function tampilkanLedakan() {
  clearTimeout(timerAnimasiMancing);

  faseAnimasi = "ledakan";

  document.getElementById("ikanTerbang").style.display = "none";

  let ledakan = document.getElementById("efekLedakan");
  ledakan.style.display = "block";

  document.getElementById("teksAnimasi").innerText =
    "IKAN TERTANGKAP!";

  timerAnimasiMancing = setTimeout(function() {
    tampilkanHasilMancing();
  }, 650);
}


// ===== TAMPILKAN IKAN YANG DIDAPAT =====
function tampilkanHasilMancing() {
  clearTimeout(timerAnimasiMancing);

  faseAnimasi = "hasil";

  document.getElementById("efekLedakan").style.display = "none";

  document.getElementById("judulAnimasi").innerText =
    "HASIL TANGKAPAN!";

  document.getElementById("teksAnimasi").innerText =
    "Kamu mendapatkan:";

  document.getElementById("hasilAnimasi").style.display = "block";
  document.getElementById("tombolSkip").innerText = "LANJUT";

  timerAnimasiMancing = setTimeout(function() {
    selesaiMancing();
  }, 1800);
}


// ===== TOMBOL SKIP =====
function skipAnimasi() {

  if (faseAnimasi === "terbang") {
    tampilkanLedakan();

  } else if (faseAnimasi === "ledakan") {
    tampilkanHasilMancing();

  } else if (faseAnimasi === "hasil") {
    selesaiMancing();
  }
}


// ===== KEMBALI KE MENU =====
function selesaiMancing() {
  clearTimeout(timerAnimasiMancing);

  faseAnimasi = "kosong";

  document.getElementById("layarMancing").style.display = "none";
  document.getElementById("menuArea").style.display = "none";
  document.getElementById("menuUtama").style.display = "block";
}


function ubahVolume(nilai) {
  let musik = document.getElementById("musik");

  musik.volume = nilai / 100;

  document.getElementById("teksVolume").innerText =
    "Volume: " + nilai + "%";
}
  
let musikNyala = false;

function toggleMusik() {
  let musik = document.getElementById("musik");
  let tombol = document.getElementById("tombolMusik");
  
  if (musikNyala === false) {
    musik.play();
    musikNyala = true;
    tombol.innerText = "🎵 MUSIK: ON";
  } else {
    musik.pause();
    musikNyala = false;
    tombol.innerText = "🎵 MUSIK: OFF";
  }
}

let daftarHadiah = {
  "IKANENAK": {
    coins: 20,
    luck: 0
  },
  "DEVELOPERBAIK": {
    coins: 25,
    luck: 0
  },
  "TELITIBANGET": {
    coins: 20,
    luck: 0,
    dioaward: 0
  },
  "ILOVEDIO": {
    coins:20,
    luck: 0
  }
}

function redeemCode() {
  let input = document.getElementById("inputCode");
  let hasil = document.getElementById("hasilCode");

  let kode = input.value.trim().toUpperCase();

  let sudahDipakai = JSON.parse(
    localStorage.getItem("kodeDipakai") || "[]"
  );

  if (!daftarHadiah[kode]) {
    hasil.innerText = "Kode tidak valid!";
    return;
  }

  if (sudahDipakai.includes(kode)) {
    hasil.innerText = "Kode sudah dipakai!";
    return;
  }

  let hadiah = daftarHadiah[kode];

  coins += hadiah.coins;
  luck += hadiah.luck;
  dioaward += hadiah.dioaward ?? 0;
  ikanbiasa += hadiah.ikanbiasa ?? 0;
  ikanlele += hadiah.ikanlele ?? 0;
  ikanhiu += hadiah.ikanhiu ?? 0;
  nagaair += hadiah.nagaair ?? 0;
  umpanb += hadiah.umpanb ?? 0;
  umpans += hadiah.umpans ?? 0;
  umpane += hadiah.umpane ?? 0;
  umpand += hadiah.umpand ?? 0;

  sudahDipakai.push(kode);

  localStorage.setItem(
    "kodeDipakai",
    JSON.stringify(sudahDipakai)
  );

  hasil.innerText = "Redeem berhasil! 🎉";

  input.value = "";

  updateTampilan();
}

function simpanData() {
  let data = {
    coins: coins,
    luck: luck,
    tmancing: tmancing,
    umpanb: umpanb,
    umpans: umpans,
    umpane: umpane,
    umpand: umpand,
    ikanbiasa: ikanbiasa,
    ikanlele: ikanlele,
    ikanhiu: ikanhiu,
    nagaair: nagaair,
    dioaward: dioaward
  };

  localStorage.setItem(
    "saveFishingRNG",
    JSON.stringify(data)
  );

  document.getElementById("pesanSave").innerText =
    "Game berhasil disimpan! 💾";
}

  function loadData() {
  let data = JSON.parse(
    localStorage.getItem("saveFishingRNG")
  );

  if (data !== null) {
  coins = data.coins ?? 5;
  luck = data.luck ?? 1;
  tmancing = data.tmancing?? 0;
  umpanb = data.umpanb ?? 1;
  umpans = data.umpans ?? 1;
  umpane = data.umpane ?? 0;
  umpand = data.umpand ?? 0;
  ikanbiasa = data.ikanbiasa ?? 0;
  ikanlele = data.ikanlele ?? 0;
  ikanhiu = data.ikanhiu ?? 0;
  nagaair = data.nagaair ?? 0;
  dioaward = data.dioaward ?? 0;
}

  updateTampilan();
}

function hapusSave() {
  let yakin = confirm(
    "Yakin ingin menghapus semua progress?"
  );

  if (yakin) {
    localStorage.removeItem("saveFishingRNG");

    localStorage.removeItem("kodeDipakai");

    coins = 5;
    luck = 1;
    tmancing = 0;
    umpanb = 1;
    umpans = 1;
    umpane = 0;
    umpand = 0;
    ikanbiasa = 0;
    ikanlele = 0;
    ikanhiu = 0;
    nagaair = 0;
    dioaward = 0;

    updateTampilan();

    document.getElementById("pesanSave").innerText =
      "Save berhasil dihapus!";
  }
}

  function ubahSapaan() {
  let daftarSapaan = [
    "Selamat Datang Di Game Mancing! 👋",
    "Halo Angler! 🎣",
    "Tips : Buka Lagu di Setting! Udah tau belum? 🎵",
    "Ayo Cari Ikan Langka! 🐉",
    "Semoga Beruntung Hari Ini! 🍀",
    "Naga Air itu nyata? Ayo Buktikan!😼",
    "Made by DioLardo. 😁",
    "🎉 Selamat!! Code untuk mu (DEVELOPERBAIK) 🎉",
    "Tips : Code yang sudah di claim, tidak bisa di claim lagi ya! 🙏",
    "Game ini AutoSave Loh! Keren kan! 😎",
    "Laporkan Bug di Channel DioLardo ya! 👾",
    "Dapatkan Code Di Channel DioLardo! 🎁",
    "Tips : Code bisa kadaluarsa, jadi buruan redeem!⌛",
    "Legenda mengatakan, bahwa Naga Air itu nyata. 🐉",
    "Kalo ini game ada story kek mana ya? 🤔",
    "Apakah Legenda selalu BENAR? 🤔",
    "SUBSCRIBE CHANNEL DIOLARDO! 🥳",
    "Tips : Kalian bisa redeem code di tombol SETTING loh! 💡",
    "Legenda Berkata, bahwa ada yang namanya DioBite.. Emang iya? 🧐"
  ];

  let acak = Math.floor(
    Math.random() * daftarSapaan.length
  );

  document.getElementById("sapaan").innerText =
    daftarSapaan[acak];
}

function hitungCoin(jumlah) {
  return jumlah;
}

async function aktifkanLandscape() {
  try {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
    }

    await screen.orientation.lock("landscape");

    alert("Landscape berhasil diaktifkan! 🎮");

  } catch (error) {
    alert("Browser tidak mendukung Landscape Lock. Coba buka di browser lain.");
  }
}

// ===== DATABASE INVENTARIS =====
const dataInventaris = {

  ikanbiasa: {
    nama: "Ikan Biasa",
    gambar: "ikan-biasa.png",
    deskripsi: "Ikan yang paling dasar. Warnanya biru, dulu ikan ini pernah selamat dari tsunami!"
  },

  ikanlele: {
    nama: "Ikan Lele",
    gambar: "ikan-lele.png",
    deskripsi: "Ikan lele yang bisa dijadiin pecal lele.. Lumayan gampang di dapat."
  },

  ikanhiu: {
    nama: "Ikan Hiu",
    gambar: "ikan-hiu.png",
    deskripsi: "Ikan predator yang cukup langka. Suka makan ikan biasa dan ikan lele."
  },

  nagaair: {
    nama: "Naga Air",
    gambar: "ikan-nagaair.png",
    deskripsi: "Ikan langka yang memiliki kekuatan misterius. BTW Selamat berhasil dapatin ini! (Shttt..ini leaks update buat mu [Pancingan])."
  },

  dioaward: {
    nama: "DioAward",
    gambar: "ikan-dioaward.png",
    deskripsi: "Item rahasia spesial dari DioLardo. BTW ini leaks update (PANCINGAN)"
  },

  umpanb: {
    nama: "Umpan Biasa",
    gambar: "umpan-biasa.png",
    deskripsi: "Umpan standar untuk memancing."
  },

  umpans: {
    nama: "Umpan Bagus",
    gambar: "umpan-bagus.png",
    deskripsi: "Umpan dengan Luck x2."
  },

  umpane: {
    nama: "Umpan Emas",
    gambar: "umpan-emas.png",
    deskripsi: "Umpan spesial dengan Luck x5."
  },

  umpand: {
    nama: "DioBite",
    gambar: "umpan-dio.png",
    deskripsi: "Umpan rahasia milik DioLardo dengan Luck x10."
  }

};


// ===== AMBIL JUMLAH BARANG =====
function ambilJumlahBarang(id) {
  if (id === "ikanbiasa") return ikanbiasa;
  if (id === "ikanlele") return ikanlele;
  if (id === "ikanhiu") return ikanhiu;
  if (id === "nagaair") return nagaair;
  if (id === "dioaward") return dioaward;

  if (id === "umpanb") return umpanb;
  if (id === "umpans") return umpans;
  if (id === "umpane") return umpane;
  if (id === "umpand") return umpand;

  return 0;
}

// ===== TAMPILKAN INVENTARIS =====
function renderInventaris() {
  let daftar = document.getElementById("daftarInventaris");

  daftar.innerHTML = "";

  let adaBarang = false;

  for (let id in dataInventaris) {
    let jumlah = ambilJumlahBarang(id);

    if (jumlah > 0) {
      adaBarang = true;

      let barang = dataInventaris[id];

      daftar.innerHTML += `
        <div class="inventory-item"
             onclick="pilihItemInventaris('${id}')">

          <img src="${barang.gambar}">

          <div>
            <h3>${barang.nama}</h3>
            <p>Jumlah: ${jumlah}</p>
          </div>

        </div>
      `;
    }
  }

  if (!adaBarang) {
    daftar.innerHTML = "<p>Inventaris masih kosong!</p>";
  }
}

// ===== DETAIL BARANG =====
function pilihItemInventaris(id) {
  let barang = dataInventaris[id];
  let jumlah = ambilJumlahBarang(id);

  document.getElementById("detailKosong").style.display = "none";
  document.getElementById("detailBarang").style.display = "block";

  document.getElementById("detailGambar").src = barang.gambar;
  document.getElementById("detailNama").innerText = barang.nama;
  document.getElementById("detailJumlah").innerText = "Jumlah: " + jumlah;
  document.getElementById("detailDeskripsi").innerText = barang.deskripsi;
}

function pilihTutorial(topik) {

  let judul = "";
  let isi = "";

  if (topik === "tutorMancing") {
    judul = "🎣 CARA MANCING";
    isi = `
      <p>1. Tekan Tombol MANCING.</p>
      <p>2. Pilih umpan yang tersedia.</p>
      <p>3. Tunggu animasi memancing.</p>
      <p>4. Dapatkan ikan secara acak!</p>
    `;
  }

  else if (topik === "tutorToko") {
    judul = "🛒 CARA BELANJA";
    isi = `
      <p>1. Tekan Tombol TOKO.</p>
      <p>2. Pilih umpan yang ingin dibeli.</p>
      <p>3. Atur jumlah pembelian.</p>
      <p>4. Tekan BUY untuk membeli.</p>
    `;
  }

  else if (topik === "tutorJual") {
    judul = "💰 CARA JUAL IKAN";
    isi = `
      <p>1. Tekan Tombol JUAL IKAN.</p>
      <p>2. Pilih jumlah ikan.</p>
      <p>3. Tekan tombol JUAL.</p>
      <p>4. Coins kamu akan bertambah!</p>
    `;
  }

  else if (topik === "tutorInventaris") {
    judul = "🎒 INVENTARIS";
    isi = `
      <p>Inventaris menyimpan koleksi item milikmu.</p>
      <p>Pilih item untuk melihat detail dan deskripsinya.</p>
    `;
  }

  else if (topik === "tutorLuck") {
    judul = "🍀 SISTEM LUCK";
    isi = `
      <p>Luck meningkatkan peluang mendapatkan ikan langka.</p>
      <p>Umpan Biasa = x1</p>
      <p>Umpan Bagus = x2</p>
      <p>Umpan Emas = x5</p>
      <p>DioBite = x10</p>
    `;
  }

  else if (topik === "tutorEvent") {
    judul = "🌍 GLOBAL EVENT";
    isi = `
      <p>Belum ada</p>
    `;
  }

  else if (topik === "tutorSecret") {
    judul = "🔒 SECRET ITEMS";
    isi = `
      <p>Belum ada</p>
    `;
  }

  else if (topik === "tutorSave") {
    judul = "💾 SAVE GAME";
    isi = `
      <p>Game memiliki fitur AUTO SAVE.</p>
      <p>Kamu juga bisa menyimpan secara manual melalui SETTING.</p>
      <p>Hati-hati saat menggunakan HAPUS SAVE!</p>
    `;
  }

  document.getElementById("daftarTutorial").style.display = "none";
  document.getElementById("isiTutorial").style.display = "block";

  document.getElementById("judulTutorial").innerText = judul;
  document.getElementById("teksTutorial").innerHTML = isi;
}

function kembaliTutorial() {
  document.getElementById("isiTutorial").style.display = "none";
  document.getElementById("daftarTutorial").style.display = "block";
}

document.getElementById("musik").volume = 0.5;
loadData();
ubahSapaan();
