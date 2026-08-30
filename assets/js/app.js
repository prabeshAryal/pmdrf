/**
 * Prime Minister Disaster Relief Fund (PMDRF) - Client Logic
 * Unified QR directory with static copyable info, network filtering, and copy helpers.
 * Sorted alphabetically with accurate network compatibility (NepalPay, LankaPay, Fonepay, UPI, Alipay+, UnionPay).
 */

// 1. Unified QR Code Standees Dataset (Alphabetical by Bank Name)
const QR_ITEMS = [
  {
    id: "adbl-fonepay",
    bank: "Agriculture Development Bank (ADBL)",
    nepaliName: "कृषि विकास बैंक (फोनपे)",
    network: "Fonepay",
    badgeClass: "fonepay",
    image: "assets/qr/fonepay_adbl.jpg",
    accountNumber: "0100201002907014",
    altAccount: "",
    swift: "ADBLNPKA",
    branch: "Head Office, Kathmandu",
    merchant: "Prime Minister Disaster Relief Fund",
    terminal: "Official Fonepay Terminal",
    acquirer: "Agriculture Development Bank Ltd.",
    support: "ADBL Support Desk",
    compatibleWith: "UPI-India, Alipay+, UnionPay, Mobile Banking, Wallets",
    tags: ["fonepay", "adbl", "krishi", "upi", "alipay", "unionpay"]
  },
  {
    id: "everest-fonepay",
    bank: "Everest Bank Limited",
    nepaliName: "एभरेष्ट बैंक लिमिटेड (फोनपे)",
    network: "Fonepay",
    badgeClass: "fonepay",
    image: "assets/qr/fonepay_everest.jpg",
    accountNumber: "00100105200270",
    altAccount: "00101102200012",
    swift: "EVBLNPKA",
    branch: "Kathmandu Branch",
    merchant: "Prime Minister Disaster Relief Fund",
    terminal: "Official Fonepay Terminal",
    acquirer: "Everest Bank Ltd.",
    support: "EBL Support Desk | PNB India Network",
    compatibleWith: "UPI-India (PNB Partner), Alipay+, UnionPay, Mobile Banking",
    tags: ["fonepay", "everest", "punjab national bank", "upi", "alipay", "unionpay"]
  },
  {
    id: "global-fonepay",
    bank: "Global IME Bank",
    nepaliName: "ग्लोबल आइएमई बैंक (फोनपे)",
    network: "Fonepay",
    badgeClass: "fonepay",
    image: "assets/qr/fonepay_global_ime.jpg",
    accountNumber: "00401010000057",
    altAccount: "00411010000005",
    swift: "GLBBNPKA",
    branch: "Gyaneshwor Branch, Kathmandu",
    merchant: "Prime Minister Disaster Relief Fund",
    terminal: "Official Fonepay Terminal",
    acquirer: "Global IME Bank Ltd.",
    support: "Global IME 24/7 Helpline",
    compatibleWith: "UPI-India, Alipay+, UnionPay, Mobile Banking, Wallets",
    tags: ["fonepay", "global ime", "upi", "alipay", "unionpay"]
  },
  {
    id: "hbl-fonepay",
    bank: "Himalayan Bank (Fonepay)",
    nepaliName: "हिमालयन बैंक लिमिटेड (फोनपे)",
    network: "Fonepay",
    badgeClass: "fonepay",
    image: "assets/qr/fonepay_himalayan.jpg",
    accountNumber: "12005631210039",
    altAccount: "01905631210046 (USD Wire)",
    swift: "HIMANPKA",
    branch: "Kamaladi Branch, Kathmandu",
    merchant: "Prime Minister Disaster Relief Fund",
    terminal: "Official Fonepay Terminal",
    acquirer: "Himalayan Bank Ltd.",
    support: "HBL 24/7 Helpline: +977-1-4227749",
    compatibleWith: "UPI-India, All Nepali Mobile Banking Apps & Wallets",
    tags: ["fonepay", "hbl", "himalayan", "upi"]
  },
  {
    id: "hbl-nepalpay",
    bank: "Himalayan Bank (NepalPay)",
    nepaliName: "हिमालयन बैंक (नेपाल-पे क्युआर)",
    network: "NepalPay",
    badgeClass: "nepalpay",
    image: "assets/qr/nqr_hbl.png",
    accountNumber: "12005631210039",
    altAccount: "",
    swift: "HIMANPKA",
    branch: "Kamaladi Branch, Kathmandu",
    merchant: "GoN - Prime Minister Disaster Relief Fund",
    terminal: "NepalPay QR (Integrating NepalQR)",
    acquirer: "Himalayan Bank Ltd.",
    support: "NCHL Support: support@nchl.com.np",
    compatibleWith: "NEPALPAY, LankaPay (Sri Lanka), Alipay+, connectIPS, Mobile Banking, Wallets",
    tags: ["nepalpay", "hbl", "himalayan", "nchl", "lankapay", "alipay"]
  },
  {
    id: "laxmi-fonepay",
    bank: "Laxmi Sunrise Bank (Fonepay)",
    nepaliName: "लक्ष्मी सनराइज बैंक (फोनपे)",
    network: "Fonepay",
    badgeClass: "fonepay",
    image: "assets/qr/fonepay_laxmi_sunrise.jpg",
    accountNumber: "1628885410110925",
    altAccount: "",
    swift: "LXBLNPKA",
    branch: "Kathmandu Branch",
    merchant: "Prime Minister Disaster Relief Fund",
    terminal: "Official Fonepay Terminal",
    acquirer: "Laxmi Sunrise Bank Ltd.",
    support: "Laxmi Sunrise Support",
    compatibleWith: "UPI-India, Alipay+, UnionPay, Mobile Banking, Wallets",
    tags: ["fonepay", "laxmi sunrise", "upi", "alipay", "unionpay"]
  },
  {
    id: "laxmi-nepalpay",
    bank: "Laxmi Sunrise Bank (NepalPay)",
    nepaliName: "लक्ष्मी सनराइज बैंक (नेपाल-पे)",
    network: "NepalPay",
    badgeClass: "nepalpay",
    image: "assets/qr/nqr_laxmisunrise.png",
    accountNumber: "1628885410110925",
    altAccount: "",
    swift: "LXBLNPKA",
    branch: "Hattisar Branch, Kathmandu",
    merchant: "PRIME MINISTERS DISASTER RELIEF FUND",
    terminal: "2201CHNXGSZ Terminal1",
    acquirer: "Laxmi Sunrise Bank Ltd.",
    support: "merchantsupport@laxmisunrise.com | 01-4535959, 9851325865",
    compatibleWith: "NEPALPAY, LankaPay (Sri Lanka), Alipay+, connectIPS, Mobile Banking, Wallets",
    tags: ["nepalpay", "laxmi sunrise", "nchl", "lankapay", "alipay"]
  },
  {
    id: "nabil-fonepay",
    bank: "Nabil Bank Limited",
    nepaliName: "नबिल बैंक लिमिटेड (फोनपे)",
    network: "Fonepay",
    badgeClass: "fonepay",
    image: "assets/qr/fonepay_nabil.jpg",
    accountNumber: "1710017505285",
    altAccount: "",
    swift: "NARBNPKA",
    branch: "Teendhara Branch, Kathmandu",
    merchant: "Prime Minister Disaster Relief Fund",
    terminal: "2222040021637156",
    acquirer: "Nabil Bank Limited",
    support: "Nabil 24/7 Digital Support | Fonepay Helpline",
    compatibleWith: "UPI-India, Alipay+, UnionPay, eSewa, Khalti, Mobile Banking",
    tags: ["fonepay", "nabil", "upi", "alipay", "unionpay"]
  },
  {
    id: "nbl-fonepay",
    bank: "Nepal Bank Limited",
    nepaliName: "नेपाल बैंक लिमिटेड (फोनपे)",
    network: "Fonepay",
    badgeClass: "fonepay",
    image: "assets/qr/fonepay_nepal_bank.jpg",
    accountNumber: "00211600510039000003",
    altAccount: "00200100510039000001",
    swift: "NEBLNPKA",
    branch: "Kathmandu Main Branch",
    merchant: "Prime Minister Disaster Relief Fund",
    terminal: "Official Fonepay Terminal",
    acquirer: "Nepal Bank Limited",
    support: "NBL Support Desk",
    compatibleWith: "UPI-India, Alipay+, UnionPay, Mobile Banking",
    tags: ["fonepay", "nepal bank", "upi", "alipay", "unionpay"]
  },
  {
    id: "rbb-fonepay",
    bank: "Rastriya Banijya Bank",
    nepaliName: "राष्ट्रिय वाणिज्य बैंक (केन्द्रीय कोष)",
    network: "Fonepay",
    badgeClass: "fonepay",
    image: "assets/qr/fonepay_rastriya_banijya.jpg",
    accountNumber: "1130100003762001",
    altAccount: "1130100000006006 / 1430100000025006",
    swift: "RBBKNPKA",
    branch: "Singhadurbar Branch, Kathmandu",
    merchant: "Prime Minister Disaster Relief Fund",
    terminal: "Official Fonepay Terminal",
    acquirer: "Rastriya Banijya Bank Ltd.",
    support: "RBB Singhadurbar Branch Helpline",
    compatibleWith: "Government Primary Central Fund, UPI-India, Alipay+, UnionPay",
    tags: ["fonepay", "rbb", "rastriya banijya", "upi", "alipay", "unionpay"]
  },
  {
    id: "scb-nepalpay",
    bank: "Standard Chartered Bank Nepal",
    nepaliName: "स्ट्यान्डर्ड चार्टर्ड बैंक नेपाल (नेपाल-पे)",
    network: "NepalPay",
    badgeClass: "nepalpay",
    image: "assets/qr/scb_nepalpay.png",
    accountNumber: "01013243801",
    altAccount: "02013243801",
    swift: "SCBLNPKA",
    branch: "Lazimpat Branch, Kathmandu",
    merchant: "PRIME MINISTER DISASTER RELIEF FUND",
    terminal: "NepalPay QR (Integrating NepalQR)",
    acquirer: "Standard Chartered Bank Nepal Ltd.",
    support: "Straight2bank.Np@sc.com | +977-1-5970560",
    compatibleWith: "NEPALPAY, LankaPay, Alipay+, connectIPS, Mobile Banking, Wallets",
    tags: ["nepalpay", "scb", "standard chartered", "lankapay", "alipay", "nchl"]
  }
];

// 2. Official Bank Accounts for SWIFT & Wire (Verbatim from PMO & NRB Circular)
const OFFICIAL_BANKS = [
  {
    name: "Rastriya Banijya Bank",
    altName: "राष्ट्रिय वाणिज्य बैंक लिमिटेड",
    accountNumber: "1130100003762001",
    altAccount: "1130100000006006",
    reliefAccount: "1430100000025006",
    currency: "NPR",
    swift: "RBBKNPKA",
    altSwift: "RBBKNPKAXXX",
    branch: "Singhadurbar Branch, Kathmandu",
    accountName: "PRIME MINISTER DISASTER RELIEF FUND"
  },
  {
    name: "Standard Chartered Bank Nepal",
    altName: "स्ट्यान्डर्ड चार्टर्ड बैंक नेपाल लिमिटेड",
    accountNumber: "01013243801",
    altAccount: "02013243801",
    reliefAccount: "",
    currency: "NPR",
    swift: "SCBLNPKA",
    altSwift: "SCBLNPKAXXX",
    branch: "Lazimpat Branch, Kathmandu",
    accountName: "PRIME MINISTER DISASTER RELIEF FUND",
    support: "Straight2bank.Np@sc.com | +977-1-5970560"
  },
  {
    name: "Himalayan Bank Limited (USD)",
    altName: "हिमालयन बैंक लिमिटेड (USD)",
    accountNumber: "01905631210046",
    altAccount: "",
    reliefAccount: "",
    currency: "USD",
    swift: "HIMANPKA",
    altSwift: "HIMANPKAXXX",
    branch: "Kamaladi Branch, Kathmandu",
    accountName: "PRIME MINISTER DISASTER RELIEF FUND"
  },
  {
    name: "Himalayan Bank Limited (NPR)",
    altName: "हिमालयन बैंक लिमिटेड (NPR)",
    accountNumber: "12005631210039",
    altAccount: "",
    reliefAccount: "",
    currency: "NPR",
    swift: "HIMANPKA",
    altSwift: "HIMANPKAXXX",
    branch: "Kamaladi Branch, Kathmandu",
    accountName: "PRIME MINISTER DISASTER RELIEF FUND"
  },
  {
    name: "Nabil Bank Limited",
    altName: "नबिल बैंक लिमिटेड",
    accountNumber: "1710017505285",
    altAccount: "",
    reliefAccount: "",
    currency: "NPR",
    swift: "NARBNPKA",
    altSwift: "NARBNPKAXXX",
    branch: "Teendhara Branch, Kathmandu",
    accountName: "PRIME MINISTER DISASTER RELIEF FUND"
  },
  {
    name: "Nepal Bank Limited",
    altName: "नेपाल बैंक लिमिटेड",
    accountNumber: "00211600510039000003",
    altAccount: "00200100510039000001",
    reliefAccount: "",
    currency: "NPR",
    swift: "NEBLNPKA",
    altSwift: "NEBLNPKAXXX",
    branch: "Kathmandu Main Branch",
    accountName: "PRIME MINISTER DISASTER RELIEF FUND"
  },
  {
    name: "Global IME Bank Limited",
    altName: "ग्लोबल आइएमई बैंक लिमिटेड",
    accountNumber: "00401010000057",
    altAccount: "00411010000005",
    reliefAccount: "",
    currency: "NPR",
    swift: "GLBBNPKA",
    altSwift: "GIMENPKA",
    branch: "Gyaneshwor Branch, Kathmandu",
    accountName: "PRIME MINISTER DISASTER RELIEF FUND"
  },
  {
    name: "Everest Bank Limited",
    altName: "एभरेष्ट बैंक लिमिटेड",
    accountNumber: "00100105200270",
    altAccount: "00101102200012",
    reliefAccount: "",
    currency: "NPR",
    swift: "EVBLNPKA",
    altSwift: "EVBLNPKAXXX",
    branch: "Kathmandu Branch",
    accountName: "PRIME MINISTER DISASTER RELIEF FUND"
  },
  {
    name: "Agriculture Development Bank (ADBL)",
    altName: "कृषि विकास बैंक लिमिटेड",
    accountNumber: "0100201002907014",
    altAccount: "",
    reliefAccount: "",
    currency: "NPR",
    swift: "ADBLNPKA",
    altSwift: "ADBLNPKAXXX",
    branch: "Head Office, Kathmandu",
    accountName: "PRIME MINISTER DISASTER RELIEF FUND"
  },
  {
    name: "Laxmi Sunrise Bank Limited",
    altName: "लक्ष्मी सनराइज बैंक लिमिटेड",
    accountNumber: "1628885410110925",
    altAccount: "",
    reliefAccount: "",
    currency: "NPR",
    swift: "LXBLNPKA",
    altSwift: "LXBLNPKAXXX",
    branch: "Kathmandu Branch",
    accountName: "PRIME MINISTER DISASTER RELIEF FUND"
  }
];

document.addEventListener('DOMContentLoaded', () => {
  initMethodNavigation();
  initUnifiedQrDirectory();
  initBankDirectory();
  initLightboxModal();
  initShareLink();
});

function initShareLink() {
  const button = document.getElementById('shareLinkBtn');
  if (!button) return;

  button.addEventListener('click', async () => {
    const rawUrl = window.location.href;
    const url = rawUrl.split('?')[0];
    const original = button.innerHTML;
    try {
      await navigator.clipboard.writeText(url);
      button.innerHTML = '<i class="fas fa-check"></i> Link copied';
      button.classList.add('copied');
    } catch {
      window.prompt('Copy this link:', url);
    }
    window.setTimeout(() => {
      button.innerHTML = original;
      button.classList.remove('copied');
    }, 1800);
  });
}

/* -------------------------------------------------------------
   METHOD NAVIGATION TABS
   ------------------------------------------------------------- */
function initMethodNavigation() {
  const tabs = document.querySelectorAll('.method-tab-btn');
  const panels = document.querySelectorAll('.panel-section');
  const mobileBackButton = document.getElementById('mobileBackBtn');
  const mobileQuery = window.matchMedia('(max-width: 600px)');
  const routes = {
    'panel-online': '/pay-online',
    'panel-qr': '/qr-payments',
    'panel-bank': '/bank-transfer',
    'panel-remit': '/remittance-apps'
  };
  const routeAliases = {
    '/remittance': 'panel-remit',
    '/remit': 'panel-remit',
    '/cards': 'panel-online',
    '/card': 'panel-online',
    '/qr': 'panel-qr',
    '/bank': 'panel-bank'
  };

  function normalizePath(pathname) {
    return (pathname || '').replace(/\/$/, '') || '/';
  }

  function resolvePathToPanel(pathname) {
    const clean = normalizePath(pathname);
    const directMatch = Object.entries(routes).find(([, route]) => route === clean);
    if (directMatch) return directMatch[0];
    if (routeAliases[clean]) return routeAliases[clean];
    return null;
  }

  function setMobileMethodState(selected) {
    const update = () => document.body.classList.toggle('mobile-method-selected', selected);
    if (typeof document.startViewTransition === 'function') {
      document.startViewTransition(update);
    } else {
      update();
    }
  }

  function activatePanel(panelId, { updateUrl = false, scroll = false } = {}) {
    const targetPanel = document.getElementById(panelId);
    const targetTab = Array.from(tabs).find(tab => tab.dataset.target === panelId);
    if (!targetPanel || !targetTab) return;

    tabs.forEach(tab => {
      const isActive = tab === targetTab;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });
    panels.forEach(panel => panel.classList.toggle('active', panel === targetPanel));

    if (mobileQuery.matches) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      setMobileMethodState(true);
    }

    if (updateUrl && normalizePath(window.location.pathname) !== routes[panelId]) {
      const destination = new URL(routes[panelId], window.location.origin);
      window.history.pushState({ panelId }, '', destination);
    }
    if (scroll && !mobileQuery.matches) {
      targetPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      activatePanel(tab.dataset.target, { updateUrl: true, scroll: true });
    });
  });

  // Intercept any internal deep links (e.g. in footer navigation)
  document.querySelectorAll('a[href^="/pay-online"], a[href^="/qr-payments"], a[href^="/bank-transfer"], a[href^="/remittance"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const path = (link.getAttribute('href') || '').split('#')[0];
      const targetPanel = resolvePathToPanel(path);
      if (targetPanel) {
        e.preventDefault();
        activatePanel(targetPanel, { updateUrl: true, scroll: true });
      }
    });
  });

  const initialPanel = resolvePathToPanel(window.location.pathname);
  if (initialPanel) {
    activatePanel(initialPanel);
  } else if (mobileQuery.matches) {
    setMobileMethodState(false);
  }

  if (mobileBackButton) {
    mobileBackButton.addEventListener('click', () => {
      setMobileMethodState(false);
      window.history.pushState({}, '', '/');
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
  }

  window.addEventListener('popstate', () => {
    const matchedPanel = resolvePathToPanel(window.location.pathname);
    if (matchedPanel) {
      activatePanel(matchedPanel);
    } else {
      setMobileMethodState(false);
      if (!mobileQuery.matches) {
        activatePanel('panel-online');
      }
    }
  });

  mobileQuery.addEventListener('change', event => {
    if (!event.matches && !initialPanel) setMobileMethodState(false);
  });
}

/* -------------------------------------------------------------
   UNIFIED QR DIRECTORY (SHOW ALL BY DEFAULT + DROPDOWN / PILL FILTER)
   ------------------------------------------------------------- */
function initUnifiedQrDirectory() {
  const grid = document.getElementById('unifiedQrGrid');
  const searchInput = document.getElementById('qrSearchInput');
  const networkSelect = document.getElementById('qrNetworkSelect');
  const netPills = document.querySelectorAll('.net-pill-btn');
  const qrCountBadge = document.getElementById('qrCountBadge');

  let activeNetwork = 'ALL';
  let searchTerm = '';

  function renderQrCards() {
    if (!grid) return;

    const filtered = QR_ITEMS.filter(item => {
      // Network filter match
      let matchesNetwork = true;
      if (activeNetwork !== 'ALL') {
        const net = activeNetwork.toLowerCase();
        matchesNetwork = item.tags.some(tag => tag.includes(net)) || item.network.toLowerCase().includes(net);
      }

      // Search match
      const term = searchTerm.toLowerCase().trim();
      const matchesSearch = !term ||
        item.bank.toLowerCase().includes(term) ||
        item.accountNumber.includes(term) ||
        item.swift.toLowerCase().includes(term) ||
        item.branch.toLowerCase().includes(term) ||
        item.network.toLowerCase().includes(term);

      return matchesNetwork && matchesSearch;
    });

    if (qrCountBadge) {
      qrCountBadge.textContent = `Showing ${filtered.length} of ${QR_ITEMS.length} QR Standees`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 40px 20px; background: #fff; border-radius: 12px; border: 1.5px dashed #cbd5e1;">
          <p style="font-weight: 700; color: #475569; font-size: 15px;">No QR standees found matching "${escapeHtml(searchTerm)}"</p>
          <p style="color: #94a3b8; font-size: 13px; margin-top: 4px;">Try selecting "All Networks" or searching by Bank Name</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(item => `
      <div class="qr-item-card" id="qr-card-${item.id}">
        <div class="qr-card-header">
          <div class="qr-card-title">
            <h4>${escapeHtml(item.bank)}</h4>
            <span>${escapeHtml(item.nepaliName)}</span>
          </div>
          <span class="qr-net-badge ${item.badgeClass}">${escapeHtml(item.network)}</span>
        </div>

        <div class="qr-card-body">
          <!-- QR Image Frame with Quick Zoom & Download -->
          <div class="qr-preview-box">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.bank)} QR Standee" class="qr-thumb-img" onclick="openImageModal('${escapeHtml(item.image)}', '${escapeHtml(item.bank)} QR Standee')" loading="lazy" />
            <div class="qr-thumb-actions">
              <button type="button" class="btn-qr-sm" onclick="openImageModal('${escapeHtml(item.image)}', '${escapeHtml(item.bank)} QR Standee')">
                <i class="fas fa-magnifying-glass-plus"></i> Enlarge
              </button>
              <a href="${escapeHtml(item.image)}" download="PMDRF_${escapeHtml(item.bank.replace(/\s+/g, '_'))}_QR.jpg" class="btn-qr-sm">
                <i class="fas fa-download"></i> Download
              </a>
            </div>
          </div>

          <!-- Statically Copyable Information Fields -->
          <div class="qr-static-specs">
            <div class="spec-field">
              <span class="spec-label">Account Number</span>
              <div class="copy-row-sm">
                <span class="copy-val-sm">${escapeHtml(item.accountNumber)}</span>
                <button type="button" class="btn-copy-chip" onclick="copyText('${escapeHtml(item.accountNumber)}', this)" title="Copy Account Number">
                  <i class="fas fa-copy"></i> Copy
                </button>
              </div>
            </div>

            ${item.altAccount ? `
            <div class="spec-field">
              <span class="spec-label">Alt Account No.</span>
              <div class="copy-row-sm">
                <span class="copy-val-sm">${escapeHtml(item.altAccount)}</span>
                <button type="button" class="btn-copy-chip" onclick="copyText('${escapeHtml(item.altAccount)}', this)" title="Copy Alt Account">
                  <i class="fas fa-copy"></i> Copy
                </button>
              </div>
            </div>` : ''}

            <div class="spec-field">
              <span class="spec-label">SWIFT / BIC Code</span>
              <div class="copy-row-sm">
                <span class="copy-val-sm">${escapeHtml(item.swift)}</span>
                <button type="button" class="btn-copy-chip" onclick="copyText('${escapeHtml(item.swift)}', this)" title="Copy SWIFT">
                  <i class="fas fa-copy"></i> Copy
                </button>
              </div>
            </div>

            <div class="spec-field">
              <span class="spec-label">Merchant Name</span>
              <div class="copy-row-sm">
                <span class="copy-val-sm" style="font-size:11.5px; font-family:inherit;">${escapeHtml(item.merchant)}</span>
                <button type="button" class="btn-copy-chip" onclick="copyText('${escapeHtml(item.merchant)}', this)" title="Copy Merchant">
                  <i class="fas fa-copy"></i> Copy
                </button>
              </div>
            </div>

            <div class="spec-field">
              <span class="spec-label">Branch &amp; Acquirer</span>
              <div class="copy-row-sm">
                <span class="copy-val-sm" style="font-size:11.5px; font-family:inherit;">${escapeHtml(item.branch)} (${escapeHtml(item.acquirer)})</span>
                <button type="button" class="btn-copy-chip" onclick="copyText('${escapeHtml(item.branch)}', this)" title="Copy Branch">
                  <i class="fas fa-copy"></i> Copy
                </button>
              </div>
            </div>

            <div class="network-compatibility-tag">
              <i class="fas fa-circle-check" style="color:var(--accent-success); margin-right:4px;"></i>
              <strong>Supported:</strong> ${escapeHtml(item.compatibleWith)}
            </div>
          </div>

        </div>
      </div>
    `).join('');
  }

  // Network Select Dropdown
  if (networkSelect) {
    networkSelect.addEventListener('change', (e) => {
      activeNetwork = e.target.value;
      netPills.forEach(p => p.classList.toggle('active', p.dataset.net === activeNetwork));
      renderQrCards();
    });
  }

  // Network Pill Buttons
  netPills.forEach(pill => {
    pill.addEventListener('click', () => {
      netPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeNetwork = pill.dataset.net;
      if (networkSelect) networkSelect.value = activeNetwork;
      renderQrCards();
    });
  });

  // Search Input
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchTerm = e.target.value;
      renderQrCards();
    });
  }

  renderQrCards();
}

/* -------------------------------------------------------------
   SWIFT WIRE & BANK DIRECTORY
   ------------------------------------------------------------- */
function initBankDirectory() {
  const container = document.getElementById('bankCardsGrid');
  const searchInput = document.getElementById('bankSearchInput');
  const filterBtns = document.querySelectorAll('.filter-btn');

  let activeFilter = 'ALL';
  let searchTerm = '';

  function renderBanks() {
    if (!container) return;

    const filtered = OFFICIAL_BANKS.filter(bank => {
      const matchesCurrency = activeFilter === 'ALL' || bank.currency === activeFilter;
      const term = searchTerm.toLowerCase().trim();
      const matchesSearch = !term ||
        bank.name.toLowerCase().includes(term) ||
        bank.accountNumber.includes(term) ||
        bank.swift.toLowerCase().includes(term) ||
        (bank.branch && bank.branch.toLowerCase().includes(term));
      return matchesCurrency && matchesSearch;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 40px 20px; background: #fff; border-radius: 12px; border: 1px dashed #cbd5e1;">
          <p style="font-weight: 700; color: #475569; font-size: 15px;">No banks found matching "${escapeHtml(searchTerm)}"</p>
          <p style="color: #94a3b8; font-size: 13px; margin-top: 4px;">Try searching by Bank Name, SWIFT code, or Account Number</p>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map(bank => `
      <div class="official-bank-card">
        <div class="bank-card-top">
          <div class="bank-meta">
            <h4>${escapeHtml(bank.name)}</h4>
            <span>${escapeHtml(bank.altName || '')}</span>
          </div>
          <span class="currency-badge ${bank.currency.toLowerCase()}">${bank.currency}</span>
        </div>

        <div class="data-field-group">
          <span class="data-field-label">Account Number</span>
          <div class="copyable-row">
            <span class="copyable-value">${escapeHtml(bank.accountNumber)}</span>
            <button class="copy-btn" onclick="copyText('${escapeHtml(bank.accountNumber)}', this)" title="Copy Account Number">
              <i class="fas fa-copy"></i> Copy
            </button>
          </div>
        </div>

        ${bank.altAccount ? `
        <div class="data-field-group">
          <span class="data-field-label">Alternative Account No.</span>
          <div class="copyable-row">
            <span class="copyable-value">${escapeHtml(bank.altAccount)}</span>
            <button class="copy-btn" onclick="copyText('${escapeHtml(bank.altAccount)}', this)" title="Copy Alternative Account">
              <i class="fas fa-copy"></i> Copy
            </button>
          </div>
        </div>` : ''}

        <div class="data-field-group">
          <span class="data-field-label">SWIFT / BIC Code</span>
          <div class="copyable-row">
            <span class="copyable-value">${escapeHtml(bank.swift)}</span>
            <button class="copy-btn" onclick="copyText('${escapeHtml(bank.swift)}', this)" title="Copy SWIFT Code">
              <i class="fas fa-copy"></i> Copy
            </button>
          </div>
        </div>

        <div class="data-field-group">
          <span class="data-field-label">Branch & Address</span>
          <div class="copyable-row">
            <span class="copyable-value" style="font-family: inherit; font-size: 12px; font-weight: 600;">${escapeHtml(bank.branch || 'Kathmandu, Nepal')}</span>
            <button class="copy-btn" onclick="copyText('${escapeHtml(bank.branch || 'Kathmandu, Nepal')}', this)" title="Copy Branch">
              <i class="fas fa-copy"></i> Copy
            </button>
          </div>
        </div>

        <div class="data-field-group" style="margin-bottom: 0; padding-top: 6px; border-top: 1px dashed #e2e8f0;">
          <span class="data-field-label">Account Title (Payee)</span>
          <div class="copyable-row" style="background: #fff;">
            <span class="copyable-value" style="font-size: 11.5px;">PRIME MINISTER DISASTER RELIEF FUND</span>
            <button class="copy-btn" onclick="copyText('PRIME MINISTER DISASTER RELIEF FUND', this)" title="Copy Account Title">
              <i class="fas fa-copy"></i> Copy
            </button>
          </div>
        </div>
      </div>
    `).join('');
  }

  // Filter Buttons
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      renderBanks();
    });
  });

  // Search Input
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchTerm = e.target.value;
      renderBanks();
    });
  }

  renderBanks();
}

/* -------------------------------------------------------------
   LIGHTBOX MODAL FOR ENLARGING QR
   ------------------------------------------------------------- */
function initLightboxModal() {
  const overlay = document.getElementById('lightboxModal');
  const closeBtn = document.getElementById('modalCloseBtn');
  const modalImg = document.getElementById('modalPreviewImg');
  const modalTitle = document.getElementById('modalImageTitle');
  const downloadBtn = document.getElementById('modalDownloadBtn');

  window.openImageModal = function (src, title) {
    if (!overlay || !modalImg) return;
    modalImg.src = src;
    modalImg.alt = title || 'Image preview';
    if (modalTitle) modalTitle.textContent = title || 'Enlarged View';
    if (downloadBtn) {
      downloadBtn.href = src;
      downloadBtn.download = (title || 'PMDRF_QR').replace(/\s+/g, '_') + '.jpg';
    }
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  function closeModal() {
    if (!overlay) return;
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

/* -------------------------------------------------------------
   COPY TO CLIPBOARD HELPER WITH TOAST
   ------------------------------------------------------------- */
window.copyText = function (text, btnElement) {
  if (!text) return;

  navigator.clipboard.writeText(text).then(() => {
    showToast(`Copied: "${text}"`);

    if (btnElement) {
      const originalHtml = btnElement.innerHTML;
      btnElement.classList.add('copied');
      btnElement.innerHTML = `<i class="fas fa-check"></i> Copied!`;
      setTimeout(() => {
        btnElement.classList.remove('copied');
        btnElement.innerHTML = originalHtml;
      }, 2000);
    }
  }).catch(err => {
    console.error('Failed to copy: ', err);
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showToast(`Copied: "${text}"`);
    } catch (e) {
      showToast('Could not copy automatically. Please copy manually.');
    }
    document.body.removeChild(textarea);
  });
};

function showToast(message) {
  let toast = document.getElementById('toastNotification');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toastNotification';
    toast.className = 'toast-msg';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<i class="fas fa-check-circle" style="color:#4ade80;"></i> ${escapeHtml(message)}`;
  toast.classList.add('show');

  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
