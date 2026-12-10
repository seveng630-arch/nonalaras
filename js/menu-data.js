/* =========================================================================
   NONA LARAS — INDONESIAN HERITAGE CUISINE
   js/menu-data.js  ·  Basis data buku menu resmi
   9 bab · 94 item · harga dalam Rupiah penuh
   ========================================================================= */

window.MENU_CHAPTERS = [
  {
    id: 'bab-1',
    numeral: 'I',
    title: 'Menu Baru dan Paket',
    subtitle: 'Sajian baru dapur Nona dan paket jamuan',
    group: 'utama',
    items: [
      { name: 'Sego Sambel Lele Terbang', price: 22000, tags: ['pedas'] },
      {
        name: 'Ayam Kaya Rasa Tulang Lunak',
        tags: ['andalan'],
        variants: [
          { label: 'Ala Carte', price: 22000 },
          { label: '+ Nasi', price: 26000 }
        ]
      },
      { name: 'Nasi Lodeh Ndalem + Es Teh Racikan Nona', price: 29000, tags: ['andalan'] },
      { name: 'Paket Lunak (Box)', price: 26000 },
      { name: 'Ramesan Dapur Nona', price: 35000, tags: ['andalan'] }
    ]
  },
  {
    id: 'bab-2',
    numeral: 'II',
    title: 'Warisan Nona Laras',
    subtitle: 'Resep turunan yang tidak pernah berubah',
    group: 'utama',
    items: [
      {
        name: 'Ayam Goreng Nona Laras',
        tags: ['andalan'],
        variants: [
          { label: 'Dada', price: 33000 },
          { label: 'Paha', price: 33000 },
          { label: 'Kepala', price: 15000 }
        ]
      },
      { name: 'Ati Ampela', price: 15000 },
      { name: 'Ceker Goreng', price: 15000 },
      { name: 'Tahu Goreng', price: 15000 },
      { name: 'Tempe Goreng', price: 15000 },
      { name: 'Pete Goreng', price: 15000 },
      { name: 'Nasi Putih', price: 7000 }
    ]
  },
  {
    id: 'bab-3',
    numeral: 'III',
    title: 'Lautan Rasa dari Pesisir',
    subtitle: 'Hasil laut segar dari pesisir Nusantara',
    group: 'utama',
    items: [
      { name: 'Cumi Goreng Mandalika', price: 53000 },
      { name: 'Udang Goreng Bahari', price: 53000 },
      { name: 'Dorang Goreng Ketumbar', price: 81000 },
      { name: 'Wader Goreng Tepi Sawah', price: 21000, tags: ['andalan'] },
      { name: 'Gurame Bakar Jimbaran', price: 81000, tags: ['andalan'] },
      { name: 'Gurame Goreng Jimbaran', price: 81000 }
    ]
  },
  {
    id: 'bab-4',
    numeral: 'IV',
    title: 'Buntut dan Iga Legenda',
    subtitle: 'Dimasak perlahan hingga tulang lunak',
    group: 'utama',
    items: [
      {
        name: 'Buntut Penyet',
        tags: ['pedas'],
        variants: [ { label: 'Ala Carte', price: 53000 }, { label: '+ Nasi', price: 59000 } ]
      },
      {
        name: 'Sop Buntut',
        tags: ['andalan'],
        variants: [ { label: 'Ala Carte', price: 53000 }, { label: '+ Nasi', price: 59000 } ]
      },
      {
        name: 'Buntut Goreng',
        variants: [ { label: 'Ala Carte', price: 53000 }, { label: '+ Nasi', price: 59000 } ]
      },
      {
        name: 'Buntut Goreng Tepung',
        variants: [ { label: 'Ala Carte', price: 53000 }, { label: '+ Nasi', price: 59000 } ]
      },
      {
        name: 'Iga Goreng',
        variants: [ { label: 'Ala Carte', price: 53000 }, { label: '+ Nasi', price: 59000 } ]
      },
      {
        name: 'Iga Goreng Tepung',
        variants: [ { label: 'Ala Carte', price: 53000 }, { label: '+ Nasi', price: 59000 } ]
      },
      {
        name: 'Iga Bakar',
        tags: ['andalan'],
        variants: [ { label: 'Ala Carte', price: 53000 }, { label: '+ Nasi', price: 59000 } ]
      },
      {
        name: 'Iga Penyet',
        tags: ['pedas'],
        variants: [ { label: 'Ala Carte', price: 53000 }, { label: '+ Nasi', price: 59000 } ]
      },
      {
        name: 'Sop Iga',
        variants: [ { label: 'Ala Carte', price: 53000 }, { label: '+ Nasi', price: 59000 } ]
      }
    ]
  },
  {
    id: 'bab-5',
    numeral: 'V',
    title: 'Jejak Rasa Bangsawan',
    subtitle: 'Jejak rasa bangsawan dari berbagai daerah',
    group: 'utama',
    items: [
      {
        name: 'Rawon Nguling Pasuruan',
        tags: ['andalan'],
        variants: [ { label: 'Ala Carte', price: 43000 }, { label: '+ Nasi', price: 49000 } ]
      },
      {
        name: 'Ayam Betutu Ubud',
        tags: ['pedas'],
        variants: [ { label: 'Ala Carte', price: 37000 }, { label: '+ Nasi', price: 43000 } ]
      },
      {
        name: 'Ayam Pedas Bali Gilimanuk',
        tags: ['pedas'],
        variants: [ { label: 'Ala Carte', price: 37000 }, { label: '+ Nasi', price: 43000 } ]
      },
      {
        name: 'Ayam Bakar Klaten',
        variants: [ { label: 'Ala Carte', price: 37000 }, { label: '+ Nasi', price: 43000 } ]
      },
      { name: 'Ayam Penyet', price: 35000, tags: ['pedas'] },
      { name: 'Bakwan Penyet', price: 29000, tags: ['pedas'] },
      { name: 'Empal Penyet', price: 39000, tags: ['pedas'] },
      { name: 'Sate Ayam Madura', price: 41000 },
      { name: 'Gado-gado Menteng', price: 27000 },
      { name: 'Tahu Acar Sukoharjo', price: 19000 },
      { name: 'Bistik Daging ala Holland', price: 31000, tags: ['andalan'] },
      { name: 'Lontong Cap Go Meh', price: 35000, tags: ['andalan'] },
      { name: 'Nasi Goreng Kecombrang', price: 41000, tags: ['andalan'] },
      { name: 'Nasi Goreng Jawa', price: 41000 },
      { name: 'Mie Goreng Jawa', price: 23000 },
      { name: 'Mie Godhog', price: 23000 }
    ]
  },
  {
    id: 'bab-6',
    numeral: 'VI',
    title: 'Lelangan Warisan',
    subtitle: 'Sajian sayur penyeimbang jamuan',
    group: 'utama',
    items: [
      { name: 'Ca Kangkung Sambel Belacan', price: 19000, tags: ['pedas'] },
      { name: 'Ca Taoge Teri Lasem', price: 19000 },
      { name: 'Sayur Asem Betawi', price: 21000 },
      { name: 'Sambal', price: 13000, tags: ['pedas'] },
      { name: 'Lalapan', price: 13000 }
    ]
  },
  {
    id: 'bab-7',
    numeral: 'VII',
    title: 'Kudapan dan Pasar Nona',
    subtitle: 'Kudapan pasar dan camilan sore',
    group: 'kudapan',
    items: [
      { name: 'Heritage Platter', price: 29000, tags: ['andalan'] },
      { name: 'Bakwan Sayur Pasar Ngalam', price: 17000 },
      { name: 'Mendoan Banyumas', price: 15000 },
      { name: 'Dadar Jagung Kampung Nona', price: 19000 },
      { name: 'Tahu Petis Watudodol', price: 17000 },
      { name: 'Timus Karanganyar', price: 21000 },
      { name: 'Casava Van Java', price: 17000 },
      { name: 'Porffetjes Amsterdam', price: 23000 },
      { name: 'Bitterballen Den Haag', price: 25000, tags: ['andalan'] }
    ]
  },
  {
    id: 'bab-8',
    numeral: 'VIII',
    title: 'Seduhan, Wedang dan Koffie',
    subtitle: 'Seduhan rempah, wedang, dan koffie',
    group: 'kudapan',
    items: [
      {
        name: 'Teh Racikan Nona Laras Tawar',
        variants: [ { label: 'Panas (H)', price: 5000 }, { label: 'Dingin (C)', price: 9000 } ]
      },
      {
        name: 'Teh Racikan Nona Laras Manis',
        tags: ['andalan'],
        variants: [ { label: 'Panas (H)', price: 9000 }, { label: 'Dingin (C)', price: 13000 } ]
      },
      {
        name: 'Teh Tarik Malaka',
        variants: [ { label: 'Panas (H)', price: 15000 }, { label: 'Dingin (C)', price: 17000 } ]
      },
      {
        name: 'Sitrun Djawi',
        variants: [ { label: 'Panas (H)', price: 11000 }, { label: 'Dingin (C)', price: 15000 } ]
      },
      {
        name: 'Lime',
        variants: [ { label: 'Panas (H)', price: 11000 }, { label: 'Dingin (C)', price: 15000 } ]
      },
      {
        name: 'Jeruk Manis Pontianak',
        variants: [ { label: 'Panas (H)', price: 15000 }, { label: 'Dingin (C)', price: 17000 } ]
      },
      {
        name: 'Koffie Van Java',
        variants: [ { label: 'Panas (H)', price: 13000 }, { label: 'Dingin (C)', price: 15000 } ]
      },
      { name: 'Koffie Susu', price: 15000 },
      { name: 'Koffie Jahe', price: 15000 },
      { name: 'Koffie Susu Jahe', price: 17000 },
      { name: 'Es Koffie Degan Tjampoer', price: 25000, tags: ['andalan'] },
      { name: 'Wedang Jahe Gepuk', price: 13000 },
      { name: 'Susu Jahe De Haven', price: 17000 },
      { name: 'Wedang Uwuh Djawi Wangi', price: 15000, tags: ['andalan'] },
      { name: 'Serai Rempah Majapahit', price: 17000 },
      { name: 'Air Mineral', price: 15000 }
    ]
  },
  {
    id: 'bab-9',
    numeral: 'IX',
    title: 'Es Segaran dan Jus Djadoel',
    subtitle: 'Es segaran dan jus djadoel',
    group: 'kudapan',
    items: [
      { name: 'Es Siroep Bandung', price: 15000 },
      { name: 'Es Kelapa Muda', price: 19000 },
      { name: 'Es Kelapa Muda Jeruk', price: 21000 },
      { name: 'Es Blewah Siroep', price: 19000 },
      { name: 'Es Cincau Hijau Nona Laras', price: 21000, tags: ['andalan'] },
      { name: 'Es Cincau Hitam Nona Laras', price: 19000 },
      { name: 'Es Cincau Susu Nona Laras', price: 21000 },
      { name: 'Es Cincau Degan Nona Laras', price: 21000 },
      { name: 'Es Dawet Pasar Gedhe Solo', price: 25000, tags: ['andalan'] },
      { name: 'Jenang Grendol Laweyan', price: 25000 },
      { name: 'Jus Semangka', price: 25000 },
      { name: 'Jus Melon', price: 25000 },
      { name: 'Jus Sirsak', price: 25000 },
      { name: 'Jus Jambu', price: 25000 },
      { name: 'Jus Nanas', price: 25000 },
      { name: 'Jus Buah Naga', price: 25000 },
      { name: 'Jus Belimbing', price: 25000 },
      { name: 'Jus Jeruk', price: 27000 },
      { name: 'Jus Strawberry', price: 29000 },
      { name: 'Jus Alpukat', price: 29000 },
      { name: 'Jus Hijau Segar (Sawi-Nanas-Mint)', price: 27000 }
    ]
  }
];

/* Normalisasi: setiap item memperoleh id unik, varians baku, dan harga dasar. */
window.MENU_CHAPTERS.forEach(function (chapter, chapterIndex) {
  chapter.count = chapter.items.length;
  chapter.items.forEach(function (item, itemIndex) {
    item.id = 'b' + (chapterIndex + 1) + '-' + itemIndex;
    item.chapterId = chapter.id;
    item.chapterIndex = chapterIndex;
    item.tags = item.tags || [];
    if (!item.variants || !item.variants.length) {
      item.variants = [];
      item.price = item.price;
    }
    item.basePrice = item.variants.length
      ? Math.min.apply(null, item.variants.map(function (v) { return v.price; }))
      : item.price;
  });
});

window.MENU_INDEX = {};
window.MENU_TOTAL = 0;
window.MENU_CHAPTERS.forEach(function (chapter) {
  chapter.items.forEach(function (item) {
    window.MENU_INDEX[item.id] = item;
    window.MENU_TOTAL += 1;
  });
});
