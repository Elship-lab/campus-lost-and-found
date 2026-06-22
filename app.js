

// ==========================================
// 1. DYNAMIC SVG PLACEHOLDER GENERATOR
// ==========================================
function getSvgPlaceholder(category, title) {
    const colors = {
        electronics: { 
            bg1: '#7b2cbf', 
            bg2: '#120024', 
            iconColor: '#e0aaff', 
            icon: `<rect x="5" y="2" width="14" height="20" rx="2" ry="2" stroke="currentColor" stroke-width="2" fill="none"/><line x1="12" y1="18" x2="12" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>` 
        },
        documents: { 
            bg1: '#00b4d8', 
            bg2: '#03045e', 
            iconColor: '#90e0ef', 
            icon: `<rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="9" cy="10" r="2" stroke="currentColor" stroke-width="2" fill="none"/><line x1="14" y1="9" x2="18" y2="9" stroke="currentColor" stroke-width="2"/><line x1="14" y1="13" x2="18" y2="13" stroke="currentColor" stroke-width="2"/><line x1="6" y1="16" x2="12" y2="16" stroke="currentColor" stroke-width="2"/>` 
        },
        keys: { 
            bg1: '#ff006e', 
            bg2: '#2a0015', 
            iconColor: '#ffbe0b', 
            icon: `<circle cx="8" cy="16" r="5" stroke="currentColor" stroke-width="2" fill="none"/><line x1="12" y1="12" x2="20" y2="4" stroke="currentColor" stroke-width="2"/><line x1="17" y1="7" x2="20" y2="10" stroke="currentColor" stroke-width="2"/><line x1="15" y1="5" x2="18" y2="8" stroke="currentColor" stroke-width="2"/>` 
        },
        clothing: { 
            bg1: '#3a86c8', 
            bg2: '#1d3557', 
            iconColor: '#a8dadc', 
            icon: `<path d="M20.38 3.46L16 6.54V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2.54L3.62 3.46a1 1 0 0 0-1.35.41l-2 3.46a1 1 0 0 0 .41 1.35L4 10.38V19a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-8.62l3.32-1.7a1 1 0 0 0 .41-1.35l-2-3.46a1 1 0 0 0-1.35-.41z" stroke="currentColor" stroke-width="2" fill="none"/>` 
        },
        books: { 
            bg1: '#e63946', 
            bg2: '#1d2d44', 
            iconColor: '#f1faee', 
            icon: `<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" stroke="currentColor" stroke-width="2" fill="none"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" stroke="currentColor" stroke-width="2" fill="none"/>` 
        },
        other: { 
            bg1: '#4a4e69', 
            bg2: '#22223b', 
            iconColor: '#c9ada7', 
            icon: `<circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" fill="none"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" stroke="currentColor" stroke-width="2"/><line x1="12" y1="17" x2="12.01" y2="17" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>` 
        }
    };
    const c = colors[category] || colors.other;
    const cleanTitle = title.length > 20 ? title.substring(0, 18) + '..' : title;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200" viewBox="0 0 300 200">
        <defs>
            <linearGradient id="g_${category}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="${c.bg1}"/>
                <stop offset="100%" stop-color="${c.bg2}"/>
            </linearGradient>
        </defs>
        <rect width="300" height="200" fill="url(#g_${category})"/>
        <g stroke-linecap="round" stroke-linejoin="round" transform="translate(138, 70) scale(1.4)" color="${c.iconColor}">
            ${c.icon}
        </g>
        <text x="150" y="160" fill="white" font-family="'Outfit', sans-serif" font-size="12" font-weight="700" text-anchor="middle" letter-spacing="1.5" opacity="0.85">${cleanTitle.toUpperCase()}</text>
    </svg>`;
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

// ==========================================
// 2. MOCK DATA INITIALIZATION
// ==========================================
const INITIAL_USERS = [
    { email: 'admin@elya.com', password: 'admin123', name: 'Staf Rektorat (Admin)', role: 'admin' },
    { email: 'student@polinela.ac.id', password: 'student123', name: 'Elya Dianis', role: 'student' },
    { email: 'elya@polinela.ac.id', password: 'student123', name: 'Elya dns', role: 'student' }
];

const INITIAL_ITEMS = [
    {
        id: 'item-1',
        title: 'iPhone 13 Pro Max Alpine Green',
        description: 'Ditemukan iPhone 13 Pro Max di meja pojok lantai 2 perpustakaan pusat. Casing bening agak kekuningan, wallpaper foto wisuda. Layar menyala dan terkunci.',
        type: 'found',
        category: 'electronics',
        location: 'Perpustakaan',
        date: '2026-06-15',
        contact: 'WhatsApp 0812-3456-7890 (Staf Perpus)',
        reporterEmail: 'admin@lofound.com',
        reporterName: 'Staf Rektorat (Admin)',
        status: 'verified', 
        image: ''
    },
    {
        id: 'item-2',
        title: 'Kunci Motor Honda Hitam & Gantungan Stitch',
        description: 'Kehilangan kunci motor Honda dengan gantungan Stitch biru di sekitar area parkir sepeda motor sebelah barat Gedung Kuliah Bersama. Tolong bagi yang menemukan hubungi segera.',
        type: 'lost',
        category: 'keys',
        location: 'Area Parkir',
        date: '2026-06-17',
        contact: '0856-7890-1234 (El',
        reporterEmail: 'elya@polinela.ac.id',
        reporterName: 'Elya Dianis',
        status: 'reported',
        image: ''
    },
    {
        id: 'item-3',
        title: 'Dompet Kulit Coklat Merk Eiger',
        description: 'Ditemukan dompet kulit coklat di kantin utama pas jam makan siang. Isi dompet: KTM atas nama Siti Aminah, uang tunai, dan kartu ATM Mandiri. Sudah dititipkan di admin.',
        type: 'found',
        category: 'keys',
        location: 'Kantin Utama',
        date: '2026-06-16',
        contact: 'Kantin Utama (Mbak Sri) / Hubungi Admin',
        reporterEmail: 'admin@retrievo.com',
        reporterName: 'Staf Rektorat (Admin)',
        status: 'claimed',
        image: ''
    },
    {
        id: 'item-4',
        title: 'Buku Catatan Calculus Kittel Edisi 8',
        description: 'Buku calculus bersampul biru tua dengan coretan nama "Budi S" di halaman depan tertinggal di kelas GKB 402 setelah kuliah jam 10 pagi.',
        type: 'lost',
        category: 'books',
        location: 'Gedung Kuliah Bersama',
        date: '2026-06-14',
        contact: 'WhatsApp Elya: 0812-3456-7890',
        reporterEmail: 'mahasiswa@univ.ac.id',
        reporterName: 'Elya Dianis',
        status: 'verified',
        image: ''
    },
    {
        id: 'item-5',
        title: 'KTM atas nama Ahmad Fauzi',
        description: 'Ditemukan Kartu Tanda Mahasiswa (KTM) Teknik Informatika angkatan 2024 atas nama Ahmad Fauzi di area tangga dekat Laboratorium Komputer.',
        type: 'found',
        category: 'documents',
        location: 'Laboratorium Komputer',
        date: '2026-06-18',
        contact: 'Hubungi lab komputer lantai 3',
        reporterEmail: 'siti@univ.ac.id',
        reporterName: 'Siti Aminah',
        status: 'reported',
        image: ''
    }
];

// Initialize localStorage if empty
if (!localStorage.getItem('retrievo_users')) {
    localStorage.setItem('retrievo_users', JSON.stringify(INITIAL_USERS));
}
if (!localStorage.getItem('retrievo_items')) {
    localStorage.setItem('retrievo_items', JSON.stringify(INITIAL_ITEMS));
}

// Helper getter & setters
function getUsers() {
    return JSON.parse(localStorage.getItem('retrievo_users'));
}
function getItems() {
    return JSON.parse(localStorage.getItem('retrievo_items'));
}
function saveItems(items) {
    localStorage.setItem('retrievo_items', JSON.stringify(items));
}
function saveUsers(users) {
    localStorage.setItem('retrievo_users', JSON.stringify(users));
}

// Session Management
let currentUser = JSON.parse(localStorage.getItem('retrievo_current_user')) || null;

// ==========================================
// 3. TOAST SYSTEM
// ==========================================
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast-notification');
    const toastMsg = document.getElementById('toast-message');
    const toastIcon = document.getElementById('toast-icon');
    
    toastMsg.textContent = message;
    toast.className = 'toast show';
    
    if (type === 'success') {
        toast.classList.add('toast-success');
        toastIcon.setAttribute('data-lucide', 'check-circle');
    } else if (type === 'error') {
        toast.classList.add('toast-error');
        toastIcon.setAttribute('data-lucide', 'alert-triangle');
    } else {
        toastIcon.setAttribute('data-lucide', 'info');
    }
    
    // Refresh lucide icons in toast
    lucide.createIcons();
    
    setTimeout(() => {
        toast.className = 'toast';
    }, 4000);
}

// ==========================================
// 4. UI INITIALIZATION & NAVIGATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    initAuthUI();
    updateDashboardStats();
    renderExploreItems();
    setupEventListeners();
    
    // Refresh Icons initially
    lucide.createIcons();
});

// Setup tab navigation
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const pageViews = document.querySelectorAll('.page-view');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetPageId = `page-${link.getAttribute('data-target')}`;
            
            // Check if page needs login
            if (link.getAttribute('data-target') === 'my-reports' && !currentUser) {
                showToast('Silakan masuk/login terlebih dahulu untuk melihat laporan Anda.', 'error');
                openAuthModal('login');
                return;
            }
            
            if (link.getAttribute('data-target') === 'admin-panel' && (!currentUser || currentUser.role !== 'admin')) {
                showToast('Akses ditolak. Halaman ini hanya untuk admin/staf.', 'error');
                return;
            }
            
            // Remove active classes
            navLinks.forEach(l => l.classList.remove('active'));
            pageViews.forEach(p => p.classList.remove('active'));
            
            // Add active class
            link.classList.add('active');
            const targetPage = document.getElementById(targetPageId);
            if (targetPage) {
                targetPage.classList.add('active');
            }
            
            // Page specific render triggers
            if (link.getAttribute('data-target') === 'my-reports') {
                renderMyItems();
            } else if (link.getAttribute('data-target') === 'admin-panel') {
                renderAdminPanel();
            }
        });
    });
}

// ==========================================
// 5. AUTHENTICATION LOGIC (LOGIN / REGISTER)
// ==========================================
function initAuthUI() {
    const navAuthSection = document.getElementById('nav-auth-section');
    const navMyReports = document.getElementById('nav-my-reports');
    const navAdminPanel = document.getElementById('nav-admin-panel');
    
    if (currentUser) {
        // Logged In UI
        navAuthSection.innerHTML = `
            <div class="user-profile-badge">
                <div class="user-avatar">${currentUser.name.charAt(0).toUpperCase()}</div>
                <div class="user-info-text">
                    <span class="user-name">${currentUser.name}</span>
                    <span class="user-role">${currentUser.role === 'admin' ? 'Staf Kampus' : 'Mahasiswa'}</span>
                </div>
                <button class="btn-logout" id="btn-logout-action"><i data-lucide="log-out"></i> Keluar</button>
            </div>
        `;
        
        // Show Admin Nav Link if user is Admin
        if (currentUser.role === 'admin') {
            navAdminPanel.style.display = 'flex';
        } else {
            navAdminPanel.style.display = 'none';
        }
        
        // Setup Logout Button
        document.getElementById('btn-logout-action').addEventListener('click', logoutUser);
    } else {
        // Guest UI
        navAuthSection.innerHTML = `
            <button class="btn btn-primary btn-glow" id="btn-login-trigger"><i data-lucide="log-in"></i> Masuk</button>
        `;
        navAdminPanel.style.display = 'none';
        
        // Reset navigation to Explore page if on protected page
        const activeNav = document.querySelector('.nav-link.active');
        if (activeNav && (activeNav.getAttribute('data-target') === 'my-reports' || activeNav.getAttribute('data-target') === 'admin-panel')) {
            document.querySelector('[data-target="explore"]').click();
        }
        
        // Setup Login Button Trigger
        document.getElementById('btn-login-trigger').addEventListener('click', () => openAuthModal('login'));
    }
    
    // Re-bind navbar events and refresh icons
    setupNavigation();
    lucide.createIcons();
}

function openAuthModal(tab = 'login') {
    const modal = document.getElementById('modal-auth');
    modal.classList.add('active');
    switchAuthTab(tab);
}

function closeAuthModal() {
    const modal = document.getElementById('modal-auth');
    modal.classList.remove('active');
    // Clear forms
    document.getElementById('form-login').reset();
    document.getElementById('form-register').reset();
}

function switchAuthTab(tab) {
    const loginBtn = document.getElementById('tab-login-btn');
    const registerBtn = document.getElementById('tab-register-btn');
    const loginForm = document.getElementById('form-login');
    const registerForm = document.getElementById('form-register');
    
    if (tab === 'login') {
        loginBtn.classList.add('active');
        registerBtn.classList.remove('active');
        loginForm.classList.add('active');
        registerForm.classList.remove('active');
    } else {
        loginBtn.classList.remove('active');
        registerBtn.classList.add('active');
        loginForm.classList.remove('active');
        registerForm.classList.add('active');
    }
}

function handleLoginSubmit(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    
    const users = getUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('retrievo_current_user', JSON.stringify(currentUser));
        initAuthUI();
        closeAuthModal();
        showToast(`Selamat datang kembali, ${currentUser.name}!`, 'success');
        updateDashboardStats();
        renderExploreItems();
    } else {
        showToast('Email atau password salah. Coba lagi.', 'error');
    }
}

function handleRegisterSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const password = document.getElementById('reg-password').value;
    const isAdmin = document.getElementById('reg-admin-checkbox').checked;
    
    if (password.length < 6) {
        showToast('Password minimal harus 6 karakter.', 'error');
        return;
    }
    
    const users = getUsers();
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
        showToast('Email kampus ini sudah terdaftar.', 'error');
        return;
    }
    
    const newUser = {
        name,
        email,
        password,
        role: isAdmin ? 'admin' : 'student'
    };
    
    users.push(newUser);
    saveUsers(users);
    
    // Automatically login after registration
    currentUser = newUser;
    localStorage.setItem('retrievo_current_user', JSON.stringify(currentUser));
    
    initAuthUI();
    closeAuthModal();
    showToast(`Registrasi sukses! Selamat datang, ${currentUser.name}!`, 'success');
    updateDashboardStats();
    renderExploreItems();
}

function logoutUser() {
    currentUser = null;
    localStorage.removeItem('retrievo_current_user');
    initAuthUI();
    showToast('Anda berhasil keluar dari sistem.', 'success');
    updateDashboardStats();
    renderExploreItems();
}

// ==========================================
// 6. STATISTICS & DATA CALCULATIONS
// ==========================================
function updateDashboardStats() {
    const items = getItems();
    
    const lostCount = items.filter(item => item.type === 'lost' && item.status !== 'claimed').length;
    const foundCount = items.filter(item => item.type === 'found' && item.status !== 'claimed').length;
    const claimedCount = items.filter(item => item.status === 'claimed').length;
    
    document.getElementById('stat-lost').textContent = lostCount;
    document.getElementById('stat-found').textContent = foundCount;
    document.getElementById('stat-claimed').textContent = claimedCount;
}

// ==========================================
// 7. EXPLORE PAGE RENDERING & FILTERS
// ==========================================
function renderExploreItems() {
    const items = getItems();
    const gridContainer = document.getElementById('items-grid-container');
    const emptyState = document.getElementById('empty-state-view');
    const countText = document.getElementById('items-count-text');
    
    // Filters
    const searchQuery = document.getElementById('search-input').value.toLowerCase().trim();
    const filterType = document.getElementById('filter-type').value;
    const filterCategory = document.getElementById('filter-category').value;
    const filterLocation = document.getElementById('filter-location').value;
    
    // Filter logic
    const filteredItems = items.filter(item => {
        const matchesSearch = item.title.toLowerCase().includes(searchQuery) || 
                              item.description.toLowerCase().includes(searchQuery);
        const matchesType = filterType === 'all' || item.type === filterType;
        const matchesCategory = filterCategory === 'all' || item.category === filterCategory;
        const matchesLocation = filterLocation === 'all' || item.location === filterLocation;
        
        return matchesSearch && matchesType && matchesCategory && matchesLocation;
    });
    
    // Update count display
    countText.textContent = `Menampilkan ${filteredItems.length} laporan`;
    
    // Sort: reported/verified first, claimed at the bottom, newest date first
    filteredItems.sort((a, b) => {
        if (a.status === 'claimed' && b.status !== 'claimed') return 1;
        if (a.status !== 'claimed' && b.status === 'claimed') return -1;
        return new Date(b.date) - new Date(a.date);
    });

    gridContainer.innerHTML = '';
    
    if (filteredItems.length === 0) {
        gridContainer.style.display = 'none';
        emptyState.style.display = 'block';
        return;
    }
    
    gridContainer.style.display = 'grid';
    emptyState.style.display = 'none';
    
    filteredItems.forEach(item => {
        const card = document.createElement('div');
        // Define card status classes
        let statusClass = 'lost-card';
        let statusBadgeText = 'Kehilangan';
        let badgeClass = 'badge-lost';
        
        if (item.status === 'claimed') {
            statusClass = 'claimed-card';
            statusBadgeText = 'Klaim Selesai';
            badgeClass = 'badge-claimed';
        } else if (item.type === 'found') {
            statusClass = 'found-card';
            statusBadgeText = 'Ditemukan';
            badgeClass = 'badge-found';
        }
        
        card.className = `item-card ${statusClass}`;
        
        const imageUrl = item.image || getSvgPlaceholder(item.category, item.title);
        
        card.innerHTML = `
            <div class="item-image-wrapper">
                <img class="item-image" src="${imageUrl}" alt="${item.title}" loading="lazy">
                <span class="badge-overlay-type ${badgeClass}">${statusBadgeText}</span>
                <span class="badge-overlay-category">${getCategoryLabel(item.category)}</span>
            </div>
            <div class="item-details">
                <h3 class="item-title" title="${item.title}">${item.title}</h3>
                <p class="item-desc-short">${item.description}</p>
                <div class="item-meta-info">
                    <div class="meta-row">
                        <i data-lucide="map-pin"></i>
                        <span>${item.location}</span>
                    </div>
                    <div class="meta-row">
                        <i data-lucide="calendar"></i>
                        <span>${formatDate(item.date)}</span>
                    </div>
                </div>
            </div>
        `;
        
        // Add click listener to open detail modal
        card.addEventListener('click', () => openDetailModal(item.id));
        gridContainer.appendChild(card);
    });
    
    // Refresh lucide icons
    lucide.createIcons();
}

function getCategoryLabel(category) {
    const labels = {
        electronics: 'Elektronik',
        documents: 'Dokumen/KTM',
        keys: 'Kunci / Dompet',
        clothing: 'Pakaian',
        books: 'Buku & Tulis',
        other: 'Lain-lain'
    };
    return labels[category] || 'Lain-lain';
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
}

// ==========================================
// 8. MY REPORTS PAGE
// ==========================================
function renderMyItems() {
    if (!currentUser) return;
    
    const items = getItems();
    const myGridContainer = document.getElementById('my-items-grid-container');
    const myEmptyState = document.getElementById('my-empty-state-view');
    
    const myItems = items.filter(item => item.reporterEmail.toLowerCase() === currentUser.email.toLowerCase());
    
    myGridContainer.innerHTML = '';
    
    if (myItems.length === 0) {
        myGridContainer.style.display = 'none';
        myEmptyState.style.display = 'block';
        return;
    }
    
    myGridContainer.style.display = 'grid';
    myEmptyState.style.display = 'none';
    
    myItems.forEach(item => {
        const card = document.createElement('div');
        let statusClass = 'lost-card';
        let statusBadgeText = 'Kehilangan';
        let badgeClass = 'badge-lost';
        
        if (item.status === 'claimed') {
            statusClass = 'claimed-card';
            statusBadgeText = 'Selesai';
            badgeClass = 'badge-claimed';
        } else if (item.type === 'found') {
            statusClass = 'found-card';
            statusBadgeText = 'Penemuan';
            badgeClass = 'badge-found';
        }
        
        card.className = `item-card ${statusClass}`;
        
        const imageUrl = item.image || getSvgPlaceholder(item.category, item.title);
        
        card.innerHTML = `
            <div class="item-image-wrapper">
                <img class="item-image" src="${imageUrl}" alt="${item.title}" loading="lazy">
                <span class="badge-overlay-type ${badgeClass}">${statusBadgeText}</span>
                <span class="badge-overlay-category">${getCategoryLabel(item.category)}</span>
            </div>
            <div class="item-details">
                <h3 class="item-title" title="${item.title}">${item.title}</h3>
                <p class="item-desc-short">${item.description}</p>
                <div class="item-meta-info">
                    <div class="meta-row">
                        <i data-lucide="map-pin"></i>
                        <span>${item.location}</span>
                    </div>
                    <div class="meta-row font-semibold">
                        <i data-lucide="info"></i>
                        <span style="text-transform: capitalize;">Status: <strong>${item.status}</strong></span>
                    </div>
                </div>
            </div>
        `;
        
        card.addEventListener('click', () => openDetailModal(item.id));
        myGridContainer.appendChild(card);
    });
    
    lucide.createIcons();
}

// ==========================================
// 9. ADMIN MODERATION PANEL
// ==========================================
function renderAdminPanel() {
    if (!currentUser || currentUser.role !== 'admin') return;
    
    const items = getItems();
    const users = getUsers();
    
    // Stats calculation
    const totalUsers = users.length;
    const activeReports = items.filter(item => item.status !== 'claimed').length;
    
    const totalItems = items.length;
    const claimedItems = items.filter(item => item.status === 'claimed').length;
    const returnRate = totalItems > 0 ? Math.round((claimedItems / totalItems) * 100) : 0;
    
    document.getElementById('admin-total-users').textContent = totalUsers;
    document.getElementById('admin-active-reports').textContent = activeReports;
    document.getElementById('admin-return-rate').textContent = `${returnRate}%`;
    
    const tableBody = document.getElementById('admin-table-body');
    tableBody.innerHTML = '';
    
    // Sort: newest first
    const sortedItems = [...items].sort((a, b) => new Date(b.date) - new Date(a.date));
    
    sortedItems.forEach(item => {
        const row = document.createElement('tr');
        const imageUrl = item.image || getSvgPlaceholder(item.category, item.title);
        
        let statusBadgeHtml = '';
        if (item.status === 'reported') {
            statusBadgeHtml = `<span class="admin-status-badge" style="background: rgba(247,37,133,0.15); color: var(--color-lost);">Reported</span>`;
        } else if (item.status === 'verified') {
            statusBadgeHtml = `<span class="admin-status-badge" style="background: rgba(76,201,240,0.15); color: var(--color-found);">Verified</span>`;
        } else {
            statusBadgeHtml = `<span class="admin-status-badge" style="background: rgba(16,185,129,0.15); color: var(--color-claimed);">Claimed</span>`;
        }
        
        // Admin buttons
        let actionsHtml = '';
        if (item.status === 'reported') {
            actionsHtml = `<button class="admin-action-btn" onclick="verifyItemAdmin('${item.id}')">Verifikasi</button>`;
        }
        if (item.status !== 'claimed') {
            actionsHtml += `<button class="admin-action-btn" style="border-color:#10b981; color:#10b981; margin-left: 5px;" onclick="claimItemAdmin('${item.id}')">Selesai/Klaim</button>`;
        }
        actionsHtml += `<button class="admin-action-btn admin-action-delete-btn" onclick="deleteItemAdmin('${item.id}')"><i data-lucide="trash-2" style="width:12px;height:12px;display:inline;"></i></button>`;
        
        row.innerHTML = `
            <td>
                <div class="admin-row-item">
                    <img class="admin-row-img" src="${imageUrl}" alt="${item.title}">
                    <span style="font-weight:600;">${item.title}</span>
                </div>
            </td>
            <td>${item.reporterName}<br><small style="color:var(--text-muted);">${item.reporterEmail}</small></td>
            <td style="text-transform: capitalize;">${item.type}</td>
            <td>${getCategoryLabel(item.category)}</td>
            <td>${item.date}</td>
            <td>${statusBadgeHtml}</td>
            <td>${actionsHtml}</td>
        `;
        tableBody.appendChild(row);
    });
    
    lucide.createIcons();
}

// Global functions for inline onclick in admin table
window.verifyItemAdmin = function(id) {
    const items = getItems();
    const index = items.findIndex(item => item.id === id);
    if (index !== -1) {
        items[index].status = 'verified';
        saveItems(items);
        showToast('Laporan berhasil diverifikasi oleh admin.', 'success');
        renderAdminPanel();
        updateDashboardStats();
    }
};

window.claimItemAdmin = function(id) {
    const items = getItems();
    const index = items.findIndex(item => item.id === id);
    if (index !== -1) {
        items[index].status = 'claimed';
        saveItems(items);
        showToast('Laporan ditandai sebagai Selesai / Dikembalikan.', 'success');
        renderAdminPanel();
        updateDashboardStats();
    }
};

window.deleteItemAdmin = function(id) {
    if (confirm('Apakah Anda yakin ingin menghapus laporan ini secara permanen?')) {
        let items = getItems();
        items = items.filter(item => item.id !== id);
        saveItems(items);
        showToast('Laporan berhasil dihapus oleh admin.', 'success');
        renderAdminPanel();
        updateDashboardStats();
    }
};

// ==========================================
// 10. DETAIL MODAL & CLAIM/OWNER ACTIONS
// ==========================================
let activeDetailItemId = null;

function openDetailModal(id) {
    const items = getItems();
    const item = items.find(i => i.id === id);
    if (!item) return;
    
    activeDetailItemId = id;
    
    const modal = document.getElementById('modal-detail');
    modal.classList.add('active');
    
    // Fill data
    const imgElement = document.getElementById('detail-img');
    imgElement.src = item.image || getSvgPlaceholder(item.category, item.title);
    
    const badgeType = document.getElementById('detail-badge-type');
    if (item.type === 'lost') {
        badgeType.textContent = 'Kehilangan (Lost)';
        badgeType.style.background = 'var(--color-lost)';
    } else {
        badgeType.textContent = 'Penemuan (Found)';
        badgeType.style.background = 'var(--color-found)';
        badgeType.style.color = 'var(--bg-darker)';
    }
    
    document.getElementById('detail-badge-category').textContent = getCategoryLabel(item.category);
    document.getElementById('detail-title').textContent = item.title;
    document.getElementById('detail-location').textContent = item.location;
    document.getElementById('detail-date').textContent = formatDate(item.date);
    document.getElementById('detail-desc').textContent = item.description;
    
    // Render timeline status
    const stepReported = document.getElementById('step-reported');
    const stepVerified = document.getElementById('step-verified');
    const stepClaimed = document.getElementById('step-claimed');
    
    // Reset steps
    stepReported.className = 'timeline-step';
    stepVerified.className = 'timeline-step';
    stepClaimed.className = 'timeline-step';
    
    if (item.status === 'reported') {
        stepReported.classList.add('active');
    } else if (item.status === 'verified') {
        stepReported.classList.add('completed');
        stepVerified.classList.add('active');
    } else if (item.status === 'claimed') {
        stepReported.classList.add('completed');
        stepVerified.classList.add('completed');
        stepClaimed.classList.add('completed');
    }
    
    // Contact details display logic based on authentication
    const contactLogged = document.getElementById('detail-contact-logged-in');
    const contactGuest = document.getElementById('detail-contact-guest');
    
    if (currentUser) {
        contactLogged.style.display = 'block';
        contactGuest.style.display = 'none';
        
        document.getElementById('detail-reporter-name').textContent = item.reporterName;
        document.getElementById('detail-contact-val').textContent = item.contact;
        
        // Hide claim button if item is already claimed
        const claimBtn = document.getElementById('btn-claim-action');
        if (item.status === 'claimed') {
            claimBtn.style.display = 'none';
        } else {
            claimBtn.style.display = 'block';
        }
    } else {
        contactLogged.style.display = 'none';
        contactGuest.style.display = 'block';
    }
    
    // Owner specific operations
    const ownerOps = document.getElementById('detail-owner-ops');
    const isOwner = currentUser && (item.reporterEmail.toLowerCase() === currentUser.email.toLowerCase());
    const isAdmin = currentUser && currentUser.role === 'admin';
    
    if (isOwner || isAdmin) {
        ownerOps.style.display = 'block';
    } else {
        ownerOps.style.display = 'none';
    }
    
    lucide.createIcons();
}

function closeDetailModal() {
    const modal = document.getElementById('modal-detail');
    modal.classList.remove('active');
    activeDetailItemId = null;
}

function handleClaimAction() {
    if (!currentUser) return;
    
    const items = getItems();
    const index = items.findIndex(i => i.id === activeDetailItemId);
    
    if (index !== -1) {
        const item = items[index];
        if (item.status === 'claimed') {
            showToast('Barang ini sudah dikembalikan.', 'error');
            return;
        }
        
        // Update item status to claimed
        items[index].status = 'claimed';
        saveItems(items);
        
        showToast('Klaim barang sukses! Status barang diperbarui.', 'success');
        closeDetailModal();
        updateDashboardStats();
        
        // Re-render active page views
        renderExploreItems();
        renderMyItems();
    }
}

// ==========================================
// 11. REPORT MODAL (CREATE / UPDATE / DELETE)
// ==========================================
let isEditing = false;
let uploadedImageBase64 = '';

function openReportModal(editId = null) {
    if (!currentUser) {
        showToast('Anda harus login terlebih dahulu untuk membuat laporan.', 'error');
        openAuthModal('login');
        return;
    }
    
    const modal = document.getElementById('modal-report');
    const modalTitle = document.getElementById('report-modal-title');
    const submitBtn = document.getElementById('btn-report-submit');
    const form = document.getElementById('form-report');
    
    form.reset();
    resetImagePreview();
    
    if (editId) {
        // Edit Mode
        isEditing = true;
        modalTitle.textContent = 'Edit Laporan Barang';
        submitBtn.textContent = 'Simpan Perubahan';
        
        const items = getItems();
        const item = items.find(i => i.id === editId);
        
        if (item) {
            document.getElementById('report-id').value = item.id;
            document.getElementById('report-type').value = item.type;
            document.getElementById('report-category').value = item.category;
            document.getElementById('report-title').value = item.title;
            document.getElementById('report-location').value = item.location;
            document.getElementById('report-date').value = item.date;
            document.getElementById('report-desc').value = item.description;
            document.getElementById('report-contact').value = item.contact;
            
            if (item.image) {
                uploadedImageBase64 = item.image;
                showImagePreview(item.image);
            }
        }
    } else {
        // Create Mode
        isEditing = false;
        modalTitle.textContent = 'Buat Laporan Baru';
        submitBtn.textContent = 'Kirim Laporan';
        document.getElementById('report-id').value = '';
        // Set default date to today
        document.getElementById('report-date').value = new Date().toISOString().split('T')[0];
    }
    
    modal.classList.add('active');
    lucide.createIcons();
}

function closeReportModal() {
    const modal = document.getElementById('modal-report');
    modal.classList.remove('active');
    document.getElementById('form-report').reset();
    resetImagePreview();
}

// Image File handling (converts upload to base64)
function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    if (file.size > 1.5 * 1024 * 1024) {
        showToast('Ukuran foto terlalu besar. Maksimal 1.5 MB.', 'error');
        e.target.value = '';
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(event) {
        uploadedImageBase64 = event.target.result;
        showImagePreview(uploadedImageBase64);
    };
    reader.readAsDataURL(file);
}

function showImagePreview(base64Str) {
    const wrapper = document.querySelector('.file-upload-wrapper');
    const previewContainer = document.getElementById('image-preview-container');
    const previewImg = document.getElementById('image-preview');
    
    wrapper.style.display = 'none';
    previewContainer.style.display = 'block';
    previewImg.src = base64Str;
    lucide.createIcons();
}

function resetImagePreview() {
    const wrapper = document.querySelector('.file-upload-wrapper');
    const previewContainer = document.getElementById('image-preview-container');
    const previewImg = document.getElementById('image-preview');
    const fileInput = document.getElementById('report-img');
    
    fileInput.value = '';
    uploadedImageBase64 = '';
    wrapper.style.display = 'flex';
    previewContainer.style.display = 'none';
    previewImg.src = '';
}

function handleReportSubmit(e) {
    e.preventDefault();
    if (!currentUser) return;
    
    const id = document.getElementById('report-id').value;
    const type = document.getElementById('report-type').value;
    const category = document.getElementById('report-category').value;
    const title = document.getElementById('report-title').value.trim();
    const location = document.getElementById('report-location').value;
    const date = document.getElementById('report-date').value;
    const description = document.getElementById('report-desc').value.trim();
    const contact = document.getElementById('report-contact').value.trim();
    
    const items = getItems();
    
    if (isEditing) {
        // Update Item
        const index = items.findIndex(item => item.id === id);
        if (index !== -1) {
            // Check authorization (owner or admin)
            const isOwner = items[index].reporterEmail.toLowerCase() === currentUser.email.toLowerCase();
            const isAdmin = currentUser.role === 'admin';
            
            if (!isOwner && !isAdmin) {
                showToast('Akses ditolak. Anda bukan pembuat laporan ini.', 'error');
                return;
            }
            
            items[index].type = type;
            items[index].category = category;
            items[index].title = title;
            items[index].location = location;
            items[index].date = date;
            items[index].description = description;
            items[index].contact = contact;
            items[index].image = uploadedImageBase64;
            
            saveItems(items);
            showToast('Laporan berhasil diperbarui!', 'success');
        }
    } else {
        // Create Item
        const newItem = {
            id: 'item-' + Date.now(),
            title,
            description,
            type,
            category,
            location,
            date,
            contact,
            reporterEmail: currentUser.email,
            reporterName: currentUser.name,
            status: 'reported',
            image: uploadedImageBase64
        };
        
        items.push(newItem);
        saveItems(items);
        showToast('Laporan baru berhasil dipublikasikan!', 'success');
    }
    
    closeReportModal();
    updateDashboardStats();
    renderExploreItems();
    
    // Refresh My Reports view if currently open
    const activeNav = document.querySelector('.nav-link.active');
    if (activeNav && activeNav.getAttribute('data-target') === 'my-reports') {
        renderMyItems();
    }
}

function handleOwnerEdit() {
    if (!activeDetailItemId) return;
    const editId = activeDetailItemId;
    closeDetailModal();
    openReportModal(editId);
}

function handleOwnerDelete() {
    if (!activeDetailItemId) return;
    if (confirm('Apakah Anda yakin ingin menghapus laporan ini?')) {
        let items = getItems();
        items = items.filter(item => item.id !== activeDetailItemId);
        saveItems(items);
        
        showToast('Laporan berhasil dihapus.', 'success');
        closeDetailModal();
        updateDashboardStats();
        
        // Re-render pages
        renderExploreItems();
        renderMyItems();
    }
}

// ==========================================
// 12. EVENT LISTENERS SETUP
// ==========================================
function setupEventListeners() {
    // Auth related
    document.getElementById('form-login').addEventListener('submit', handleLoginSubmit);
    document.getElementById('form-register').addEventListener('submit', handleRegisterSubmit);
    document.getElementById('btn-auth-close').addEventListener('click', closeAuthModal);
    
    document.getElementById('tab-login-btn').addEventListener('click', () => switchAuthTab('login'));
    document.getElementById('tab-register-btn').addEventListener('click', () => switchAuthTab('register'));
    
    // Report related
    document.getElementById('btn-report-trigger').addEventListener('click', () => openReportModal());
    document.getElementById('btn-report-trigger-my').addEventListener('click', () => openReportModal());
    document.getElementById('btn-report-close').addEventListener('click', closeReportModal);
    document.getElementById('form-report').addEventListener('submit', handleReportSubmit);
    document.getElementById('report-img').addEventListener('change', handleImageUpload);
    document.getElementById('btn-remove-img').addEventListener('click', resetImagePreview);
    
    // Detail modal related
    document.getElementById('btn-detail-close').addEventListener('click', closeDetailModal);
    document.getElementById('btn-detail-login-redirect').addEventListener('click', () => {
        closeDetailModal();
        openAuthModal('login');
    });
    document.getElementById('btn-claim-action').addEventListener('click', handleClaimAction);
    
    // Owner Actions inside detail
    document.getElementById('btn-owner-edit').addEventListener('click', handleOwnerEdit);
    document.getElementById('btn-owner-delete').addEventListener('click', handleOwnerDelete);
    
    // Filters & Searches
    document.getElementById('search-input').addEventListener('input', renderExploreItems);
    document.getElementById('filter-type').addEventListener('change', renderExploreItems);
    document.getElementById('filter-category').addEventListener('change', renderExploreItems);
    document.getElementById('filter-location').addEventListener('change', renderExploreItems);
}
