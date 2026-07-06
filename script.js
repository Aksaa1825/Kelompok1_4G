// ==========================================
// 3BeradikStore - Main JavaScript Logic
// Converted from React/TSX to Vanilla JS
// ==========================================

'use strict';

// ==========================================
// DATA: GAMES
// ==========================================
const GAMES = [
  {
    id: 'mlbb',
    name: 'Mobile Legends',
    category: 'Mobile',
    image: 'https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?w=500&auto=format&fit=crop&q=60',
    logo: '🎮',
    banner: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&auto=format&fit=crop&q=80',
    needsZoneId: true,
    placeholderId: 'User ID (contoh: 123456789)',
    placeholderZone: 'Zone ID (contoh: 1234)',
    items: [
      { id: 'ml_5',       name: '5 Diamonds',           price: 1500,   originalPrice: 2000,   hot: false },
      { id: 'ml_12',      name: '12 Diamonds',          price: 3500,   originalPrice: 4500,   hot: false },
      { id: 'ml_19',      name: '19 Diamonds',          price: 5200,   originalPrice: 6500,   hot: false },
      { id: 'ml_86',      name: '86 Diamonds',          price: 20000,  originalPrice: 25000,  hot: true  },
      { id: 'ml_172',     name: '172 Diamonds',         price: 40000,  originalPrice: 50000,  hot: false },
      { id: 'ml_257',     name: '257 Diamonds',         price: 60000,  originalPrice: 75000,  hot: false },
      { id: 'ml_706',     name: '706 Diamonds',         price: 160000, originalPrice: 200000, hot: true  },
      { id: 'ml_twilight',name: 'Twilight Pass',        price: 145000, originalPrice: 180000, hot: true  },
      { id: 'ml_weekly',  name: 'Weekly Diamond Pass',  price: 28000,  originalPrice: 35000,  hot: true  }
    ]
  },
  {
    id: 'pubgm',
    name: 'PUBG Mobile',
    category: 'Mobile',
    image: 'https://images.unsplash.com/photo-1589241062272-c0a000072dfa?w=500&auto=format&fit=crop&q=60',
    logo: '🪂',
    banner: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1200&auto=format&fit=crop&q=80',
    needsZoneId: false,
    placeholderId: 'Character ID (contoh: 512419223)',
    items: [
      { id: 'pubg_30',   name: '30 + 2 Unknown Cash',  price: 7000,   originalPrice: 9000,   hot: false },
      { id: 'pubg_60',   name: '60 Unknown Cash',       price: 13500,  originalPrice: 16000,  hot: false },
      { id: 'pubg_325',  name: '325 Unknown Cash',      price: 68000,  originalPrice: 80000,  hot: true  },
      { id: 'pubg_660',  name: '660 Unknown Cash',      price: 135000, originalPrice: 155000, hot: true  },
      { id: 'pubg_1800', name: '1800 Unknown Cash',     price: 340000, originalPrice: 400000, hot: false }
    ]
  },
  {
    id: 'roblox',
    name: 'Roblox (Robux)',
    category: 'Voucher',
    image: 'https://images.unsplash.com/photo-1596496050827-8299e0220de1?w=500&auto=format&fit=crop&q=60',
    logo: '🧱',
    banner: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1200&auto=format&fit=crop&q=80',
    needsZoneId: false,
    placeholderId: 'Username Roblox',
    items: [
      { id: 'robux_80',   name: '80 Robux (Instan)',    price: 15000,  originalPrice: 20000,  hot: false },
      { id: 'robux_400',  name: '400 Robux (Instan)',   price: 69000,  originalPrice: 85000,  hot: true  },
      { id: 'robux_800',  name: '800 Robux (Instan)',   price: 138000, originalPrice: 160000, hot: true  },
      { id: 'robux_1700', name: '1700 Robux (Instan)',  price: 285000, originalPrice: 320000, hot: false }
    ]
  },
  {
    id: 'valorant',
    name: 'Valorant Points',
    category: 'PC',
    image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=500&auto=format&fit=crop&q=60',
    logo: '🎯',
    banner: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&auto=format&fit=crop&q=80',
    needsZoneId: false,
    placeholderId: 'Riot ID & Tagline (contoh: Jett#KR1)',
    items: [
      { id: 'val_125',  name: '125 Points',  price: 14000,  originalPrice: 18000,  hot: false },
      { id: 'val_375',  name: '375 Points',  price: 41000,  originalPrice: 50000,  hot: false },
      { id: 'val_625',  name: '625 Points',  price: 67000,  originalPrice: 80000,  hot: true  },
      { id: 'val_1125', name: '1125 Points', price: 119000, originalPrice: 140000, hot: true  },
      { id: 'val_1650', name: '1650 Points', price: 172000, originalPrice: 200000, hot: false }
    ]
  },
  {
    id: 'genshin',
    name: 'Genshin Impact',
    category: 'PC',
    image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=500&auto=format&fit=crop&q=60',
    logo: '✨',
    banner: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1200&auto=format&fit=crop&q=80',
    needsZoneId: true,
    placeholderId: 'UID Genshin Impact',
    placeholderZone: 'Server (contoh: Asia/America/Europe)',
    items: [
      { id: 'gen_60',     name: '60 Genesis Crystals',    price: 14500,  originalPrice: 17000,  hot: false },
      { id: 'gen_300',    name: '300 + 30 Crystals',      price: 71000,  originalPrice: 85000,  hot: true  },
      { id: 'gen_980',    name: '980 + 110 Crystals',     price: 215000, originalPrice: 250000, hot: false },
      { id: 'gen_welkin', name: 'Welkin Moon Blessing',   price: 72000,  originalPrice: 90000,  hot: true  }
    ]
  },
  {
    id: 'freefire',
    name: 'Free Fire',
    category: 'Mobile',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&auto=format&fit=crop&q=60',
    logo: '🔥',
    banner: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&auto=format&fit=crop&q=80',
    needsZoneId: false,
    placeholderId: 'Player ID Free Fire',
    items: [
      { id: 'ff_5',          name: '5 Diamonds',       price: 1000,  originalPrice: 1500,  hot: false },
      { id: 'ff_50',         name: '50 Diamonds',      price: 8000,  originalPrice: 10000, hot: false },
      { id: 'ff_140',        name: '140 Diamonds',     price: 20000, originalPrice: 25000, hot: true  },
      { id: 'ff_355',        name: '355 Diamonds',     price: 48000, originalPrice: 60000, hot: true  },
      { id: 'ff_membership', name: 'Weekly Member FF', price: 33000, originalPrice: 40000, hot: true  }
    ]
  },
  {
    id: 'hok',
    name: 'Honor of Kings',
    category: 'Mobile',
    image: 'https://images.unsplash.com/photo-1627856013091-fed6e4e30025?w=500&auto=format&fit=crop&q=60',
    logo: '👑',
    banner: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1200&auto=format&fit=crop&q=80',
    needsZoneId: false,
    placeholderId: 'User ID (HOK)',
    items: [
      { id: 'hok_8',      name: '8 Tokens',    price: 2000,  originalPrice: 3000,  hot: false },
      { id: 'hok_88',     name: '88 Tokens',   price: 18000, originalPrice: 22000, hot: true  },
      { id: 'hok_252',    name: '252 Tokens',  price: 54000, originalPrice: 65000, hot: true  },
      { id: 'hok_weekly', name: 'Weekly Card', price: 15000, originalPrice: 20000, hot: true  }
    ]
  },
  {
    id: 'steam',
    name: 'Steam Wallet IDR',
    category: 'Voucher',
    image: 'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=500&auto=format&fit=crop&q=60',
    logo: '⚙️',
    banner: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=1200&auto=format&fit=crop&q=80',
    needsZoneId: false,
    placeholderId: 'Steam ID / Email',
    items: [
      { id: 'steam_12',  name: 'Steam Wallet 12.000 IDR',  price: 15500,  originalPrice: 18000,  hot: false },
      { id: 'steam_45',  name: 'Steam Wallet 45.000 IDR',  price: 53000,  originalPrice: 60000,  hot: true  },
      { id: 'steam_90',  name: 'Steam Wallet 90.000 IDR',  price: 104000, originalPrice: 120000, hot: true  },
      { id: 'steam_250', name: 'Steam Wallet 250.000 IDR', price: 285000, originalPrice: 310000, hot: false }
    ]
  }
];

// ==========================================
// DATA: PAYMENT METHODS
// ==========================================
const PAYMENTS = [
  { id: 'qris',      name: 'QRIS (Gopay/OVO/Dana/LinkAja)', category: 'Instant E-Money', fee: 0,    logo: '📱', time: 'Instan 24/7'        },
  { id: 'gopay',     name: 'GoPay',                          category: 'E-Wallet',        fee: 1000, logo: '🟢', time: 'Instan'             },
  { id: 'dana',      name: 'DANA',                           category: 'E-Wallet',        fee: 1000, logo: '🔵', time: 'Instan'             },
  { id: 'shopeepay', name: 'ShopeePay',                      category: 'E-Wallet',        fee: 1500, logo: '🟠', time: 'Instan'             },
  { id: 'bca',       name: 'BCA Virtual Account',            category: 'VA Bank',         fee: 2500, logo: '🏦', time: '1-3 Menit'         },
  { id: 'bri',       name: 'BRI Virtual Account',            category: 'VA Bank',         fee: 2500, logo: '🏦', time: '1-3 Menit'         },
  { id: 'mandiri',   name: 'Mandiri Virtual Account',        category: 'VA Bank',         fee: 2500, logo: '🏦', time: '1-3 Menit'         },
  { id: 'alfamart',  name: 'Alfamart',                       category: 'Retail',          fee: 3500, logo: '🏪', time: 'Konfirmasi Manual'  }
];

// ==========================================
// DATA: FAQ
// ==========================================
const FAQS = [
  {
    q: 'Berapa lama proses top up di 3BeradikStore?',
    a: 'Sistem kami terhubung langsung dengan API Provider terkemuka sehingga proses top up diproses secara otomatis dalam waktu 10 hingga 30 detik setelah pembayaran terverifikasi.'
  },
  {
    q: 'Apakah top up di sini aman dan legal?',
    a: '100% aman dan legal. Kami menggunakan jalur resmi langsung dari publisher masing-masing game. Akun Anda dijamin anti-banned.'
  },
  {
    q: 'Bagaimana jika saya salah menuliskan User ID?',
    a: 'Transaksi yang sudah terproses ke server publisher tidak dapat dibatalkan atau direfund. Harap pastikan kembali User ID dan Server ID Anda dengan teliti sebelum membayar.'
  },
  {
    q: 'Metode pembayaran apa saja yang didukung?',
    a: 'Kami menyediakan metode pembayaran digital super lengkap mulai dari QRIS (GoPay, DANA, OVO), ShopeePay, Transfer Virtual Account Bank Nasional, hingga Retail Outlet (Alfamart/Indomaret).'
  }
];

// ==========================================
// DATA: LEADERBOARD
// ==========================================
const LEADERBOARD = [
  { rank: 1, name: 'SultanMLBB_99',    total: 14500000, game: 'Mobile Legends',  avatar: '🥇' },
  { rank: 2, name: 'GachaGod_Genshin', total: 11200000, game: 'Genshin Impact',  avatar: '🥈' },
  { rank: 3, name: 'AimBotValorant',   total: 8750000,  game: 'Valorant',        avatar: '🥉' },
  { rank: 4, name: 'RobuxCollector',   total: 6400000,  game: 'Roblox (Robux)',  avatar: '👤' },
  { rank: 5, name: 'FreeFireBooyah',   total: 5100000,  game: 'Free Fire',       avatar: '👤' }
];

// ==========================================
// DATA: PROMOS
// ==========================================
const PROMOS = [
  { title: 'Diskon Akhir Pekan 15%',      code: 'WEEKENDSERU',  desc: 'Potongan harga spesial untuk seluruh item MLBB & Free Fire!' },
  { title: 'Cashback 10% QRIS',           code: 'PAYQRIS',      desc: 'Dapatkan loyalty points melimpah untuk pembayaran scan QRIS!' },
  { title: 'Flash Sale Genshin Crystals', code: 'GENSHINPROMO', desc: 'Stok terbatas untuk paket bundle Kristal Genshin Impact!'    }
];

// ==========================================
// APP STATE
// ==========================================
const state = {
  currentPage: 'home',
  selectedGame: GAMES[0],
  searchQuery: '',
  selectedCategory: 'Semua',

  // Order form
  userId: '',
  zoneId: '',
  selectedItem: null,
  selectedPayment: null,
  userEmail: '',
  userPhone: '',
  voucherCode: '',
  discountAmount: 0,

  // Orders list
  orders: [
    {
      id: '3B-987216',
      gameName: 'Mobile Legends',
      itemName: '86 Diamonds',
      userId: '12345678',
      zoneId: '1234',
      payment: 'QRIS',
      amount: 20000,
      status: 'COMPLETED',
      timestamp: '06 Juli 2026, 15:42 WIB'
    },
    {
      id: '3B-231940',
      gameName: 'Genshin Impact',
      itemName: 'Welkin Moon Blessing',
      userId: '88219412',
      zoneId: 'Asia',
      payment: 'BCA Virtual Account',
      amount: 74500,
      status: 'COMPLETED',
      timestamp: '06 Juli 2026, 14:11 WIB'
    }
  ],

  // Tracking
  trackIdInput: '',
  trackedOrder: null,

  // Modal
  activePaymentModal: null,
  isProcessingPayment: false,

  // User
  userLoyaltyPoints: 420,
  userReferralCode: '3B-SULTAN99',
  userReferralCount: 12,

  // Wheel
  wheelSpinning: false,
  wheelResult: '',

  // Chat
  chatOpen: false,
  chatMessages: [
    { sender: 'bot', text: 'Halo! Ada yang bisa kami bantu seputar top up 3BeradikStore?' }
  ],
  chatInput: ''
};

// ==========================================
// TOAST NOTIFICATION SYSTEM
// ==========================================
let nextAlertId = 1;

function triggerToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const id = nextAlertId++;

  const icons = { success: '✅', danger: '❌', info: '⚡' };
  const toast = document.createElement('div');
  toast.className = `toast toast-${type} animate-fade-in-down`;
  toast.id = `toast-${id}`;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || '⚡'}</span>
    <p class="toast-msg">${message}</p>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-8px)';
    toast.style.transition = 'all 0.3s';
    setTimeout(() => toast.remove(), 320);
  }, 4500);
}

// ==========================================
// NAVIGATION
// ==========================================
function setPage(page) {
  state.currentPage = page;

  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // Show target page
  const target = document.getElementById(`page-${page}`);
  if (target) target.classList.add('active');

  // Update desktop nav buttons
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.page === page);
  });

  // Update mobile nav buttons
  document.querySelectorAll('.mobile-nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.page === page);
  });

  // Render dynamic pages
  if (page === 'detail') renderDetailPage();
  if (page === 'track')  renderTrackPage();
  if (page === 'admin')  renderAdminPage();
  if (page === 'user')   renderUserPage();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==========================================
// UTILITY
// ==========================================
function formatRp(amount) {
  return 'Rp ' + Number(amount).toLocaleString('id-ID');
}

function generateInvoiceId() {
  return '3B-' + Math.floor(100000 + Math.random() * 900000);
}

// ==========================================
// HOME PAGE RENDER
// ==========================================
function renderHomePage() {
  renderPromos();
  renderGamesGrid();
  renderFAQ();
}

function renderPromos() {
  const container = document.getElementById('promos-container');
  if (!container) return;
  container.innerHTML = PROMOS.map(p => `
    <div class="promo-card">
      <div class="promo-badge">LIMITED</div>
      <h3 class="promo-title">${p.title}</h3>
      <p class="promo-desc">${p.desc}</p>
      <div class="promo-footer">
        <span class="promo-code">Kode: <strong>${p.code}</strong></span>
        <button class="btn-copy" onclick="copyPromoCode('${p.code}')">Salin Kode</button>
      </div>
    </div>
  `).join('');
}

function copyPromoCode(code) {
  state.voucherCode = code;
  // Also populate voucher input on detail page if present
  const voucherInput = document.getElementById('voucher-input');
  if (voucherInput) voucherInput.value = code;
  triggerToast(`Kode ${code} tersalin ke form top-up!`, 'success');
}

function renderGamesGrid() {
  const container = document.getElementById('games-grid');
  if (!container) return;

  const filtered = GAMES.filter(g => {
    const matchSearch = g.name.toLowerCase().includes(state.searchQuery.toLowerCase());
    const matchCat    = state.selectedCategory === 'Semua' || g.category === state.selectedCategory;
    return matchSearch && matchCat;
  });

  if (filtered.length === 0) {
    container.innerHTML = '<div class="games-empty">Tidak ada game yang sesuai dengan kriteria pencarian Anda.</div>';
    return;
  }

  container.innerHTML = filtered.map(game => `
    <div class="game-card" onclick="selectGame('${game.id}')">
      <div class="game-card-img-wrap">
        <img class="game-card-img" src="${game.image}" alt="${game.name}" loading="lazy">
        <div class="game-card-overlay"></div>
        <span class="game-card-cat">${game.logo} ${game.category}</span>
      </div>
      <div class="game-card-body">
        <h3 class="game-card-name">${game.name}</h3>
        <div class="game-card-footer">
          <span>Instan &amp; Resmi</span>
          <span class="game-card-price">Mulai Rp1.000</span>
        </div>
      </div>
    </div>
  `).join('');
}

function renderFAQ() {
  const container = document.getElementById('faq-list');
  if (!container) return;
  container.innerHTML = FAQS.map(faq => `
    <details class="faq-item">
      <summary>
        <h3 class="faq-q">${faq.q}</h3>
        <span class="faq-arrow">▼</span>
      </summary>
      <p class="faq-a">${faq.a}</p>
    </details>
  `).join('');
}

function selectGame(gameId) {
  const game = GAMES.find(g => g.id === gameId);
  if (!game) return;
  state.selectedGame = game;
  // Reset form state
  state.userId = '';
  state.zoneId = '';
  state.selectedItem = null;
  state.selectedPayment = null;
  state.voucherCode = '';
  state.discountAmount = 0;
  setPage('detail');
}

// Category filter
function setCategory(cat) {
  state.selectedCategory = cat;
  document.querySelectorAll('.cat-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.cat === cat);
  });
  renderGamesGrid();
}

// Search
function handleSearch(e) {
  state.searchQuery = e.target.value;
  renderGamesGrid();
}

// ==========================================
// DETAIL PAGE RENDER
// ==========================================
function renderDetailPage() {
  const game = state.selectedGame;

  // Banner
  document.getElementById('detail-banner-img').src = game.banner;
  document.getElementById('detail-banner-img').alt = game.name;
  document.getElementById('detail-game-icon').textContent = game.logo;
  document.getElementById('detail-game-name').textContent = `${game.name} Top Up`;

  // Player ID input
  const userIdInput = document.getElementById('userId-input');
  userIdInput.placeholder = game.placeholderId;
  userIdInput.value = state.userId;

  // Zone ID
  const zoneGroup = document.getElementById('zone-id-group');
  const zoneInput = document.getElementById('zoneId-input');
  if (game.needsZoneId) {
    zoneGroup.style.display = 'block';
    zoneInput.placeholder = game.placeholderZone || 'Zone ID / Server';
    zoneInput.value = state.zoneId;
  } else {
    zoneGroup.style.display = 'none';
  }

  // Render items
  renderItems();

  // Render payments
  renderPayments();

  // Restore voucher
  const voucherInput = document.getElementById('voucher-input');
  if (voucherInput) voucherInput.value = state.voucherCode;

  // Update summary
  updateOrderSummary();
}

function renderItems() {
  const container = document.getElementById('items-grid');
  if (!container) return;
  const game = state.selectedGame;

  container.innerHTML = game.items.map(item => {
    const isSelected = state.selectedItem && state.selectedItem.id === item.id;
    return `
      <div class="item-card ${isSelected ? 'selected' : ''}" onclick="selectItem('${item.id}')">
        ${item.hot ? '<span class="hot-badge">HOT</span>' : ''}
        <p class="item-name">${item.name}</p>
        <div>
          <p class="item-original">${formatRp(item.originalPrice)}</p>
          <p class="item-price">${formatRp(item.price)}</p>
        </div>
      </div>
    `;
  }).join('');
}

function selectItem(itemId) {
  const item = state.selectedGame.items.find(i => i.id === itemId);
  if (!item) return;
  state.selectedItem = item;
  state.discountAmount = 0;
  renderItems();
  renderPayments();
  updateOrderSummary();
}

function renderPayments() {
  const container = document.getElementById('payments-grid');
  if (!container) return;

  container.innerHTML = PAYMENTS.map(payment => {
    const isSelected = state.selectedPayment && state.selectedPayment.id === payment.id;
    const itemPrice  = state.selectedItem ? state.selectedItem.price : 0;
    const total      = Math.max(0, itemPrice + payment.fee - state.discountAmount);

    return `
      <div class="payment-card ${isSelected ? 'selected' : ''}" onclick="selectPayment('${payment.id}')">
        <div class="payment-card-left">
          <span class="payment-logo">${payment.logo}</span>
          <div>
            <p class="payment-name">${payment.name}</p>
            <p class="payment-fee">Fee: ${formatRp(payment.fee)}</p>
          </div>
        </div>
        <div class="payment-total">
          ${state.selectedItem
            ? `<p>${formatRp(total)}</p>`
            : `<p style="font-size:0.625rem;color:var(--slate-500);">Pilih Item</p>`
          }
          <span>${payment.time}</span>
        </div>
      </div>
    `;
  }).join('');
}

function selectPayment(paymentId) {
  const payment = PAYMENTS.find(p => p.id === paymentId);
  if (!payment) return;
  state.selectedPayment = payment;
  renderPayments();
  updateOrderSummary();
}

function updateOrderSummary() {
  const game    = state.selectedGame;
  const item    = state.selectedItem;
  const payment = state.selectedPayment;

  const itemPrice  = item    ? item.price          : 0;
  const fee        = payment ? payment.fee         : 0;
  const total      = Math.max(0, itemPrice + fee - state.discountAmount);

  setEl('summary-game',     game ? game.name         : '-');
  setEl('summary-item',     item ? item.name         : '-');
  setEl('summary-id',       (state.userId || '-') + (state.zoneId ? ` (${state.zoneId})` : ''));
  setEl('summary-payment',  payment ? `${payment.logo} ${payment.name}` : '-');
  setEl('summary-price',    formatRp(itemPrice));
  setEl('summary-fee',      formatRp(fee));
  setEl('summary-total',    formatRp(total));

  // Discount row
  const discRow = document.getElementById('summary-discount-row');
  if (discRow) {
    if (state.discountAmount > 0) {
      discRow.style.display = 'flex';
      setEl('summary-discount', `- ${formatRp(state.discountAmount)}`);
    } else {
      discRow.style.display = 'none';
    }
  }
}

function setEl(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

// Voucher Apply
function handleApplyVoucher() {
  if (!state.selectedItem) {
    triggerToast('Silakan pilih nominal top up terlebih dahulu!', 'danger');
    return;
  }

  const code = (document.getElementById('voucher-input').value || '').trim().toUpperCase();
  state.voucherCode = code;

  if (code === 'WEEKENDSERU') {
    state.discountAmount = Math.round(state.selectedItem.price * 0.15);
    triggerToast('Voucher WEEKENDSERU berhasil! Diskon 15%', 'success');
  } else if (code === 'PAYQRIS' && state.selectedPayment && state.selectedPayment.id === 'qris') {
    state.discountAmount = Math.round(state.selectedItem.price * 0.10);
    triggerToast('Voucher PAYQRIS berhasil! Diskon 10%', 'success');
  } else if (code === 'GENSHINPROMO' && state.selectedGame.id === 'genshin') {
    state.discountAmount = 5000;
    triggerToast('Voucher GENSHINPROMO berhasil! Potongan Rp 5.000', 'success');
  } else {
    triggerToast('Kode voucher tidak valid atau tidak memenuhi syarat.', 'danger');
    state.discountAmount = 0;
  }

  renderPayments();
  updateOrderSummary();
}

// Checkout
function handleCheckout(e) {
  e.preventDefault();

  state.userId = document.getElementById('userId-input').value.trim();
  state.zoneId = state.selectedGame.needsZoneId
    ? document.getElementById('zoneId-input').value.trim()
    : '';

  if (!state.userId) {
    triggerToast('Masukkan User ID / Player ID Anda!', 'danger');
    return;
  }
  if (state.selectedGame.needsZoneId && !state.zoneId) {
    triggerToast('Silakan masukkan Zone ID / Server!', 'danger');
    return;
  }
  if (!state.selectedItem) {
    triggerToast('Silakan pilih item / nominal diamond!', 'danger');
    return;
  }
  if (!state.selectedPayment) {
    triggerToast('Silakan pilih metode pembayaran!', 'danger');
    return;
  }

  const invoiceId  = generateInvoiceId();
  const total      = state.selectedItem.price + state.selectedPayment.fee - state.discountAmount;

  state.activePaymentModal = {
    invoiceId,
    gameName:    state.selectedGame.name,
    itemName:    state.selectedItem.name,
    userId:      state.userId,
    zoneId:      state.zoneId,
    paymentName: state.selectedPayment.name,
    paymentLogo: state.selectedPayment.logo,
    paymentFee:  state.selectedPayment.fee,
    subtotal:    state.selectedItem.price,
    discount:    state.discountAmount,
    total,
    status: 'WAITING_PAYMENT'
  };

  openPaymentModal();
}

// ==========================================
// PAYMENT MODAL
// ==========================================
function openPaymentModal() {
  const modal = document.getElementById('payment-modal');
  const m     = state.activePaymentModal;
  if (!m || !modal) return;

  document.getElementById('modal-invoice-id').textContent  = m.invoiceId;
  document.getElementById('modal-total').textContent       = formatRp(m.total);
  document.getElementById('modal-game-item').textContent   = `${m.gameName} - ${m.itemName}`;
  document.getElementById('modal-uid').textContent         = m.userId + (m.zoneId ? ` (${m.zoneId})` : '');
  document.getElementById('modal-payment').textContent     = `${m.paymentLogo} ${m.paymentName}`;

  modal.classList.add('open');
}

function closePaymentModal() {
  const modal = document.getElementById('payment-modal');
  if (modal) modal.classList.remove('open');
  state.activePaymentModal = null;
  triggerToast('Pembayaran dibatalkan.', 'danger');
}

function executePaymentSimulation() {
  if (!state.activePaymentModal || state.isProcessingPayment) return;

  state.isProcessingPayment = true;
  const simBtn = document.getElementById('btn-simulate');
  if (simBtn) {
    simBtn.disabled = true;
    simBtn.textContent = '⏳ SEDANG VERIFIKASI...';
  }

  triggerToast('Memproses pembayaran Anda...', 'info');

  setTimeout(() => {
    triggerToast('Pembayaran Diterima! Menghubungkan ke API Provider Digiflazz...', 'info');

    setTimeout(() => {
      const m     = state.activePaymentModal;
      const now   = new Date().toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }) + ' WIB';

      const finalOrder = {
        id:        m.invoiceId,
        gameName:  m.gameName,
        itemName:  m.itemName,
        userId:    m.userId,
        zoneId:    m.zoneId,
        payment:   m.paymentName,
        amount:    m.total,
        status:    'COMPLETED',
        timestamp: now
      };

      state.orders.unshift(finalOrder);
      state.trackedOrder  = finalOrder;
      state.trackIdInput  = finalOrder.id;
      state.userLoyaltyPoints += Math.floor(m.total / 1000);

      // Close modal
      document.getElementById('payment-modal').classList.remove('open');
      state.activePaymentModal  = null;
      state.isProcessingPayment = false;

      triggerToast('Top up sukses terkirim ke Game Client! Terima kasih!', 'success');

      // Reset form
      state.userId         = '';
      state.zoneId         = '';
      state.selectedItem   = null;
      state.selectedPayment = null;
      state.voucherCode    = '';
      state.discountAmount = 0;

      // Navigate to track page
      setPage('track');
    }, 3500);
  }, 2000);
}

// ==========================================
// TRACK PAGE
// ==========================================
function renderTrackPage() {
  const input = document.getElementById('track-id-input');
  if (input) input.value = state.trackIdInput;

  const resultEl = document.getElementById('track-result');
  const notFoundEl = document.getElementById('track-not-found');

  if (!resultEl) return;

  if (state.trackedOrder) {
    resultEl.style.display   = 'block';
    if (notFoundEl) notFoundEl.style.display = 'none';
    renderTrackResult(state.trackedOrder);
  } else {
    resultEl.style.display = 'none';
    if (notFoundEl) notFoundEl.style.display = state.trackIdInput ? 'block' : 'none';
  }
}

function handleTrackSearch(e) {
  e.preventDefault();
  const inputEl = document.getElementById('track-id-input');
  state.trackIdInput = (inputEl ? inputEl.value : '').trim().toUpperCase();

  const found = state.orders.find(o => o.id.toUpperCase() === state.trackIdInput);
  if (found) {
    state.trackedOrder = found;
    triggerToast('Data pesanan berhasil ditemukan!', 'success');
  } else {
    state.trackedOrder = null;
    triggerToast('No Invoice tidak ditemukan atau salah ketik.', 'danger');
  }
  renderTrackPage();
}

function loadDemoInvoice() {
  state.trackIdInput = '3B-987216';
  const inputEl = document.getElementById('track-id-input');
  if (inputEl) inputEl.value = '3B-987216';
  triggerToast('Mengisi No Invoice Demo!', 'success');
}

function renderTrackResult(order) {
  setEl('track-invoice-id-text', order.id);
  setEl('track-status-badge', order.status === 'COMPLETED' ? '✓ SELESAI' : '⏳ DIPROSES');
  setEl('track-game-name',    order.gameName);
  setEl('track-item-name',    order.itemName);
  setEl('track-uid',          order.userId + (order.zoneId ? ` (${order.zoneId})` : ''));
  setEl('track-payment',      order.payment);
  setEl('track-amount',       formatRp(order.amount));
  setEl('track-timestamp',    order.timestamp);

  // API logs
  setEl('api-log-1', `[${order.timestamp}] - Request Sent to Provider API Server`);
  setEl('api-log-2', `[${order.timestamp}] - Provider Response: SUCCESS 200 OK`);
  setEl('api-log-3', `[${order.timestamp}] - Diamonds are processed and credited in-game. Client response: Success.`);
}

// ==========================================
// LEADERBOARD PAGE
// ==========================================
function renderLeaderboardPage() {
  const container = document.getElementById('leaderboard-list');
  if (!container) return;
  container.innerHTML = LEADERBOARD.map(item => `
    <div class="lb-item">
      <div class="lb-item-left">
        <span class="lb-avatar">${item.avatar}</span>
        <div>
          <p class="lb-name">${item.name}</p>
          <p class="lb-game">${item.game}</p>
        </div>
      </div>
      <div class="lb-item-right">
        <span class="lb-total-label">Total Pembelian</span>
        <span class="lb-total">${formatRp(item.total)}</span>
      </div>
    </div>
  `).join('');
}

// ==========================================
// USER DASHBOARD PAGE
// ==========================================
function renderUserPage() {
  setEl('user-loyalty-pts', state.userLoyaltyPoints + ' Pts');
  setEl('user-referral-count', state.userReferralCount + ' Orang');

  // Update spin button text based on state
  const spinBtn = document.getElementById('spin-btn');
  if (spinBtn) {
    spinBtn.disabled    = state.wheelSpinning || state.userLoyaltyPoints < 50;
    spinBtn.textContent = state.wheelSpinning ? 'MEMUTAR...' : 'PUTAR RODA (50 Pts)';
  }

  const refInput = document.getElementById('referral-input');
  if (refInput) refInput.value = state.userReferralCode;

  if (state.wheelResult) {
    const resultEl = document.getElementById('wheel-result');
    if (resultEl) {
      resultEl.style.display = 'block';
      setEl('wheel-result-text', '🎉 Hasil: ' + state.wheelResult);
    }
  }
}

function spinLoyaltyWheel() {
  if (state.userLoyaltyPoints < 50) {
    triggerToast('Poin loyalty tidak cukup! (Minimal 50 poin per spin)', 'danger');
    return;
  }
  if (state.wheelSpinning) return;

  state.wheelSpinning = true;
  state.userLoyaltyPoints -= 50;
  state.wheelResult = '';

  const wheel  = document.getElementById('spin-wheel');
  const btn    = document.getElementById('spin-btn');
  const result = document.getElementById('wheel-result');

  if (wheel) wheel.classList.add('spinning');
  if (btn)   { btn.disabled = true; btn.textContent = 'MEMUTAR...'; }
  if (result) result.style.display = 'none';

  setEl('user-loyalty-pts', state.userLoyaltyPoints + ' Pts');

  const prizes = [
    'Voucher Cashback 20%',
    'Gratis 5 Diamonds MLBB',
    'Bonus 50 Loyalty Points',
    'Zonkkk! Coba Lagi',
    'Gratis 30 UC PUBG Mobile',
    'Potongan Harga Rp 10.000'
  ];

  setTimeout(() => {
    const winnerIdx = Math.floor(Math.random() * prizes.length);
    state.wheelResult   = prizes[winnerIdx];
    state.wheelSpinning = false;

    if (wheel) wheel.classList.remove('spinning');
    if (btn)   { btn.disabled = false; btn.textContent = 'PUTAR RODA (50 Pts)'; }
    if (result) {
      result.style.display = 'block';
      setEl('wheel-result-text', '🎉 Hasil: ' + state.wheelResult);
    }

    // Bonus 50 pts prize
    if (winnerIdx === 2) {
      state.userLoyaltyPoints += 50;
    }

    setEl('user-loyalty-pts', state.userLoyaltyPoints + ' Pts');
    triggerToast(`Selamat! Anda memenangkan: ${state.wheelResult}`, 'success');
  }, 3000);
}

function copyReferralCode() {
  const input = document.getElementById('referral-input');
  if (input) {
    input.select();
    input.setSelectionRange(0, 99999);
    try {
      navigator.clipboard.writeText(input.value);
    } catch (e) {
      document.execCommand('copy');
    }
  }
  triggerToast('Kode referral disalin ke clipboard!', 'success');
}

// ==========================================
// ADMIN DASHBOARD PAGE
// ==========================================
function renderAdminPage() {
  const container = document.getElementById('admin-tx-list');
  if (!container) return;
  container.innerHTML = state.orders.map(order => `
    <div class="tx-item">
      <div class="tx-item-left">
        <span class="tx-icon">⚡</span>
        <div>
          <p class="tx-game">${order.gameName} - <span>${order.itemName}</span></p>
          <p class="tx-meta">ID: ${order.userId} | Invoice: ${order.id}</p>
        </div>
      </div>
      <div class="tx-item-right">
        <p class="tx-amount">${formatRp(order.amount)}</p>
        <span class="tx-status">✓ Berhasil</span>
      </div>
    </div>
  `).join('');
}

// ==========================================
// CHAT WIDGET
// ==========================================
function toggleChat() {
  state.chatOpen = !state.chatOpen;
  const win  = document.getElementById('chat-window');
  const dot  = document.getElementById('chat-notif-dot');
  if (win) win.classList.toggle('open', state.chatOpen);
  if (dot) dot.style.display = state.chatOpen ? 'none' : 'block';
}

function closeChat() {
  state.chatOpen = false;
  const win = document.getElementById('chat-window');
  if (win) win.classList.remove('open');
  const dot = document.getElementById('chat-notif-dot');
  if (dot) dot.style.display = 'block';
}

function handleSendChat(e) {
  e.preventDefault();
  const inputEl = document.getElementById('chat-input');
  const text    = (inputEl ? inputEl.value : '').trim();
  if (!text) return;

  appendChatMessage('user', text);
  if (inputEl) inputEl.value = '';
  state.chatInput = '';

  setTimeout(() => {
    const q   = text.toLowerCase();
    let reply = 'Maaf, admin sedang sibuk memproses antrean top up otomatis. Silakan tuliskan nomor Invoice Anda jika ada kendala pembayaran.';

    if (q.includes('lama') || q.includes('proses') || q.includes('lambat')) {
      reply = 'Top up kami diproses secara instan (10-30 detik) secara otomatis. Jika dalam 5 menit belum masuk, hubungi CS WA dengan menyertakan No Invoice.';
    } else if (q.includes('bayar') || q.includes('payment') || q.includes('metode')) {
      reply = 'Kami melayani pembayaran QRIS seluruh e-wallet, Transfer Bank Virtual Account, dan retail Alfamart/Indomaret.';
    } else if (q.includes('diskon') || q.includes('promo') || q.includes('voucher')) {
      reply = "Gunakan kode voucher 'WEEKENDSERU' untuk diskon 15% pada game Mobile Legends & Free Fire!";
    } else if (q.includes('mlbb') || q.includes('diamond')) {
      reply = 'Top up Diamond MLBB termurah di 3BeradikStore mulai dari Rp 1.500 saja. Cukup masukkan User ID dan Zone ID Anda.';
    }

    appendChatMessage('bot', reply);
  }, 1000);
}

function appendChatMessage(sender, text) {
  const feed = document.getElementById('chat-messages');
  if (!feed) return;
  state.chatMessages.push({ sender, text });

  const div       = document.createElement('div');
  div.className   = `chat-msg ${sender}`;
  div.textContent = text;
  feed.appendChild(div);
  feed.scrollTop  = feed.scrollHeight;
}

// ==========================================
// FLOATING NOTIFICATIONS (SIMULATED)
// ==========================================
const floatingNotifs = [
  'User Sy*** baru saja membeli 86 Diamonds Mobile Legends!',
  'Transaksi 3B-492109 berhasil via DANA dalam 12 detik!',
  'Sultan** baru saja menukarkan Voucher WEEKENDSERU!',
  'User Di*** top up 800 Robux berhasil terkirim!'
];

setInterval(() => {
  const msg = floatingNotifs[Math.floor(Math.random() * floatingNotifs.length)];
  triggerToast(msg, 'info');
}, 15000);

// ==========================================
// EVENT LISTENERS SETUP
// ==========================================
document.addEventListener('DOMContentLoaded', () => {

  // --- NAVBAR ---
  document.querySelectorAll('.nav-btn, .mobile-nav-btn').forEach(btn => {
    btn.addEventListener('click', () => setPage(btn.dataset.page));
  });

  document.getElementById('logo-btn').addEventListener('click', () => setPage('home'));

  document.getElementById('btn-login').addEventListener('click', () => {
    setPage('user');
    triggerToast('Berhasil login otomatis sebagai user demo!', 'success');
  });

  document.getElementById('btn-track-nav').addEventListener('click', () => setPage('track'));

  // --- HERO ---
  document.getElementById('btn-topup-now').addEventListener('click', () => {
    document.getElementById('games-section').scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('btn-promo-hero').addEventListener('click', () => {
    triggerToast('Kunjungi halaman Promo untuk mendapatkan diskon!', 'info');
  });

  // --- SEARCH ---
  document.getElementById('search-input').addEventListener('input', handleSearch);

  // --- CATEGORY TABS ---
  document.querySelectorAll('.cat-tab').forEach(btn => {
    btn.addEventListener('click', () => setCategory(btn.dataset.cat));
  });

  // --- DETAIL PAGE (delegated, form) ---
  const checkoutForm = document.getElementById('checkout-form');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', handleCheckout);
  }

  document.getElementById('btn-apply-voucher').addEventListener('click', handleApplyVoucher);

  document.getElementById('userId-input').addEventListener('input', e => {
    state.userId = e.target.value;
    updateOrderSummary();
  });

  document.getElementById('zoneId-input').addEventListener('input', e => {
    state.zoneId = e.target.value;
    updateOrderSummary();
  });

  // --- PAYMENT MODAL ---
  document.getElementById('btn-modal-cancel').addEventListener('click', closePaymentModal);
  document.getElementById('btn-simulate').addEventListener('click', executePaymentSimulation);

  // Close modal on overlay click
  document.getElementById('payment-modal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('payment-modal')) {
      closePaymentModal();
    }
  });

  // --- TRACK PAGE ---
  document.getElementById('track-form').addEventListener('submit', handleTrackSearch);
  document.getElementById('demo-invoice-btn').addEventListener('click', loadDemoInvoice);

  // --- SPIN WHEEL ---
  document.getElementById('spin-btn').addEventListener('click', spinLoyaltyWheel);

  // --- REFERRAL ---
  document.getElementById('btn-copy-referral').addEventListener('click', copyReferralCode);

  // --- USER SIDEBAR BUTTONS ---
  document.getElementById('btn-user-track').addEventListener('click', () => setPage('track'));
  document.getElementById('btn-user-logout').addEventListener('click', () => {
    setPage('home');
    triggerToast('Berhasil logout!', 'info');
  });

  // --- CHAT ---
  document.getElementById('btn-chat-toggle').addEventListener('click', toggleChat);
  document.getElementById('btn-chat-close').addEventListener('click', closeChat);
  document.getElementById('chat-form').addEventListener('submit', handleSendChat);

  document.getElementById('btn-wa').addEventListener('click', () => {
    triggerToast('Mengalihkan ke WhatsApp Customer Service Resmi 3BeradikStore', 'info');
  });

  // --- FOOTER BUTTONS ---
  document.getElementById('footer-btn-home').addEventListener('click', () => setPage('home'));
  document.getElementById('footer-btn-leaderboard').addEventListener('click', () => setPage('leaderboard'));
  document.getElementById('footer-btn-track').addEventListener('click', () => setPage('track'));
  document.getElementById('footer-btn-promo').addEventListener('click', () => {
    triggerToast('Halaman promo terintegrasi di form top up game!', 'info');
  });

  document.getElementById('footer-btn-tos').addEventListener('click', (e) => {
    e.preventDefault();
    triggerToast('Ketentuan Layanan dimuat!', 'info');
  });
  document.getElementById('footer-btn-privacy').addEventListener('click', (e) => {
    e.preventDefault();
    triggerToast('Kebijakan Privasi dimuat!', 'info');
  });
  document.getElementById('footer-btn-refund').addEventListener('click', (e) => {
    e.preventDefault();
    triggerToast('Kebijakan Pengembalian Dana dimuat!', 'info');
  });

  // --- INITIAL RENDER ---
  renderHomePage();
  renderLeaderboardPage();
  setPage('home');
  setEl('footer-year', new Date().getFullYear());
});
