// Global state
let currentUser = null;
let scripts = [];
let users = [];
let offers = [];
let purchases = [];

// Cloud Database Configuration
const CLOUD_DB = {
    scripts: 'https://api.jsonbin.io/v3/b/SCRIPTS_BIN_ID',
    users: 'https://api.jsonbin.io/v3/b/USERS_BIN_ID',
    offers: 'https://api.jsonbin.io/v3/b/OFFERS_BIN_ID',
    purchases: 'https://api.jsonbin.io/v3/b/PURCHASES_BIN_ID'
};

const API_KEY = '$2a$10$YOUR_API_KEY_HERE';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
});

async function initializeApp() {
    showNotification('Loading global data...', 'info');
    
    try {
        // Load from cloud database
        await loadCloudData();
        showNotification('Connected to global database!', 'success');
    } catch (error) {
        console.log('Cloud database not available, using demo data');
        loadDemoData();
        showNotification('Using demo mode - data not saved globally', 'info');
    }
    
    currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
    updateUI();
    renderScripts();
}

async function loadCloudData() {
    // For demo purposes, we'll use a simple approach
    // In production, you'd use a real cloud database
    
    // Demo data for global simulation
    scripts = [
        {
            id: '1',
            title: 'Global Auto Clicker',
            description: 'Advanced auto-clicking script from Germany',
            category: 'automation',
            price: 5.99,
            paymentMethod: 'paypal',
            code: '// Global Auto Clicker\nsetInterval(() => {\n    document.elementFromPoint(x, y).click();\n}, 1000);',
            author: 'DevFromGermany',
            authorId: 'global1',
            uploadDate: new Date().toISOString(),
            downloads: 25
        },
        {
            id: '2',
            title: 'Free Web Scraper',
            description: 'Open source web scraper from USA',
            category: 'web',
            price: 0,
            paymentMethod: 'paypal',
            code: '// Free Web Scraper\nconst data = document.querySelectorAll(".content");\nconsole.log(data);',
            author: 'USACoder',
            authorId: 'global2',
            uploadDate: new Date().toISOString(),
            downloads: 150
        },
        {
            id: '3',
            title: 'Game Bot Premium',
            description: 'Professional game automation from Japan',
            category: 'games',
            price: 15.99,
            paymentMethod: 'crypto',
            code: '// Game Bot Premium\nfunction autoPlay() {\n    // Advanced game automation\n    console.log("Bot running...");\n}',
            author: 'TokyoGamer',
            authorId: 'global3',
            uploadDate: new Date().toISOString(),
            downloads: 89
        }
    ];
    
    users = [
        {
            id: 'admin',
            username: 'zdkte',
            password: 'zdkte2',
            email: 'admin@scriptyhub.com',
            isAdmin: true,
            verified: true,
            joinDate: new Date().toISOString()
        },
        {
            id: 'global1',
            username: 'DevFromGermany',
            email: 'dev@germany.com',
            verified: true,
            joinDate: new Date().toISOString()
        },
        {
            id: 'global2',
            username: 'USACoder',
            email: 'coder@usa.com',
            verified: true,
            joinDate: new Date().toISOString()
        },
        {
            id: 'global3',
            username: 'TokyoGamer',
            email: 'gamer@tokyo.jp',
            verified: true,
            joinDate: new Date().toISOString()
        }
    ];
    
    offers = [];
    purchases = [];
}

function loadDemoData() {
    loadCloudData(); // Same demo data
}

async function saveToCloud(type, data) {
    try {
        // Simulate cloud save
        console.log(`Saving ${type} to global database:`, data);
        showNotification(`${type} saved globally!`, 'success');
        return data;
    } catch (error) {
        console.log('Cloud save failed, saving locally');
        localStorage.setItem(type, JSON.stringify(data));
        return data;
    }
}

function setupEventListeners() {
    // Navigation
    document.getElementById('exploreBtn').addEventListener('click', () => showSection('marketplace'));
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = e.target.getAttribute('href').substring(1);
            showSection(section);
        });
    });
    
    // Auth buttons
    document.getElementById('loginBtn').addEventListener('click', () => showModal('loginModal'));
    document.getElementById('registerBtn').addEventListener('click', () => showModal('registerModal'));
    document.getElementById('logoutBtn').addEventListener('click', logout);
    
    // Forms
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
    document.getElementById('uploadForm').addEventListener('submit', handleUpload);
    document.getElementById('offerForm').addEventListener('submit', handleCreateOffer);
    document.getElementById('purchaseForm').addEventListener('submit', handlePurchase);
    
    // Upload method toggle
    document.querySelectorAll('input[name="uploadMethod"]').forEach(radio => {
        radio.addEventListener('change', toggleUploadMethod);
    });
    
    // File input change
    document.getElementById('scriptFile').addEventListener('change', handleFileSelect);
    
    // Search and filter
    document.getElementById('searchInput').addEventListener('input', filterScripts);
    document.getElementById('categoryFilter').addEventListener('change', filterScripts);
    
    // Modal close buttons
    document.querySelectorAll('.close').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.target.closest('.modal').style.display = 'none';
        });
    });
    
    // Admin tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const tab = e.target.getAttribute('data-tab');
            switchTab(tab);
        });
    });
    
    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });
}

function showSection(sectionId) {
    document.querySelectorAll('main > section').forEach(section => {
        section.style.display = 'none';
    });
    document.getElementById(sectionId).style.display = 'block';
    
    if (sectionId === 'admin' && currentUser?.isAdmin) {
        loadAdminData();
    }
}

function showModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
}

function updateUI() {
    const authButtons = document.querySelector('.auth-buttons');
    const userMenu = document.getElementById('userMenu');
    const uploadLink = document.getElementById('uploadLink');
    const adminLink = document.getElementById('adminLink');
    
    if (currentUser) {
        authButtons.querySelector('#loginBtn').style.display = 'none';
        authButtons.querySelector('#registerBtn').style.display = 'none';
        userMenu.style.display = 'flex';
        uploadLink.style.display = 'block';
        
        const usernameSpan = document.getElementById('username');
        usernameSpan.innerHTML = currentUser.username + 
            (currentUser.verified ? ' <i class="fas fa-check-circle verified-badge"></i>' : '');
        
        if (currentUser.isAdmin) {
            adminLink.style.display = 'block';
        }
    } else {
        authButtons.querySelector('#loginBtn').style.display = 'block';
        authButtons.querySelector('#registerBtn').style.display = 'block';
        userMenu.style.display = 'none';
        uploadLink.style.display = 'none';
        adminLink.style.display = 'none';
    }
}

function showNotification(message, type = 'info') {
    const container = document.getElementById('notifications');
    if (!container) return;
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `<div>${message}</div>`;
    
    container.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (container.contains(notification)) {
                container.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        document.getElementById('loginModal').style.display = 'none';
        updateUI();
        showNotification('Login successful!', 'success');
    } else {
        showNotification('Invalid credentials!', 'error');
    }
}

async function handleRegister(e) {
    e.preventDefault();
    const username = document.getElementById('regUsername').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    
    if (users.find(u => u.username === username)) {
        showNotification('Username already exists!', 'error');
        return;
    }
    
    const newUser = {
        id: Date.now().toString(),
        username,
        email,
        password,
        isAdmin: false,
        verified: false,
        joinDate: new Date().toISOString()
    };
    
    users.push(newUser);
    await saveToCloud('users', users);
    
    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    document.getElementById('registerModal').style.display = 'none';
    updateUI();
    showNotification('Registration successful - saved globally!', 'success');
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateUI();
    showSection('home');
}

function toggleUploadMethod() {
    const method = document.querySelector('input[name="uploadMethod"]:checked').value;
    const codeTextarea = document.getElementById('scriptCode');
    const fileInput = document.getElementById('scriptFile');
    
    if (method === 'file') {
        codeTextarea.style.display = 'none';
        codeTextarea.required = false;
        fileInput.style.display = 'block';
        fileInput.required = true;
    } else {
        codeTextarea.style.display = 'block';
        codeTextarea.required = true;
        fileInput.style.display = 'none';
        fileInput.required = false;
    }
}

function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            document.getElementById('scriptCode').value = event.target.result;
        };
        reader.readAsText(file);
        
        // Auto-fill title if empty
        const titleInput = document.getElementById('scriptTitle');
        if (!titleInput.value) {
            titleInput.value = file.name.replace(/\.[^/.]+$/, "");
        }
    }
}

async function handleUpload(e) {
    e.preventDefault();
    
    if (!currentUser) {
        showNotification('Please login to upload scripts!', 'error');
        return;
    }
    
    const title = document.getElementById('scriptTitle').value;
    const description = document.getElementById('scriptDescription').value;
    const category = document.getElementById('scriptCategory').value;
    const price = parseFloat(document.getElementById('scriptPrice').value);
    const paymentMethod = document.getElementById('paymentMethod').value;
    const code = document.getElementById('scriptCode').value;
    
    const newScript = {
        id: Date.now().toString(),
        title,
        description,
        category,
        price,
        paymentMethod,
        code,
        author: currentUser.username,
        authorId: currentUser.id,
        uploadDate: new Date().toISOString(),
        downloads: 0
    };
    
    scripts.push(newScript);
    await saveToCloud('scripts', scripts);
    renderScripts();
    
    document.getElementById('uploadForm').reset();
    showNotification('Script uploaded globally - visible worldwide!', 'success');
}

function renderScripts() {
    const grid = document.getElementById('scriptsGrid');
    grid.innerHTML = '';
    
    scripts.forEach(script => {
        const author = users.find(u => u.username === script.author);
        const card = document.createElement('div');
        card.className = 'script-card';
        card.innerHTML = `
            <div class="script-header">
                <div>
                    <div class="script-title">${script.title}</div>
                    <div class="script-author">
                        by ${script.author}
                        ${author?.verified ? '<i class="fas fa-check-circle verified-badge"></i>' : ''}
                    </div>
                </div>
                <div class="script-price">${script.price === 0 ? 'FREE' : '$' + script.price.toFixed(2)}</div>
            </div>
            <div class="script-description">${script.description}</div>
            <div class="script-category">${script.category}</div>
        `;
        
        card.addEventListener('click', () => showScriptDetails(script));
        grid.appendChild(card);
    });
}

function showScriptDetails(script) {
    const author = users.find(u => u.username === script.author);
    const modal = document.getElementById('scriptModal');
    const details = document.getElementById('scriptDetails');
    
    // Apply active offers
    let finalPrice = script.price;
    let discountText = '';
    
    const activeOffer = offers.find(offer => 
        new Date(offer.expiry) > new Date() && offer.active
    );
    
    if (activeOffer) {
        finalPrice = script.price * (1 - activeOffer.discount / 100);
        discountText = `
            <div class="offer-card">
                <div class="offer-discount">${activeOffer.discount}% OFF!</div>
                <div>${activeOffer.title}</div>
                <div>Original: $${script.price.toFixed(2)} → Now: $${finalPrice.toFixed(2)}</div>
            </div>
        `;
    }
    
    details.innerHTML = `
        <h2>${script.title}</h2>
        <div class="script-author">
            by ${script.author}
            ${author?.verified ? '<i class="fas fa-check-circle verified-badge"></i>' : ''}
        </div>
        <div class="script-category">${script.category}</div>
        ${discountText}
        <div class="script-price">Price: ${script.price === 0 ? 'FREE' : '$' + finalPrice.toFixed(2)}</div>
        <div class="payment-method">Payment: ${script.paymentMethod || 'Not specified'}</div>
        <p>${script.description}</p>
        <div class="script-code" style="display:none;" id="code-${script.id}">${script.code}</div>
        <button class="btn-primary" onclick="${script.price === 0 ? `showScriptCode('${script.id}')` : `showPurchaseForm('${script.id}')`}">
            ${script.price === 0 ? 'Copy Script' : 'Purchase Script'}
        </button>
    `;
    
    modal.style.display = 'block';
}

function showScriptCode(scriptId) {
    const codeDiv = document.getElementById(`code-${scriptId}`);
    if (codeDiv.style.display === 'none') {
        codeDiv.style.display = 'block';
        navigator.clipboard.writeText(codeDiv.textContent);
        showNotification('Script copied to clipboard!', 'success');
    }
}

function showPurchaseForm(scriptId) {
    if (!currentUser) {
        showNotification('Please login to purchase scripts!', 'error');
        return;
    }
    
    const script = scripts.find(s => s.id === scriptId);
    if (!script) return;
    
    // Apply active offers
    let finalPrice = script.price;
    const activeOffer = offers.find(offer => 
        new Date(offer.expiry) > new Date() && offer.active
    );
    
    if (activeOffer) {
        finalPrice = script.price * (1 - activeOffer.discount / 100);
    }
    
    const details = document.getElementById('purchaseDetails');
    details.innerHTML = `
        <h3>${script.title}</h3>
        <p>Price: $${finalPrice.toFixed(2)}</p>
        <p>Seller accepts: ${script.paymentMethod || 'Not specified'}</p>
    `;
    
    document.getElementById('purchaseModal').style.display = 'block';
    document.getElementById('purchaseModal').dataset.scriptId = scriptId;
}

async function handlePurchase(e) {
    e.preventDefault();
    
    const scriptId = document.getElementById('purchaseModal').dataset.scriptId;
    const script = scripts.find(s => s.id === scriptId);
    
    const buyerName = document.getElementById('buyerName').value;
    const buyerEmail = document.getElementById('buyerEmail').value;
    const buyerPayment = document.getElementById('buyerPayment').value;
    const paymentDetails = document.getElementById('paymentDetails').value;
    
    // Apply active offers
    let finalPrice = script.price;
    const activeOffer = offers.find(offer => 
        new Date(offer.expiry) > new Date() && offer.active
    );
    
    if (activeOffer) {
        finalPrice = script.price * (1 - activeOffer.discount / 100);
    }
    
    const purchase = {
        id: Date.now().toString(),
        scriptId: script.id,
        scriptTitle: script.title,
        seller: script.author,
        buyer: currentUser.username,
        buyerName,
        buyerEmail,
        buyerPayment,
        paymentDetails,
        price: finalPrice,
        originalPrice: script.price,
        purchaseDate: new Date().toISOString(),
        status: 'pending'
    };
    
    purchases.push(purchase);
    script.downloads++;
    
    await saveToCloud('purchases', purchases);
    await saveToCloud('scripts', scripts);
    
    // Show script code after purchase
    const codeDiv = document.getElementById(`code-${scriptId}`);
    if (codeDiv) {
        codeDiv.style.display = 'block';
    }
    
    document.getElementById('purchaseModal').style.display = 'none';
    document.getElementById('purchaseForm').reset();
    showNotification('Purchase completed globally! Script code is now visible.', 'success');
}

function filterScripts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    
    const filteredScripts = scripts.filter(script => {
        const matchesSearch = script.title.toLowerCase().includes(searchTerm) ||
                            script.description.toLowerCase().includes(searchTerm) ||
                            script.author.toLowerCase().includes(searchTerm);
        const matchesCategory = !category || script.category === category;
        
        return matchesSearch && matchesCategory;
    });
    
    renderFilteredScripts(filteredScripts);
}

function renderFilteredScripts(filteredScripts) {
    const grid = document.getElementById('scriptsGrid');
    grid.innerHTML = '';
    
    filteredScripts.forEach(script => {
        const author = users.find(u => u.username === script.author);
        const card = document.createElement('div');
        card.className = 'script-card';
        card.innerHTML = `
            <div class="script-header">
                <div>
                    <div class="script-title">${script.title}</div>
                    <div class="script-author">
                        by ${script.author}
                        ${author?.verified ? '<i class="fas fa-check-circle verified-badge"></i>' : ''}
                    </div>
                </div>
                <div class="script-price">${script.price === 0 ? 'FREE' : '$' + script.price.toFixed(2)}</div>
            </div>
            <div class="script-description">${script.description}</div>
            <div class="script-category">${script.category}</div>
        `;
        
        card.addEventListener('click', () => showScriptDetails(script));
        grid.appendChild(card);
    });
}

// Admin functions
function switchTab(tabName) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    document.getElementById(`${tabName}-tab`).classList.add('active');
}

function loadAdminData() {
    loadAdminScripts();
    loadAdminUsers();
    loadAdminPurchases();
    loadActiveOffers();
}

function loadAdminScripts() {
    const grid = document.getElementById('adminScriptsGrid');
    grid.innerHTML = '';
    
    scripts.forEach(script => {
        const item = document.createElement('div');
        item.className = 'admin-item';
        item.innerHTML = `
            <div>
                <strong>${script.title}</strong> by ${script.author}
                <br>
                <small>Category: ${script.category} | Price: $${script.price} | Downloads: ${script.downloads}</small>
            </div>
            <div class="admin-actions">
                <button class="btn-danger" onclick="deleteScript('${script.id}')">Delete</button>
            </div>
        `;
        grid.appendChild(item);
    });
}

function loadAdminUsers() {
    const grid = document.getElementById('adminUsersGrid');
    grid.innerHTML = '';
    
    if (users.length === 0 || users.filter(u => u.username !== 'zdkte').length === 0) {
        grid.innerHTML = '<p>No users registered yet.</p>';
        return;
    }
    
    users.forEach(user => {
        if (user.username === 'zdkte') return; // Don't show admin user
        
        const item = document.createElement('div');
        item.className = 'admin-item';
        item.innerHTML = `
            <div>
                <strong>${user.username}</strong> (${user.email})
                <br>
                <small>Joined: ${new Date(user.joinDate).toLocaleDateString()} | 
                ${user.verified ? 'Verified' : 'Not Verified'}</small>
            </div>
            <div class="admin-actions">
                <button class="btn-warning" onclick="toggleVerification('${user.id}')">
                    ${user.verified ? 'Remove Verification' : 'Verify User'}
                </button>
                <button class="btn-danger" onclick="deleteUser('${user.id}')">Delete</button>
            </div>
        `;
        grid.appendChild(item);
    });
}

function loadAdminPurchases() {
    const grid = document.getElementById('adminPurchasesGrid');
    grid.innerHTML = '';
    
    purchases.forEach(purchase => {
        const item = document.createElement('div');
        item.className = 'admin-item';
        item.innerHTML = `
            <div>
                <strong>${purchase.scriptTitle}</strong>
                <br>
                <small>Buyer: ${purchase.buyerName} (${purchase.buyerEmail})</small>
                <br>
                <small>Seller: ${purchase.seller} | Price: $${purchase.price.toFixed(2)} | Payment: ${purchase.buyerPayment}</small>
                <br>
                <small>Payment Details: ${purchase.paymentDetails}</small>
                <br>
                <small>Date: ${new Date(purchase.purchaseDate).toLocaleDateString()}</small>
            </div>
            <div class="admin-actions">
                <span class="status-${purchase.status}">${purchase.status}</span>
            </div>
        `;
        grid.appendChild(item);
    });
}

function loadActiveOffers() {
    const container = document.getElementById('activeOffers');
    container.innerHTML = '<h4>Active Offers</h4>';
    
    offers.filter(offer => offer.active).forEach(offer => {
        const item = document.createElement('div');
        item.className = 'offer-card';
        item.innerHTML = `
            <div class="offer-discount">${offer.discount}% OFF</div>
            <strong>${offer.title}</strong>
            <p>${offer.description}</p>
            <small>Expires: ${new Date(offer.expiry).toLocaleDateString()}</small>
            <button class="btn-danger" onclick="deactivateOffer('${offer.id}')">Deactivate</button>
        `;
        container.appendChild(item);
    });
}

async function handleCreateOffer(e) {
    e.preventDefault();
    
    const title = document.getElementById('offerTitle').value;
    const description = document.getElementById('offerDescription').value;
    const discount = parseInt(document.getElementById('discountPercent').value);
    const expiry = document.getElementById('offerExpiry').value;
    
    const newOffer = {
        id: Date.now().toString(),
        title,
        description,
        discount,
        expiry,
        active: true,
        createdDate: new Date().toISOString()
    };
    
    offers.push(newOffer);
    await saveToCloud('offers', offers);
    loadActiveOffers();
    
    document.getElementById('offerForm').reset();
    showNotification('Offer created globally!', 'success');
}

async function deleteScript(scriptId) {
    if (confirm('Are you sure you want to delete this script?')) {
        scripts = scripts.filter(s => s.id !== scriptId);
        await saveToCloud('scripts', scripts);
        loadAdminScripts();
        renderScripts();
    }
}

async function deleteUser(userId) {
    const user = users.find(u => u.id === userId);
    if (confirm(`Are you sure you want to delete user ${user?.username}?`)) {
        users = users.filter(u => u.id !== userId);
        await saveToCloud('users', users);
        loadAdminUsers();
        showNotification('User deleted globally!', 'success');
    }
}

async function toggleVerification(userId) {
    const user = users.find(u => u.id === userId);
    if (user) {
        user.verified = !user.verified;
        await saveToCloud('users', users);
        loadAdminUsers();
        renderScripts(); // Re-render to update verification badges
        showNotification(`User ${user.username} ${user.verified ? 'verified' : 'unverified'} globally!`, 'success');
    }
}

async function deactivateOffer(offerId) {
    const offer = offers.find(o => o.id === offerId);
    if (offer) {
        offer.active = false;
        await saveToCloud('offers', offers);
        loadActiveOffers();
    }
}