/**
 * Shared localStorage Data Store for RasaNusantara Catering
 * Menghubungkan Frontend (Tailwind) dan Backend (AdminLTE) dalam satu prototype DHTML.
 */
(function (global) {
  const STORAGE_KEY = 'rasanusantara_catering_db_v1';

  const DEFAULT_DATA = {
    paket: [
      {
        id: 'PKT-001',
        nama: 'Paket Nasi Box Nusantara',
        kategori: 'Nasi Box',
        harga: 35000,
        minOrder: 20,
        status: 'Tersedia',
        gambar: 'assets/img/nasibox.svg',
        deskripsi: 'Nasi putih pulen, ayam bakar madu, sambal goreng kentang, urap sayur, kerupuk, dan buah potong.'
      },
      {
        id: 'PKT-002',
        nama: 'Paket Prasmanan Royal Wedding & Seminar',
        kategori: 'Prasmanan',
        harga: 75000,
        minOrder: 50,
        status: 'Tersedia',
        gambar: 'assets/img/prasmanan.svg',
        deskripsi: 'Menu buffet lengkap 6 hidangan utama, sup kimlo, aneka dessert, air mineral, dan perlengkapan saji.'
      },
      {
        id: 'PKT-003',
        nama: 'Paket Snack Box Rapat & Kampus',
        kategori: 'Snack Box',
        harga: 18000,
        minOrder: 25,
        status: 'Tersedia',
        gambar: 'assets/img/snackbox.svg',
        deskripsi: '3 kue pilihan (risoles mayo, lemper ayam, brownies kukus) lengkap dengan air mineral gelas dan tisu.'
      },
      {
        id: 'PKT-004',
        nama: 'Paket Tumpeng Syukuran Spesial',
        kategori: 'Tumpeng',
        harga: 450000,
        minOrder: 1,
        status: 'Tersedia',
        gambar: 'assets/img/tumpeng.svg',
        deskripsi: 'Nasi kuning tumpeng untuk 15-20 porsi dengan ayam goreng lengkuas, perkedel, orek tempe, dan telur balado.'
      }
    ],
    pelanggan: [
      {
        id: 'PLG-001',
        nama: 'Budi Santoso',
        instansi: 'BEM STT Terpadu Nurul Fikri',
        telepon: '0812-3456-7890',
        email: 'budi.santoso@nurulfikri.ac.id',
        alamat: 'Jl. Lenteng Agung Raya No. 20, Jakarta Selatan',
        tipe: 'Instansi / Kampus'
      },
      {
        id: 'PLG-002',
        nama: 'Siti Rahmawati',
        instansi: 'PT Maju Bersama Teknologi',
        telepon: '0813-9876-5432',
        email: 'siti.rahma@majubersama.co.id',
        alamat: 'Jl. TB Simatupang Kav. 18, Jakarta Selatan',
        tipe: 'Perusahaan'
      },
      {
        id: 'PLG-003',
        nama: 'Ahmad Fauzi',
        instansi: 'Pribadi / Keluarga',
        telepon: '0856-1122-3344',
        email: 'ahmad.fauzi@gmail.com',
        alamat: 'Perumahan Taman Depok Permai Blok C4',
        tipe: 'Personal'
      }
    ],
    pesanan: [
      {
        id: 'ORD-202601',
        pelanggan: 'Budi Santoso',
        telepon: '0812-3456-7890',
        paketId: 'PKT-003',
        namaPaket: 'Paket Snack Box Rapat & Kampus',
        jumlah: 60,
        totalHarga: 1080000,
        tanggalAcara: '2026-12-10',
        alamat: 'Aula Kampus B STT-NF, Depok',
        catatan: 'Pengiriman pukul 08.00 WIB sebelum seminar dimulai',
        status: 'Diproses'
      },
      {
        id: 'ORD-202602',
        pelanggan: 'Siti Rahmawati',
        telepon: '0813-9876-5432',
        paketId: 'PKT-001',
        namaPaket: 'Paket Nasi Box Nusantara',
        jumlah: 40,
        totalHarga: 1400000,
        tanggalAcara: '2026-12-12',
        alamat: 'Gedung Perkantoran TB Simatupang Lt. 5',
        catatan: 'Tambahkan sendok & sambal terpisah',
        status: 'Menunggu'
      },
      {
        id: 'ORD-202603',
        pelanggan: 'Ahmad Fauzi',
        telepon: '0856-1122-3344',
        paketId: 'PKT-004',
        namaPaket: 'Paket Tumpeng Syukuran Spesial',
        jumlah: 2,
        totalHarga: 900000,
        tanggalAcara: '2026-12-08',
        alamat: 'Perumahan Taman Depok Permai Blok C4',
        catatan: 'Acara syukuran keluarga pukul 11.30 WIB',
        status: 'Selesai'
      }
    ],
    currentUser: null
  };

  function loadDB() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        saveDB(DEFAULT_DATA);
        return JSON.parse(JSON.stringify(DEFAULT_DATA));
      }
      return JSON.parse(raw);
    } catch (e) {
      return JSON.parse(JSON.stringify(DEFAULT_DATA));
    }
  }

  function saveDB(db) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    } catch (e) {
      console.warn('Gagal menyimpan ke localStorage:', e);
    }
  }

  function resetDB() {
    const fresh = JSON.parse(JSON.stringify(DEFAULT_DATA));
    saveDB(fresh);
    return fresh;
  }

  function formatRupiah(angka) {
    return 'Rp ' + Number(angka || 0).toLocaleString('id-ID');
  }

  function generateId(prefix, list) {
    let maxNum = 0;
    list.forEach(function (item) {
      const match = String(item.id || '').match(/(\d+)$/);
      if (match) {
        const n = parseInt(match[1], 10);
        if (n > maxNum) maxNum = n;
      }
    });
    const next = String(maxNum + 1).padStart(3, '0');
    return prefix + '-' + next;
  }

  global.CateringStore = {
    loadDB: loadDB,
    saveDB: saveDB,
    resetDB: resetDB,
    formatRupiah: formatRupiah,
    generateId: generateId,

    getPaketList: function () {
      return loadDB().paket;
    },
    savePaket: function (item) {
      const db = loadDB();
      const idx = db.paket.findIndex(function (p) { return p.id === item.id; });
      if (idx >= 0) {
        db.paket[idx] = item;
      } else {
        item.id = item.id || generateId('PKT', db.paket);
        db.paket.unshift(item);
      }
      saveDB(db);
      return item;
    },
    deletePaket: function (id) {
      const db = loadDB();
      db.paket = db.paket.filter(function (p) { return p.id !== id; });
      saveDB(db);
    },

    getPelangganList: function () {
      return loadDB().pelanggan;
    },
    savePelanggan: function (item) {
      const db = loadDB();
      const idx = db.pelanggan.findIndex(function (p) { return p.id === item.id; });
      if (idx >= 0) {
        db.pelanggan[idx] = item;
      } else {
        item.id = item.id || generateId('PLG', db.pelanggan);
        db.pelanggan.unshift(item);
      }
      saveDB(db);
      return item;
    },
    deletePelanggan: function (id) {
      const db = loadDB();
      db.pelanggan = db.pelanggan.filter(function (p) { return p.id !== id; });
      saveDB(db);
    },

    getPesananList: function () {
      return loadDB().pesanan;
    },
    savePesanan: function (item) {
      const db = loadDB();
      const idx = db.pesanan.findIndex(function (p) { return p.id === item.id; });
      if (idx >= 0) {
        db.pesanan[idx] = item;
      } else {
        item.id = item.id || generateId('ORD-2026', db.pesanan).replace('ORD-2026-', 'ORD-2026');
        db.pesanan.unshift(item);
      }
      saveDB(db);
      return item;
    },
    deletePesanan: function (id) {
      const db = loadDB();
      db.pesanan = db.pesanan.filter(function (p) { return p.id !== id; });
      saveDB(db);
    },

    setCurrentUser: function (user) {
      const db = loadDB();
      db.currentUser = user;
      saveDB(db);
    },
    getCurrentUser: function () {
      return loadDB().currentUser;
    }
  };
})(window);
