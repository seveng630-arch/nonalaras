/* =========================================================================
   NONA LARAS · INDONESIAN HERITAGE CUISINE
   js/app.js

   Tanpa build tool, tanpa dependensi lokal. Semua modul bersifat progresif:
   jika GSAP/Lenis/SplitType gagal dimuat (jaringan lambat di ponsel), konten
   tetap tampil penuh dan tetap berfungsi.
   ========================================================================= */

(function () {
  'use strict';

  var CHAPTERS = window.MENU_CHAPTERS || [];
  var $  = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var PHONE = {
    table: '6282338454845',
    event: '628133007101'
  };

  var TIMES = [];
  for (var h = 10; h <= 21; h += 1) {
    TIMES.push({ value: String(h).padStart(2, '0') + ':00', label: String(h).padStart(2, '0') + '.00' });
  }

  var EVENT_TYPES = ['Arisan', 'Ulang Tahun', 'Rapat / Bisnis', 'Jamuan Keluarga', 'Acara Privat'];

  var MONTHS = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
                'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  var DAYS_SHORT = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  var DAYS_LONG  = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

  /* ─────────────────────────── ETALASE ─────────────────────────── */
  var etalase = { state: null, elements: [] };

  function createEtalase(initial) {
    return {
      value: initial,
      listeners: [],
      subscribe: function (fn) { this.listeners.push(fn); return fn; },
      set: function (next) {
        this.value = next;
        this.listeners.forEach(function (fn) { fn(next); });
      }
    };
  }

  etalase.state = createEtalase({ mode: 'table', filter: 'all', chapter: 0, query: '' });

  /* ─────────────────────── UTILITAS FORMAT ─────────────────────── */
  function rupiah(n) {
    return 'Rp ' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function todayStart() {
    var d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }

  function dateLabel(id) {
    // id: "2026-12-10"
    if (!id) return '';
    var parts = id.split('-');
    var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return DAYS_LONG[d.getDay()] + ', ' + d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear();
  }

  function isoDate(date) {
    return date.getFullYear() + '-' +
      String(date.getMonth() + 1).padStart(2, '0') + '-' +
      String(date.getDate()).padStart(2, '0');
  }

  /* ─────────────────────────── TOAST ─────────────────────────── */
  var toastEl = $('#toast');
  var toastTimer = null;
  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2600);
  }

  /* ─────────────────────── 1. SOROTAN MENU BARU ─────────────────────── */
  var SPOTLIGHT = [
    { name: 'Sego Sambel Lele Terbang', price: 22000, tags: ['pedas'] },
    { name: 'Ramesan Dapur Nona', price: 35000, tags: ['andalan'] },
    { name: 'Nasi Lodeh Ndalem + Es Teh Racikan Nona', price: 29000, tags: ['andalan'] }
  ];

  function findMenuItemByName(name) {
    for (var i = 0; i < CHAPTERS.length; i += 1) {
      var items = CHAPTERS[i].items;
      for (var j = 0; j < items.length; j += 1) {
        if (items[j].name === name) return items[j];
      }
    }
    return null;
  }

  function renderSpotlight() {
    var list = $('#spotlightList');
    if (!list) return;
    list.innerHTML = '';
    SPOTLIGHT.forEach(function (entry) {
      var item = findMenuItemByName(entry.name);
      if (!item) return;

      var li = document.createElement('li');
      li.className = 'spot-item';

      var badges = '';
      if (item.tags.indexOf('andalan') > -1) badges += '<span class="badge badge--andalan">Andalan Nona</span>';
      if (item.tags.indexOf('pedas') > -1) badges += '<span class="badge badge--pedas">Pedas</span>';

      li.innerHTML =
        '<div class="spot-item__body">' +
          '<p class="spot-item__name">' + escapeHtml(item.name) + '</p>' +
          '<div class="spot-item__meta">' +
            (badges ? '<span class="badges">' + badges + '</span>' : '') +
            '<span class="spot-item__price">' + rupiah(item.basePrice) + '</span>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="spot-item__pick" data-name="' + escapeAttr(item.name) + '">+ Pilih</button>';

      li.querySelector('.spot-item__pick').addEventListener('click', function () {
        addToCart(item, null, 1);
      });
      list.appendChild(li);
    });
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function escapeAttr(s) {
    return escapeHtml(s).replace(/"/g, '&quot;');
  }

  /* ───────────────────────── 2. BUKU MENU ───────────────────────── */

  var chapterTabs = $('#chapterTabs');
  var menuList = $('#menuList');
  var menuEmpty = $('#menuEmpty');
  var ledgerStatus = $('#ledgerStatus');
  var searchInput = $('#menuSearch');
  var searchClear = $('#searchClear');

  // Variasi terpilih per item: { itemId: variantIndex }
  var chosenVariant = {};
  CHAPTERS.forEach(function (ch) {
    ch.items.forEach(function (it) {
      chosenVariant[it.id] = 0;
    });
  });

  function renderChapterTabs() {
    if (!chapterTabs) return;
    chapterTabs.innerHTML = '';
    CHAPTERS.forEach(function (chapter, index) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chapter' + (index === etalase.state.value.chapter ? ' is-on' : '');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', index === etalase.state.value.chapter ? 'true' : 'false');
      btn.dataset.chapter = String(index);
      btn.innerHTML = '<span class="chapter__num">' + chapter.numeral + '</span>' + escapeHtml(chapter.title);
      btn.addEventListener('click', function () {
        selectChapter(index, true);
      });
      chapterTabs.appendChild(btn);
      if (index === etalase.state.value.chapter) {
        // pastikan tab aktif terlihat di layar ponsel
        setTimeout(function () { btn.scrollIntoView({ block: 'nearest', inline: 'center' }); }, 60);
      }
    });
  }

  function selectChapter(index, scrollToLedger) {
    var s = etalase.state.value;
    s.chapter = index;
    renderChapterTabs();
    updatePlate(index);
    renderMenu();
    if (scrollToLedger && window.matchMedia('(max-width: 980px)').matches) {
      var top = $('#menu').getBoundingClientRect().top + window.scrollY - 70;
      smoothTo(top);
    }
  }

  function updatePlate(index, override) {
    var chapter = CHAPTERS[index];
    if (!chapter) return;
    var plateNumeral = $('#plateNumeral');
    var plateTitle = $('#plateTitle');
    var plateCount = $('#plateCount');
    var plateIndex = $('#plateIndex');

    var numeral = override ? override.numeral : chapter.numeral;
    var title = override ? override.title : chapter.title;
    var count = override ? override.count : chapter.count;

    if (plateNumeral) plateNumeral.textContent = numeral;
    if (plateTitle) plateTitle.textContent = title;
    if (plateCount) plateCount.textContent = String(count);
    if (plateIndex) plateIndex.textContent = String(index + 1);

    $$('#plateIndexNav a').forEach(function (link, i) {
      link.classList.toggle('is-on', i === index);
      link.setAttribute('aria-current', i === index ? 'true' : 'false');
    });
  }

  function renderPlateIndex() {
    var nav = $('#plateIndexNav');
    if (!nav) return;
    nav.innerHTML = '';
    CHAPTERS.forEach(function (chapter, index) {
      var a = document.createElement('a');
      a.href = '#menu';
      a.innerHTML =
        '<span class="ix-num">' + chapter.numeral + '</span>' +
        '<span class="ix-title">' + escapeHtml(chapter.title) + '</span>' +
        '<span class="ix-count">' + chapter.count + '</span>';
      a.addEventListener('click', function (e) {
        e.preventDefault();
        selectChapter(index, true);
      });
      nav.appendChild(a);
    });
  }

  function matchesFilter(item, filter) {
    if (filter === 'andalan') return item.tags.indexOf('andalan') > -1;
    if (filter === 'pedas')   return item.tags.indexOf('pedas') > -1;
    if (filter === 'hemat')   return item.basePrice < 30000;
    return true;
  }

  function matchesQuery(item, q) {
    if (!q) return true;
    var needle = q.toLowerCase().trim();
    if (!needle) return true;
    if (item.name.toLowerCase().indexOf(needle) > -1) return true;
    var chapter = CHAPTERS[item.chapterIndex];
    if (chapter && chapter.title.toLowerCase().indexOf(needle) > -1) return true;
    return false;
  }

  function currentItems() {
    var s = etalase.state.value;
    var chapter = CHAPTERS[s.chapter];

    // Tanpa kata kunci: tampilkan bab yang sedang dibuka.
    if (!s.query.trim()) {
      if (!chapter) return [];
      return chapter.items.filter(function (item) {
        return matchesFilter(item, s.filter);
      });
    }

    // Dengan kata kunci: jelajahi seluruh sembilan bab sekaligus.
    return CHAPTERS.reduce(function (acc, chap) {
      chap.items.forEach(function (item) {
        if (matchesFilter(item, s.filter) && matchesQuery(item, s.query)) acc.push(item);
      });
      return acc;
    }, []);
  }

  function renderMenu() {
    if (!menuList) return;
    var s = etalase.state.value;
    var chapter = CHAPTERS[s.chapter];
    var items = currentItems();
    var searching = !!s.query.trim();

    menuList.innerHTML = '';

    if (searching) {
      // Kelompokkan hasil pencarian per bab agar tetap terbaca seperti buku menu.
      var lastChapter = -1;
      items.forEach(function (item) {
        if (item.chapterIndex !== lastChapter) {
          lastChapter = item.chapterIndex;
          var head = document.createElement('p');
          head.className = 'ledger__group';
          head.innerHTML = '<span class="mono">' + CHAPTERS[item.chapterIndex].numeral + '</span>' +
            escapeHtml(CHAPTERS[item.chapterIndex].title);
          menuList.appendChild(head);
        }
        menuList.appendChild(buildRow(item));
      });
    } else {
      items.forEach(function (item) {
        menuList.appendChild(buildRow(item));
      });
    }

    var hasItems = items.length > 0;
    if (menuEmpty) menuEmpty.hidden = hasItems;
    if (menuList) menuList.hidden = !hasItems;

    if (ledgerStatus) {
      var label;
      if (!hasItems) {
        label = 'Tidak ada hidangan yang cocok';
      } else if (searching) {
        label = items.length + ' hidangan ditemukan di seluruh buku menu';
      } else if (s.filter === 'all') {
        label = chapter.count + ' hidangan dalam ' + chapter.title;
      } else {
        label = items.length + ' dari ' + chapter.count + ' hidangan ditampilkan';
      }
      ledgerStatus.textContent = label;
    }

    // Plakat mengikuti konteks: bab aktif atau hasil pencarian.
    if (searching) {
      updatePlate(s.chapter, {
        numeral: 'Cari',
        title: hasItems ? items.length + ' hidangan ditemukan' : 'Tidak ada hidangan ditemukan',
        count: items.length
      });
    } else {
      updatePlate(s.chapter);
    }
  }

  function buildRow(item) {
    var wrap = document.createElement('article');
    wrap.className = 'mrow';
    wrap.dataset.itemId = item.id;

    var badgeHtml = '';
    if (item.tags.indexOf('andalan') > -1) badgeHtml += '<span class="badge badge--andalan">Andalan Nona</span>';
    if (item.tags.indexOf('pedas') > -1) badgeHtml += '<span class="badge badge--pedas">Pedas</span>';

    var line = document.createElement('div');
    line.className = 'mrow__line';
    line.innerHTML =
      '<h3 class="mrow__name">' + escapeHtml(item.name) + '</h3>' +
      (badgeHtml ? '<span class="badges">' + badgeHtml + '</span>' : '') +
      '<span class="leader" aria-hidden="true"></span>' +
      '<span class="mrow__price" data-price>' + rupiah(priceOf(item)) + '</span>' +
      '<button type="button" class="mrow__pick" aria-label="Tambahkan ' + escapeAttr(item.name) + ' ke pre-order">+ Pilih</button>';

    // Pada layar ponsel, lencana menumpang di bawah nama agar harga dan
    // tombol selalu berada di baris pertama yang sama.
    var badgeSlot = line.querySelector('.badges');
    if (badgeSlot) {
      var holder = document.createElement('span');
      holder.className = 'badges badges--mini';
      holder.innerHTML = badgeSlot.innerHTML;
      badgeSlot.remove();
      var nameEl = line.querySelector('.mrow__name');
      var stack = document.createElement('div');
      stack.className = 'mrow__stack';
      nameEl.parentNode.insertBefore(stack, nameEl);
      stack.appendChild(line.querySelector('.mrow__name'));
      stack.appendChild(holder);
    }

    line.querySelector('.mrow__pick').addEventListener('click', function () {
      var idx = chosenVariant[item.id] || 0;
      addToCart(item, item.variants.length ? item.variants[idx] : null, 1);
    });

    wrap.appendChild(line);

    if (item.variants.length) {
      var segs = document.createElement('div');
      segs.className = 'mrow__variants';
      segs.setAttribute('role', 'group');
      segs.setAttribute('aria-label', 'Pilihan penyajian ' + item.name);

      item.variants.forEach(function (variant, vi) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'seg' + (vi === (chosenVariant[item.id] || 0) ? ' is-on' : '');
        b.setAttribute('aria-pressed', vi === (chosenVariant[item.id] || 0) ? 'true' : 'false');
        b.textContent = variant.label;
        b.addEventListener('click', function () {
          chosenVariant[item.id] = vi;
          $$('.seg', segs).forEach(function (sib, si) {
            sib.classList.toggle('is-on', si === vi);
            sib.setAttribute('aria-pressed', si === vi ? 'true' : 'false');
          });
          var priceEl = wrap.querySelector('[data-price]');
          if (priceEl) {
            priceEl.textContent = rupiah(variant.price);
            if (window.gsap) {
              window.gsap.fromTo(priceEl, { opacity: 0.15 }, { opacity: 1, duration: 0.34, ease: 'power2.out' });
            }
          }
        });
        segs.appendChild(b);
      });

      wrap.appendChild(segs);
    }

    return wrap;
  }

  function priceOf(item) {
    var idx = chosenVariant[item.id] || 0;
    return item.variants.length ? item.variants[idx].price : item.price;
  }

  /* ─────────────────────── 3. KERANJANG PRE-ORDER ─────────────────────── */
  var cart = [];

  function cartKey(itemId, variantLabel) {
    return itemId + '::' + (variantLabel || '');
  }

  function findInCart(itemId, variantLabel) {
    var key = cartKey(itemId, variantLabel);
    for (var i = 0; i < cart.length; i += 1) {
      if (cart[i].key === key) return cart[i];
    }
    return null;
  }

  function addToCart(item, variant, qty) {
    var label = variant ? variant.label : '';
    var unit = variant ? variant.price : item.price;
    var existing = findInCart(item.id, label);

    if (existing) {
      existing.qty += (qty || 1);
    } else {
      cart.push({
        key: cartKey(item.id, label),
        itemId: item.id,
        name: item.name,
        variant: label,
        unit: unit,
        qty: qty || 1
      });
    }
    renderCart();
    toast(existing
      ? item.name + ' ditambahkan lagi ke pre-order'
      : item.name + (label ? ' (' + label + ')' : '') + ' masuk daftar pre-order');
  }

  function cartTotal() {
    return cart.reduce(function (sum, line) { return sum + line.unit * line.qty; }, 0);
  }

  function renderCart() {
    var list = $('#cartList');
    var empty = $('#cartEmpty');
    var count = $('#cartCount');
    var total = $('#cartTotal');
    var shortcut = $('#cartShortcut');
    if (!list) return;

    list.innerHTML = '';
    cart.forEach(function (line) {
      var li = document.createElement('li');
      li.className = 'citem';
      li.innerHTML =
        '<div>' +
          '<p class="citem__name">' + escapeHtml(line.name) + '</p>' +
          (line.variant ? '<p class="citem__var">' + escapeHtml(line.variant) + '</p>' : '') +
        '</div>' +
        '<p class="citem__price">' + rupiah(line.unit * line.qty) + '</p>' +
        '<div class="citem__toolbar">' +
          '<div class="stepper">' +
            '<button type="button" class="stepper__btn" data-act="dec" aria-label="Kurangi jumlah ' + escapeAttr(line.name) + '">&minus;</button>' +
            '<output class="stepper__val mono">' + line.qty + '</output>' +
            '<button type="button" class="stepper__btn" data-act="inc" aria-label="Tambah jumlah ' + escapeAttr(line.name) + '">+</button>' +
          '</div>' +
          '<button type="button" class="citem__del" data-act="del">Hapus</button>' +
        '</div>';

      li.querySelector('[data-act="dec"]').addEventListener('click', function () {
        if (line.qty <= 1) {
          removeLine(line.key);
        } else {
          line.qty -= 1;
          renderCart();
        }
      });
      li.querySelector('[data-act="inc"]').addEventListener('click', function () {
        line.qty += 1;
        renderCart();
      });
      li.querySelector('[data-act="del"]').addEventListener('click', function () {
        removeLine(line.key);
      });

      list.appendChild(li);
    });

    var n = cart.reduce(function (sum, l) { return sum + l.qty; }, 0);
    if (count) count.textContent = n === 0 ? 'Belum ada menu dipilih' : n + ' porsi dipilih';
    if (empty) empty.hidden = cart.length > 0;
    if (total) total.textContent = rupiah(cartTotal());
    if (shortcut) shortcut.hidden = cart.length > 0;
  }

  function removeLine(key) {
    cart = cart.filter(function (line) { return line.key !== key; });
    renderCart();
  }

  /* ─────────────────────── 4. KALENDER HERITAGE ─────────────────────── */
  var calendars = {};

  function buildCalendar(root) {
    var key = root.dataset.cal;
    var trigger = root.querySelector('[data-role="trigger"]');
    var valueEl = root.querySelector('[data-role="value"]');
    var pop = root.querySelector('.cal__pop');
    var state = {
      key: key,
      value: '',
      view: new Date(todayStart().getFullYear(), todayStart().getMonth(), 1)
    };
    calendars[key] = state;

    function paint() {
      var first = state.view;
      var year = first.getFullYear();
      var month = first.getMonth();
      var startDow = new Date(year, month, 1).getDay();
      var daysInMonth = new Date(year, month + 1, 0).getDate();
      var floor = todayStart();
      var floorIso = isoDate(floor);

      var cells = '';
      for (var d = 0; d < 7; d += 1) {
        cells += '<span class="cal__dow">' + DAYS_SHORT[d] + '</span>';
      }
      // Kotak kosong sebelum tanggal 1: elemen span biasa, bukan tombol.
      for (var e = 0; e < startDow; e += 1) {
        cells += '<span class="cal__blank" aria-hidden="true"></span>';
      }
      for (var day = 1; day <= daysInMonth; day += 1) {
        var date = new Date(year, month, day);
        var iso = isoDate(date);
        var off = date < floor;
        var cls = 'cal__day';
        if (off) cls += ' is-off';
        if (iso === floorIso) cls += ' is-today';
        if (iso === state.value) cls += ' is-on';

        if (off) {
          // Tanggal lampau: tombol nonaktif sungguhan, tanpa handler klik,
          // tanpa aria-pressed, dan tidak dapat difokuskan.
          cells += '<button type="button" class="' + cls + '" data-iso="' + iso + '" disabled aria-disabled="true" tabindex="-1">' + day + '</button>';
        } else {
          cells += '<button type="button" class="' + cls + '" data-iso="' + iso + '" aria-pressed="' + (iso === state.value ? 'true' : 'false') + '">' + day + '</button>';
        }
      }
      // Kotak kosong setelah tanggal terakhir.
      var trailing = (7 - ((startDow + daysInMonth) % 7)) % 7;
      for (var t = 0; t < trailing; t += 1) {
        cells += '<span class="cal__blank" aria-hidden="true"></span>';
      }

      // Panah kiri hanya aktif bila masih ada bulan yang boleh dibuka.
      var atFloor = year === floor.getFullYear() && month === floor.getMonth();
      var prevAttrs = atFloor ? ' disabled aria-disabled="true"' : '';

      pop.innerHTML =
        '<div class="cal__head">' +
          '<p class="cal__month">' + MONTHS[month] + ' <small>' + year + '</small></p>' +
          '<div class="cal__nav">' +
            '<button type="button" class="cal__navbtn" data-nav="-1" aria-label="Bulan sebelumnya"' + prevAttrs + '>' +
              '<svg viewBox="0 0 24 24"><path d="M15 5.5 8.5 12 15 18.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
            '</button>' +
            '<button type="button" class="cal__navbtn" data-nav="1" aria-label="Bulan berikutnya">' +
              '<svg viewBox="0 0 24 24"><path d="M9 5.5 15.5 12 9 18.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="cal__grid">' + cells + '</div>' +
        '<p class="cal__legend">Tanggal sebelum hari ini tidak dapat dipilih</p>';

      $$('.cal__navbtn', pop).forEach(function (btn) {
        // Tombol nonaktif tidak memperoleh listener sama sekali.
        if (btn.disabled) return;
        btn.addEventListener('click', function () {
          var delta = Number(btn.dataset.nav);
          var next = new Date(state.view.getFullYear(), state.view.getMonth() + delta, 1);
          var floorFirst = new Date(floor.getFullYear(), floor.getMonth(), 1);
          if (next < floorFirst) return;
          state.view = next;
          paint();
        });
      });

      $$('.cal__day[data-iso]', pop).forEach(function (btn) {
        // Hanya tanggal yang dapat dipilih yang menerima handler.
        if (btn.disabled) return;
        btn.addEventListener('click', function () {
          state.value = btn.dataset.iso;
          setCalendarValue(state.value);
          close();
        });
      });
    }

    function setCalendarValue(iso) {
      valueEl.textContent = dateLabel(iso);
      valueEl.classList.add('has-date');
      trigger.classList.remove('is-invalid');
      var field = trigger.closest('.field');
      if (field) field.classList.remove('is-invalid');
      clearError(key);
      if (window.gsap && !prefersReduced()) {
        window.gsap.fromTo(valueEl, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.42, ease: 'power3.out' });
      }
    }

    function open() {
      // jika nilai tersimpan, tampilkan bulan dari nilai tersebut
      if (state.value) {
        var p = state.value.split('-');
        state.view = new Date(Number(p[0]), Number(p[1]) - 1, 1);
      }
      paint();
      pop.hidden = false;
      trigger.setAttribute('aria-expanded', 'true');
      document.body.classList.add('is-locked');
      setTimeout(function () {
        var on = pop.querySelector('.cal__day.is-on') || pop.querySelector('.cal__day.is-today');
        if (on) on.focus({ preventScroll: true });
      }, 40);
    }

    function close() {
      pop.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('is-locked');
      trigger.focus({ preventScroll: true });
    }

    trigger.addEventListener('click', function () {
      if (pop.hidden) open();
      else close();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !pop.hidden) close();
    });

    document.addEventListener('click', function (e) {
      if (pop.hidden) return;
      if (root.contains(e.target)) return;
      close();
    });

    trigger.setAttribute('aria-expanded', 'false');
  }

  /* ─────────────────────── 5. PIL IHAN (jam, jenis acara) ─────────────────────── */
  function buildTimePills(container, key) {
    container.innerHTML = '';
    TIMES.forEach(function (slot, index) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'pill';
      b.dataset.value = slot.value;
      b.textContent = slot.label;
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () {
        $$('.pill', container).forEach(function (sib) {
          sib.classList.toggle('is-on', sib === b);
          sib.setAttribute('aria-pressed', sib === b ? 'true' : 'false');
        });
        clearError(key);
        if (window.gsap && !prefersReduced()) {
          window.gsap.fromTo(b, { scale: 0.94 }, { scale: 1, duration: 0.34, ease: 'back.out(2)' });
        }
      });
      container.appendChild(b);
    });
  }

  function buildEventTypePills(container) {
    container.innerHTML = '';
    EVENT_TYPES.forEach(function (label) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'pill';
      b.dataset.value = label;
      b.textContent = label;
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () {
        $$('.pill', container).forEach(function (sib) {
          sib.classList.toggle('is-on', sib === b);
          sib.setAttribute('aria-pressed', sib === b ? 'true' : 'false');
        });
        clearError('eventType');
      });
      container.appendChild(b);
    });
  }

  function selectedPill(container) {
    var on = container && container.querySelector('.pill.is-on');
    return on ? on.dataset.value : '';
  }

  /* ─────────────────────── 6. STEPPER ─────────────────────── */
  function buildStepper(root) {
    var min = Number(root.dataset.min || 1);
    var max = Number(root.dataset.max || 99);
    var start = Number(root.dataset.start || min);
    var value = start;
    var valEl = root.querySelector('.stepper__val');
    var dec = root.querySelector('[data-step="-1"]');
    var inc = root.querySelector('[data-step="1"]');

    function paint() {
      valEl.textContent = String(value);
      dec.disabled = value <= min;
      inc.disabled = value >= max;
    }
    root.getValue = function () { return value; };

    dec.addEventListener('click', function () {
      if (value > min) { value -= 1; paint(); }
      if (window.gsap && !prefersReduced()) {
        window.gsap.fromTo(valEl, { x: -4, opacity: 0.4 }, { x: 0, opacity: 1, duration: 0.28, ease: 'power2.out' });
      }
    });
    inc.addEventListener('click', function () {
      if (value < max) { value += 1; paint(); }
      if (window.gsap && !prefersReduced()) {
        window.gsap.fromTo(valEl, { x: 4, opacity: 0.4 }, { x: 0, opacity: 1, duration: 0.28, ease: 'power2.out' });
      }
    });
    paint();
  }

  /* ─────────────────────── 7. PENGALIH MODE ─────────────────────── */
  function setMode(mode) {
    etalase.state.value.mode = mode;
    var tabTable = $('#tabTable');
    var tabEvent = $('#tabEvent');
    var formTable = $('#modeTable');
    var formEvent = $('#modeEvent');
    if (!tabTable || !tabEvent || !formTable || !formEvent) return;

    var isTable = mode === 'table';
    tabTable.classList.toggle('is-on', isTable);
    tabEvent.classList.toggle('is-on', !isTable);
    tabTable.setAttribute('aria-selected', isTable ? 'true' : 'false');
    tabEvent.setAttribute('aria-selected', isTable ? 'false' : 'true');
    formTable.hidden = !isTable;
    formEvent.hidden = isTable;

    if (window.gsap && !prefersReduced()) {
      var target = isTable ? formTable : formEvent;
      window.gsap.fromTo(target, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' });
    }
    clearAllErrors();
  }

  /* ─────────────────────── 8. VALIDASI ─────────────────────── */
  var ERROR_TEXT = {
    tableName:   'Mohon isi nama pemesan agar admin mengenali pesanan Anda.',
    tableDate:   'Mohon pilih tanggal kedatangan Anda.',
    tableTime:   'Mohon pilih jam kedatangan.',
    eventType:   'Mohon pilih jenis acara.',
    eventPic:    'Mohon isi nama penanggung jawab acara.',
    eventDate:   'Mohon pilih tanggal acara.',
    eventTime:   'Mohon pilih jam mulai acara.'
  };

  function setError(key, show) {
    var errEl = document.querySelector('[data-err="' + key + '"]');
    if (!errEl) return;
    errEl.textContent = ERROR_TEXT[key] || '';
    errEl.classList.toggle('is-on', !!show);
    var field = errEl.closest('.field');
    if (field) field.classList.toggle('is-invalid', !!show);
    if (show && window.gsap && !prefersReduced()) {
      window.gsap.fromTo(errEl, { opacity: 0, y: -4 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' });
    }
  }

  function clearError(key) {
    var errEl = document.querySelector('[data-err="' + key + '"]');
    if (!errEl) return;
    errEl.classList.remove('is-on');
    errEl.textContent = '';
    var field = errEl.closest('.field');
    if (field) field.classList.remove('is-invalid');
  }

  function clearAllErrors() {
    Object.keys(ERROR_TEXT).forEach(clearError);
  }

  function focusFieldFor(key) {
    var map = {
      tableName: '#tableName',
      eventPic: '#eventPic'
    };
    if (map[key]) {
      var el = $(map[key]);
      if (el) { el.focus({ preventScroll: false }); el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
      return;
    }
    var errEl = document.querySelector('[data-err="' + key + '"]');
    if (errEl) {
      var trigger = errEl.closest('.field').querySelector('.cal__trigger, .pill');
      if (trigger) trigger.focus({ preventScroll: true });
    }
  }

  /* ─────────────────────── 9. WHATSAPP ─────────────────────── */
  var WA_SEP = '─────────────';

  function cartLines() {
    return cart.map(function (line) {
      return '• ' + line.name +
        (line.variant ? ' (' + line.variant + ')' : '') +
        ' × ' + line.qty +
        ' · ' + rupiah(line.unit * line.qty);
    }).join('\n');
  }

  function buildMessage(mode) {
    var lines = [];
    var now = new Date();
    var stamp = DAYS_LONG[now.getDay()] + ', ' + now.getDate() + ' ' + MONTHS[now.getMonth()] + ' ' + now.getFullYear();

    if (mode === 'table') {
      var name = ($('#tableName') || {}).value || '';
      var date = (calendars['tableDate'] || {}).value || '';
      var time = selectedPill($('[data-times="tableTime"]'));
      var guests = stepperValue('tableGuests');
      var note = (($('#tableNote') || {}).value || '').trim();

      lines.push('*RESERVASI MEJA · NONA LARAS*');
      lines.push(WA_SEP);
      lines.push('Nama Pemesan: ' + name.trim());
      lines.push('Tanggal Kedatangan: ' + dateLabel(date));
      lines.push('Jam Kedatangan: ' + time.replace(':', '.') + ' WIB');
      lines.push('Jumlah Tamu: ' + guests + ' orang');
      if (note) lines.push('Catatan Tambahan: ' + note);
    } else {
      var type = selectedPill($('[data-event-types="eventType"]'));
      var eventName = (($('#eventName') || {}).value || '').trim();
      var pic = (($('#eventPic') || {}).value || '').trim();
      var eDate = (calendars['eventDate'] || {}).value || '';
      var eTime = selectedPill($('[data-times="eventTime"]'));
      var eGuests = stepperValue('eventGuests');
      var eNote = (($('#eventNote') || {}).value || '').trim();

      lines.push('*RESERVASI ACARA · NONA LARAS*');
      lines.push(WA_SEP);
      lines.push('Jenis Acara: ' + type);
      if (eventName) lines.push('Nama Acara: ' + eventName);
      lines.push('Penanggung Jawab: ' + pic);
      lines.push('Tanggal Acara: ' + dateLabel(eDate));
      lines.push('Jam Mulai: ' + eTime.replace(':', '.') + ' WIB');
      lines.push('Estimasi Jumlah Tamu: ' + eGuests + ' orang');
      if (eNote) lines.push('Catatan Kebutuhan: ' + eNote);
    }

    if (cart.length) {
      lines.push('');
      lines.push('*Pre-Order Menu*');
      lines.push(cartLines());
      lines.push('Estimasi Subtotal Menu: ' + rupiah(cartTotal()));
    }

    lines.push('');
    lines.push(WA_SEP);
    lines.push('Dikirim melalui situs nonalaras · ' + stamp);

    return lines.join('\n');
  }

  function stepperValue(key) {
    var root = document.querySelector('[data-stepper="' + key + '"]');
    if (root && typeof root.getValue === 'function') return root.getValue();
    return 1;
  }

  function validate(mode) {
    var ok = true;
    var firstInvalid = null;

    function check(key, filled) {
      if (!filled) {
        setError(key, true);
        if (!firstInvalid) firstInvalid = key;
        ok = false;
      } else {
        clearError(key);
      }
    }

    if (mode === 'table') {
      var nameEl = $('#tableName');
      check('tableName', !!(nameEl && nameEl.value.trim()));
      check('tableDate', !!((calendars['tableDate'] || {}).value));
      check('tableTime', !!selectedPill($('[data-times="tableTime"]')));
    } else {
      check('eventType', !!selectedPill($('[data-event-types="eventType"]')));
      var picEl = $('#eventPic');
      check('eventPic', !!(picEl && picEl.value.trim()));
      check('eventDate', !!((calendars['eventDate'] || {}).value));
      check('eventTime', !!selectedPill($('[data-times="eventTime"]')));
    }

    if (!ok && firstInvalid) {
      focusFieldFor(firstInvalid);
      toast('Mohon lengkapi kolom yang ditandai terlebih dahulu.');
    }
    return ok;
  }

  function submitMode(mode) {
    if (!validate(mode)) return;
    var phone = mode === 'table' ? PHONE.table : PHONE.event;
    var message = buildMessage(mode);
    var url = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(message);
    window.open(url, '_blank', 'noopener');
    toast('Pesan Anda siap dikirim melalui WhatsApp.');
  }

  /* ─────────────────────── 10. GULIR HALUS ─────────────────────── */
  var lenis = null;

  function prefersReduced() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function smoothTo(y) {
    if (lenis) {
      lenis.scrollTo(y, { duration: 1.15 });
    } else {
      window.scrollTo({ top: y, behavior: prefersReduced() ? 'auto' : 'smooth' });
    }
  }

  function initLenis() {
    if (typeof window.Lenis === 'undefined' || prefersReduced()) return;

    // Lenis hanya diaktifkan pada perangkat sentuh. Di desktop, gulir bawaan
    // sudah mulus dan jauh lebih ringan; memaksakan lerp di desktop membuat
    // halaman terasa berat.
    var isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    if (!isTouch) return;

    lenis = new window.Lenis({
      duration: 0.9,
      easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
      smoothWheel: false,
      syncTouch: true,
      touchMultiplier: 1.1
    });
    window.__lenis = lenis;

    var ticking = false;
    lenis.on('scroll', function () {
      if (!window.ScrollTrigger || ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        window.ScrollTrigger.update();
        ticking = false;
      });
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  function initAnchors() {
    document.addEventListener('click', function (e) {
      var link = e.target.closest('a[href^="#"]');
      if (!link) return;
      var id = link.getAttribute('href');
      if (!id || id === '#') return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var offset = id === '#beranda' ? 0 : 76;
      var y = target.getBoundingClientRect().top + window.scrollY - (id === '#beranda' ? 0 : offset);
      smoothTo(Math.max(0, y));
      if (history.replaceState) history.replaceState(null, '', id);
    });
  }

  /* ─────────────────────── 11. DOCK TOUCH BLOOM ─────────────────────── */
  function initDockBloom() {
    var dock = $('#dock');
    if (!dock) return;

    function bloom() { dock.classList.add('is-bloom'); }
    function fade() { dock.classList.remove('is-bloom'); }

    var targets = [dock].concat($$('a, button', dock));

    targets.forEach(function (el) {
      el.addEventListener('pointerdown', bloom);
      el.addEventListener('pointerup', fade);
      el.addEventListener('pointerleave', fade);
      el.addEventListener('pointercancel', fade);
      el.addEventListener('touchstart', bloom, { passive: true });
      el.addEventListener('touchend', fade, { passive: true });
      el.addEventListener('touchcancel', fade, { passive: true });
      el.addEventListener('blur', fade);
    });

    // Jaga agar bloom tidak tertahan saat jari bergeser keluar kapsul
    document.addEventListener('pointerup', fade);
    document.addEventListener('touchend', fade, { passive: true });
  }

  /* ─────────────────────── 12. KOREografi ANIMASI ─────────────────────── */
  function initChoreography() {
    if (!window.gsap) return;
    var gsap = window.gsap;

    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

    if (prefersReduced()) {
      document.documentElement.classList.remove('is-animating');
      return;
    }

    document.documentElement.classList.add('is-animating');
    gsap.defaults({ ease: 'power3.out' });

    // ── Hero: pemecahan baris tipografi
    var title = $('.hero__title');
    if (title && window.SplitType) {
      try {
        var split = new window.SplitType(title, { types: 'lines,words', lineClass: 'line', wordClass: 'word' });
        var allWords = (split.words || []).length ? split.words : $$('.word', title);
        gsap.set(allWords, { yPercent: 118 });
        gsap.to(allWords, {
          yPercent: 0,
          duration: 1.15,
          stagger: 0.035,
          ease: 'power4.out',
          delay: 0.12
        });
      } catch (err) {
        gsap.fromTo(title, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9 });
      }
    }

    // ── Hero: teks lain + tirai foto
    var heroMisc = $$('.hero__text .reveal').filter(function (el) { return el !== title; });
    gsap.fromTo(heroMisc, { opacity: 0, y: 26 }, {
      opacity: 1, y: 0, duration: 0.95, stagger: 0.09, delay: 0.34, ease: 'power3.out'
    });

    var heroCurtain = $('.hero__frame .frame__curtain');
    if (heroCurtain) {
      gsap.set(heroCurtain, { scaleY: 1 });
      gsap.to(heroCurtain, { scaleY: 0, duration: 1.35, delay: 0.28, ease: 'expo.inOut' });
      var heroImg = $('.hero__frame img');
      if (heroImg) {
        gsap.fromTo(heroImg, { scale: 1.14 }, { scale: 1, duration: 1.7, delay: 0.28, ease: 'expo.out' });
      }
    }
    var heroFrame = $('.hero__frame');
    if (heroFrame) {
      gsap.fromTo(heroFrame, { opacity: 0, y: 34 }, {
        opacity: 1, y: 0, duration: 1.15, delay: 0.18, ease: 'power3.out'
      });
    }

    if (!window.ScrollTrigger) {
      document.documentElement.classList.remove('is-animating');
      return;
    }

    /* Pengamat tampilan: lebih andal daripada ScrollTrigger untuk kemunculan
       satu kali, karena tetap bekerja ketika halaman dibuka dalam keadaan
       sudah tergulir atau ketika tata letak berubah tinggi. */
    function watch(target, onFirstSeen, margin) {
      if (!('IntersectionObserver' in window)) {
        onFirstSeen(target);
        return;
      }
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          io.unobserve(entry.target);
          onFirstSeen(entry.target);
        });
      }, { rootMargin: margin || '0px 0px -6% 0px', threshold: 0.05 });
      io.observe(target);
      return io;
    }

    // ── Reveal bertahap per seksi
    $$('section').forEach(function (section) {
      var bits = $$('.reveal', section);
      if (!bits.length) return;
      gsap.set(bits, { opacity: 0, y: 30 });
      watch(section, function () {
        gsap.to(bits, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.075,
          ease: 'power3.out',
          overwrite: true
        });
      }, '0px 0px -10% 0px');
    });

    // ── Tirai bingkai foto (curtain reveal)
    $$('.reveal-frame').forEach(function (frame) {
      var curtain = frame.querySelector('.frame__curtain');
      var img = frame.querySelector('img');
      gsap.set(frame, { opacity: 0, y: 22 });
      if (curtain) gsap.set(curtain, { scaleY: 1 });
      if (img) gsap.set(img, { scale: 1.1 });

      watch(frame, function () {
        if (curtain) gsap.to(curtain, { scaleY: 0, duration: 1.15, ease: 'expo.inOut', overwrite: true });
        if (img) gsap.to(img, { scale: 1, duration: 1.4, ease: 'expo.out', overwrite: true });
        gsap.to(frame, { opacity: 1, y: 0, duration: 0.85, ease: 'power2.out', overwrite: true });
      }, '0px 0px -4% 0px');
    });

    // ── Parallax halus foto hero
    var heroFrameImg = $('.hero__frame img');
    if (heroFrameImg) {
      gsap.to(heroFrameImg, {
        yPercent: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }

    // ── Foto panel sticky sudah tidak digunakan: panel kiri kini dibentuk
    //    sepenuhnya oleh tipografi, tanpa gambar dan tanpa paralaks.

    // ── Parallax ringan pada bingkai galeri
    $$('.room .frame img').forEach(function (img, i) {
      gsap.to(img, {
        yPercent: i % 2 === 0 ? -5 : 5,
        ease: 'none',
        scrollTrigger: {
          trigger: img.closest('.room'),
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    });

    // ── Angka ulasan: naik lembut
    var score = $('.visit__score');
    if (score) {
      watch($('.visit'), function () {
        gsap.fromTo(score, { opacity: 0, y: 18 }, {
          opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', overwrite: true
        });
      });
    }

    // ── Jaring pengaman: bila pengamat tidak pernah melapor, tampilkan semua
    setTimeout(function () {
      $$('.reveal, .reveal-frame').forEach(function (el) {
        if (parseFloat(getComputedStyle(el).opacity) < 0.9) {
          gsap.to(el, { opacity: 1, y: 0, duration: 0.6, overwrite: true });
          var c = el.querySelector && el.querySelector('.frame__curtain');
          if (c) gsap.to(c, { scaleY: 0, duration: 0.8, overwrite: true });
        }
      });
    }, 5200);

    window.addEventListener('resize', function () {
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    });
  }

  /* ─────────────────────── 13. INISIALISASI ─────────────────────── */
  function bindControls() {
    // Tab bab
    renderChapterTabs();

    // Saringan sifat
    $$('.chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        etalase.state.value.filter = chip.dataset.filter;
        $$('.chip').forEach(function (c) { c.classList.toggle('is-on', c === chip); });
        renderMenu();
      });
    });

    // Pencarian
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        var v = searchInput.value;
        etalase.state.value.query = v;
        if (searchClear) searchClear.hidden = !v;
        renderMenu();
      });
    }
    if (searchClear) {
      searchClear.addEventListener('click', function () {
        searchInput.value = '';
        etalase.state.value.query = '';
        searchClear.hidden = true;
        renderMenu();
        searchInput.focus();
      });
    }
    var resetSearch = $('#resetSearch');
    if (resetSearch) {
      resetSearch.addEventListener('click', function () {
        if (searchInput) searchInput.value = '';
        etalase.state.value.query = '';
        etalase.state.value.filter = 'all';
        if (searchClear) searchClear.hidden = true;
        $$('.chip').forEach(function (c) {
          c.classList.toggle('is-on', c.dataset.filter === 'all');
        });
        renderMenu();
      });
    }

    // Kalender
    $$('.cal').forEach(buildCalendar);

    // Pil waktu
    $$('[data-times]').forEach(function (container) {
      buildTimePills(container, container.dataset.times);
    });

    // Pil jenis acara
    var eventTypes = $('[data-event-types]');
    if (eventTypes) buildEventTypePills(eventTypes);

    // Stepper
    $$('[data-stepper]').forEach(buildStepper);

    // Pengalih mode
    var tabTable = $('#tabTable');
    var tabEvent = $('#tabEvent');
    if (tabTable) tabTable.addEventListener('click', function () { setMode('table'); });
    if (tabEvent) tabEvent.addEventListener('click', function () { setMode('event'); });

    // Formulir
    var formTable = $('#modeTable');
    var formEvent = $('#modeEvent');
    if (formTable) {
      formTable.addEventListener('submit', function (e) {
        e.preventDefault();
        submitMode('table');
      });
    }
    if (formEvent) {
      formEvent.addEventListener('submit', function (e) {
        e.preventDefault();
        submitMode('event');
      });
    }

    // Bersihkan galat saat pengguna mengetik
    [['#tableName', 'tableName'], ['#eventPic', 'eventPic']].forEach(function (pair) {
      var el = $(pair[0]);
      if (el) el.addEventListener('input', function () { clearError(pair[1]); });
    });
  }

  function init() {
    if (!CHAPTERS.length) return;

    renderSpotlight();
    renderPlateIndex();
    bindControls();
    renderMenu();
    updatePlate(etalase.state.value.chapter);
    renderCart();

    initLenis();
    initAnchors();
    initDockBloom();

    if (document.readyState === 'complete') {
      initChoreography();
    } else {
      window.addEventListener('load', initChoreography);
      // Pengaman: jika load tertahan aset lambat, animasikan setelah 1,2 detik
      setTimeout(function () {
        if (!document.documentElement.classList.contains('is-animating') && !window.__choreoDone) {
          window.__choreoDone = true;
          initChoreography();
        }
      }, 1200);
    }

    if (window.ScrollTrigger) {
      window.addEventListener('load', function () { window.ScrollTrigger.refresh(); });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
