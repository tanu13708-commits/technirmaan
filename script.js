// Language Settings
let currentLanguage = localStorage.getItem('technirmaan-lang') || 'en';

// API Base URL
const API_URL = 'http://localhost:5000/api';

function setLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('technirmaan-lang', lang);
    
    // Update button states
    document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.getElementById(lang === 'en' ? 'langEn' : 'langHi');
    if (activeBtn) activeBtn.classList.add('active');
    
    // Update all text with data-lang attributes
    document.querySelectorAll('[data-lang-en]').forEach(el => {
        const text = el.getAttribute(`data-lang-${lang}`);
        if (text) {
            if (el.tagName === 'INPUT' || el.tagName === 'BUTTON') {
                if (el.type === 'submit' || el.tagName === 'BUTTON') {
                    el.textContent = text;
                } else {
                    el.placeholder = text;
                }
            } else {
                el.textContent = text;
            }
        }
    });
    
    // Update placeholders with data-placeholder attributes
    document.querySelectorAll('[data-placeholder-en]').forEach(el => {
        const placeholder = el.getAttribute(`data-placeholder-${lang}`);
        if (placeholder) {
            el.placeholder = placeholder;
        }
    });
    
    // Reinitialize dashboard if it exists to update navigation
    if (typeof initDashboard === 'function' && document.getElementById('navMenu')) {
        initDashboard();
    }
}

// Language translations object
const translations = {
    en: {
        dashboard: 'Dashboard',
        myProjects: 'My Projects',
        governmentTenders: 'Government Tenders',
        messages: 'Messages',
        profile: 'Profile',
        logout: 'Logout',
        findProfessionals: 'Find Professionals',
        shopping: '🛒 Shopping',
        costEstimator: 'AI Cost Estimator',
        myMaterials: 'My Materials',
        orders: 'Orders',
        activeProjects: 'Active Projects',
        pendingBids: 'Pending Bids',
        contractorContacts: 'Contractor Contacts',
        totalSpent: 'Total Spent',
        listedProducts: 'Listed Products',
        activeOrders: 'Active Orders',
        thisMonth: 'This Month',
        avgRating: 'Average Rating',
        profileViews: 'Profile Views',
        earnings: 'Earnings'
    },
    hi: {
        dashboard: 'डैशबोर्ड',
        myProjects: 'मेरे प्रोजेक्ट्स',
        governmentTenders: 'सरकारी टेंडर',
        messages: 'संदेश',
        profile: 'प्रोफाइल',
        logout: 'लॉगआउट',
        findProfessionals: 'पेशेवर खोजें',
        shopping: '🛒 खरीदारी',
        costEstimator: 'AI लागत अनुमानक',
        myMaterials: 'मेरी सामग्री',
        orders: 'ऑर्डर',
        activeProjects: 'सक्रिय प्रोजेक्ट्स',
        pendingBids: 'लंबित बोलियाँ',
        contractorContacts: 'ठेकेदार संपर्क',
        totalSpent: 'कुल खर्च',
        listedProducts: 'सूचीबद्ध उत्पाद',
        activeOrders: 'सक्रिय ऑर्डर',
        thisMonth: 'इस महीने',
        avgRating: 'औसत रेटिंग',
        profileViews: 'प्रोफाइल व्यूज',
        earnings: 'कमाई'
    }
};

function t(key) {
    return translations[currentLanguage][key] || translations['en'][key] || key;
}

// Initialize language on page load
document.addEventListener('DOMContentLoaded', function() {
    setLanguage(currentLanguage);
});

// Sample Data
let users = [];
let contractors = [
    { id: 1, name: 'Raj Kumar', category: 'contractor', rating: 4.8, image: 'https://images.unsplash.com/photo-1506803682981-6e718a9dd3ee?w=200&h=200&fit=crop&crop=face', bio: 'Experienced general contractor with 10+ years', verified: true, msme: true, msmeNumber: 'UDYAM-UR-2023-00001' },
    { id: 2, name: 'Priya Singh', category: 'architect', rating: 4.9, image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=200&h=200&fit=crop&crop=face', bio: 'Modern architecture designs', verified: true, msme: false },
    { id: 3, name: 'Arun Patel', category: 'civil-engineer', rating: 4.7, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face', bio: 'Structural design expert', verified: true, msme: true, msmeNumber: 'UDYAM-UR-2023-00002' },
    { id: 4, name: 'Ananya Sharma', category: 'interior-designer', rating: 4.9, image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&h=200&fit=crop&crop=face', bio: 'Creative interior solutions', verified: true, msme: false },
    { id: 5, name: 'Vikram Reddy', category: 'painter', rating: 4.6, image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face', bio: 'Professional painting services', verified: false, msme: false },
    { id: 6, name: 'Deepak Nair', category: 'plumber', rating: 4.8, image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=200&h=200&fit=crop&crop=face', bio: 'Plumbing and installation', verified: true, msme: true, msmeNumber: 'UDYAM-UR-2023-00003' },
];

let governmentTenders = [
    {
        id: 1,
        title: 'Construction of New Highway Section',
        department: 'Ministry of Road Transport & Highways',
        budget: 50000000,
        description: 'Development and construction of a 50 km highway section with modern infrastructure',
        deadline: '2025-01-15',
        msmeEligible: true,
        requirements: ['GST Registration', 'Valid PAN', 'Professional License', 'Insurance Certificate'],
        status: 'active'
    },
    {
        id: 2,
        title: 'Government Office Complex - Interior Design',
        department: 'Ministry of Public Works',
        budget: 5000000,
        description: 'Interior design and renovation of government office building',
        deadline: '2025-01-20',
        msmeEligible: true,
        requirements: ['Portfolio of past projects', 'Design team credentials', 'GST Certificate'],
        status: 'active'
    },
    {
        id: 3,
        title: 'Electrical Infrastructure Upgrade',
        department: 'National Power Grid',
        budget: 75000000,
        description: 'Installation and upgrade of electrical systems across multiple locations',
        deadline: '2025-02-10',
        msmeEligible: false,
        requirements: ['NSIC/MSME Registration (for MSME)', 'Technical Team', 'Experience Certificate'],
        status: 'active'
    },
    {
        id: 4,
        title: 'Water Supply Project',
        department: 'Ministry of Jal Shakti',
        budget: 25000000,
        description: 'Construction of water supply infrastructure in rural areas',
        deadline: '2025-01-25',
        msmeEligible: true,
        requirements: ['MSME Registration preferred', 'Technical Expertise', 'Labour Availability'],
        status: 'active'
    }
];

let verificationQueue = [
    { id: 101, name: 'Rohit Sharma', category: 'contractor', email: 'rohit@email.com', status: 'pending', dateApplied: '2025-01-05', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop&crop=face' },
    { id: 102, name: 'Kavitha Menon', category: 'architect', email: 'kavitha@email.com', status: 'pending', dateApplied: '2025-01-06', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face' },
    { id: 103, name: 'Suresh Iyer', category: 'civil-engineer', email: 'suresh@email.com', status: 'verified', dateApplied: '2025-01-01', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop&crop=face' },
];

let msmeApplications = [
    { id: 201, name: 'Raj Kumar', msmeNumber: 'UDYAM-UR-2023-00001', businessType: 'manufacturing', turnover: 5000000, status: 'verified', dateApplied: '2025-01-02' },
    { id: 202, name: 'Arun Patel', msmeNumber: 'UDYAM-UR-2023-00002', businessType: 'service', turnover: 3000000, status: 'pending', dateApplied: '2025-01-08' },
];

// Vendor Materials Data
let vendors = [
    {
        id: 1,
        name: 'Sharma Building Materials',
        image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=200&h=200&fit=crop',
        rating: 4.7,
        location: 'Delhi',
        verified: true,
        msme: true
    },
    {
        id: 2,
        name: 'Patel Steel & Iron',
        image: 'https://images.unsplash.com/photo-1567361808960-dec9cb578182?w=200&h=200&fit=crop',
        rating: 4.5,
        location: 'Mumbai',
        verified: true,
        msme: true
    },
    {
        id: 3,
        name: 'Gupta Cement Depot',
        image: 'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=200&h=200&fit=crop',
        rating: 4.8,
        location: 'Noida',
        verified: true,
        msme: false
    },
    {
        id: 4,
        name: 'Singh Tiles & Sanitary',
        image: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=200&h=200&fit=crop',
        rating: 4.6,
        location: 'Gurgaon',
        verified: true,
        msme: true
    },
    {
        id: 5,
        name: 'Kumar Paints House',
        image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=200&h=200&fit=crop',
        rating: 4.4,
        location: 'Delhi',
        verified: false,
        msme: false
    }
];

let materials = [
    // Cement
    { id: 1, vendorId: 1, name: 'UltraTech Cement (50kg)', category: 'cement', price: 380, unit: 'bag', stock: 500, image: 'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=100&h=100&fit=crop' },
    { id: 2, vendorId: 3, name: 'UltraTech Cement (50kg)', category: 'cement', price: 365, unit: 'bag', stock: 800, image: 'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=100&h=100&fit=crop' },
    { id: 3, vendorId: 1, name: 'ACC Cement (50kg)', category: 'cement', price: 370, unit: 'bag', stock: 350, image: 'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=100&h=100&fit=crop' },
    { id: 4, vendorId: 3, name: 'ACC Cement (50kg)', category: 'cement', price: 360, unit: 'bag', stock: 600, image: 'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=100&h=100&fit=crop' },
    { id: 5, vendorId: 1, name: 'Ambuja Cement (50kg)', category: 'cement', price: 375, unit: 'bag', stock: 400, image: 'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=100&h=100&fit=crop' },
    
    // Steel
    { id: 6, vendorId: 2, name: 'TATA TMT 500D (12mm)', category: 'steel', price: 65, unit: 'kg', stock: 5000, image: 'https://images.unsplash.com/photo-1567361808960-dec9cb578182?w=100&h=100&fit=crop' },
    { id: 7, vendorId: 2, name: 'TATA TMT 500D (16mm)', category: 'steel', price: 64, unit: 'kg', stock: 4000, image: 'https://images.unsplash.com/photo-1567361808960-dec9cb578182?w=100&h=100&fit=crop' },
    { id: 8, vendorId: 1, name: 'Jindal TMT (12mm)', category: 'steel', price: 62, unit: 'kg', stock: 3000, image: 'https://images.unsplash.com/photo-1567361808960-dec9cb578182?w=100&h=100&fit=crop' },
    { id: 9, vendorId: 2, name: 'SAIL TMT (10mm)', category: 'steel', price: 60, unit: 'kg', stock: 2500, image: 'https://images.unsplash.com/photo-1567361808960-dec9cb578182?w=100&h=100&fit=crop' },
    
    // Bricks
    { id: 10, vendorId: 1, name: 'Red Clay Bricks (1st Class)', category: 'bricks', price: 8, unit: 'piece', stock: 50000, image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=100&h=100&fit=crop' },
    { id: 11, vendorId: 3, name: 'Red Clay Bricks (1st Class)', category: 'bricks', price: 7.5, unit: 'piece', stock: 80000, image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=100&h=100&fit=crop' },
    { id: 12, vendorId: 1, name: 'Fly Ash Bricks', category: 'bricks', price: 6, unit: 'piece', stock: 60000, image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=100&h=100&fit=crop' },
    { id: 13, vendorId: 3, name: 'AAC Blocks (600x200x200mm)', category: 'bricks', price: 55, unit: 'piece', stock: 10000, image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=100&h=100&fit=crop' },
    
    // Sand & Aggregate
    { id: 14, vendorId: 1, name: 'River Sand (Fine)', category: 'sand', price: 2800, unit: 'cubic ft', stock: 1000, image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=100&h=100&fit=crop' },
    { id: 15, vendorId: 3, name: 'River Sand (Fine)', category: 'sand', price: 2600, unit: 'cubic ft', stock: 1500, image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=100&h=100&fit=crop' },
    { id: 16, vendorId: 1, name: 'Crushed Stone (20mm)', category: 'sand', price: 1800, unit: 'cubic ft', stock: 800, image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=100&h=100&fit=crop' },
    
    // Tiles
    { id: 17, vendorId: 4, name: 'Kajaria Floor Tiles (2x2)', category: 'tiles', price: 45, unit: 'sq ft', stock: 5000, image: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=100&h=100&fit=crop' },
    { id: 18, vendorId: 4, name: 'Somany Wall Tiles (1x1)', category: 'tiles', price: 38, unit: 'sq ft', stock: 4000, image: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=100&h=100&fit=crop' },
    { id: 19, vendorId: 4, name: 'Johnson Vitrified Tiles', category: 'tiles', price: 65, unit: 'sq ft', stock: 3000, image: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=100&h=100&fit=crop' },
    
    // Paints
    { id: 20, vendorId: 5, name: 'Asian Paints Tractor Emulsion (20L)', category: 'paint', price: 2800, unit: 'bucket', stock: 200, image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=100&h=100&fit=crop' },
    { id: 21, vendorId: 5, name: 'Asian Paints Apex (20L)', category: 'paint', price: 4500, unit: 'bucket', stock: 150, image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=100&h=100&fit=crop' },
    { id: 22, vendorId: 5, name: 'Berger WeatherCoat (20L)', category: 'paint', price: 3200, unit: 'bucket', stock: 100, image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=100&h=100&fit=crop' },
    { id: 23, vendorId: 5, name: 'Nerolac Primer (20L)', category: 'paint', price: 1800, unit: 'bucket', stock: 180, image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=100&h=100&fit=crop' },
    
    // Plumbing
    { id: 24, vendorId: 4, name: 'CPVC Pipes (1 inch)', category: 'plumbing', price: 85, unit: 'ft', stock: 2000, image: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=100&h=100&fit=crop' },
    { id: 25, vendorId: 4, name: 'PVC Pipes (4 inch)', category: 'plumbing', price: 120, unit: 'ft', stock: 1500, image: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=100&h=100&fit=crop' },
    { id: 26, vendorId: 4, name: 'Jaguar CP Fittings Set', category: 'plumbing', price: 4500, unit: 'set', stock: 50, image: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=100&h=100&fit=crop' },
    
    // Electrical
    { id: 27, vendorId: 1, name: 'Havells Wire (2.5 sq mm)', category: 'electrical', price: 2200, unit: 'bundle', stock: 300, image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=100&h=100&fit=crop' },
    { id: 28, vendorId: 1, name: 'Polycab Wire (4 sq mm)', category: 'electrical', price: 3500, unit: 'bundle', stock: 250, image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=100&h=100&fit=crop' },
    { id: 29, vendorId: 1, name: 'Anchor Switches (Pack of 10)', category: 'electrical', price: 450, unit: 'pack', stock: 500, image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=100&h=100&fit=crop' },
];

let currentUser = null;
let conversations = [];
let currentConversation = null;
let selectedProfileId = null;

// Navigation Functions
function goToAuth() {
    document.getElementById('splashScreen').classList.add('hidden');
    document.getElementById('authContainer').classList.remove('hidden');
}

function switchToSignup() {
    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('signupForm').classList.remove('hidden');
}

function switchToLogin() {
    document.getElementById('signupForm').classList.add('hidden');
    document.getElementById('loginForm').classList.remove('hidden');
}

function showSection(sectionId, event) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.add('hidden');
    });
    // Remove active class from all nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    // Show selected section
    document.getElementById(sectionId).classList.remove('hidden');
    // Add active class to clicked link if available
    if (event && event.target) event.target.classList.add('active');

    // Load specific section data
    if (sectionId === 'government-contracts') {
        loadGovernmentTenders();
    } else if (sectionId === 'contractors-list') {
        loadContractors();
    }
}

// Authentication
async function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const userType = document.getElementById('userType').value;
    
    try {
        // Show loading state
        const submitBtn = event.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Logging in...';
        submitBtn.disabled = true;

        const response = await TechNirmaanAPI.Auth.login(email, password, userType);
        
        if (response.success) {
            currentUser = response.user;
            localStorage.setItem('currentUser', JSON.stringify(response.user));
            localStorage.setItem('authToken', response.token);
            
            if (response.user.role === 'admin') {
                localStorage.setItem('adminAuth', 'true');
                window.location.href = 'admin.html';
            } else {
                localStorage.setItem('clientAuth', 'true');
                window.location.href = 'dashboard.html';
            }
        }
    } catch (error) {
        alert(error.message || 'Login failed. Please check your credentials.');
        const submitBtn = event.target.querySelector('button[type="submit"]');
        submitBtn.textContent = currentLanguage === 'hi' ? 'लॉगिन करें' : 'Login';
        submitBtn.disabled = false;
    }
}

async function handleSignup(event) {
    event.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const category = document.getElementById('userCategory').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }

    // Get MSME data if provided
    const isMSME = document.getElementById('isMSME')?.checked;
    const msmeNumber = document.getElementById('msmeNumber')?.value;
    const msmeCategory = document.getElementById('msmeCategory')?.value;

    try {
        const submitBtn = event.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Creating account...';
        submitBtn.disabled = true;

        const userData = {
            name,
            email,
            password,
            category
        };

        if (isMSME && msmeNumber) {
            userData.msmeNumber = msmeNumber;
            userData.msmeCategory = msmeCategory;
        }

        const response = await TechNirmaanAPI.Auth.register(userData);
        
        if (response.success) {
            currentUser = response.user;
            alert('Account created successfully! Your profile is pending verification.');
            localStorage.setItem('clientAuth', 'true');
            window.location.href = 'dashboard.html';
        }
    } catch (error) {
        alert(error.message || 'Registration failed. Please try again.');
        const submitBtn = event.target.querySelector('button[type="submit"]');
        submitBtn.textContent = currentLanguage === 'hi' ? 'साइन अप करें' : 'Sign Up';
        submitBtn.disabled = false;
    }
}

function logout() {
    TechNirmaanAPI.Auth.logout();
}

// Dashboard
async function loadDashboard() {
    currentUser = TechNirmaanAPI.getCurrentUser();
    if (!currentUser) {
        window.location.href = 'main.html';
        return;
    }
    
    document.getElementById('profileName').textContent = currentUser.name;
    document.getElementById('editName').value = currentUser.name;
    document.getElementById('editEmail').value = currentUser.email;
    
    // Show MSME status
    const msmeStatus = document.getElementById('msmeStatus');
    if (msmeStatus && currentUser.msme?.registered) {
        msmeStatus.innerHTML = '<span class="msme-badge">✓ MSME Verified</span>';
    }
    
    await loadContractors();
    await loadConversations();
}

async function loadContractors() {
    const list = document.getElementById('contractorsList');
    if (!list) return;
    
    try {
        const response = await TechNirmaanAPI.Users.getContractors();
        const contractors = response.contractors || [];
        
        if (contractors.length === 0) {
            list.innerHTML = '<p>No professionals found.</p>';
            return;
        }
        
        list.innerHTML = contractors.map(contractor => `
            <div class="contractor-card">
                <img src="${contractor.image || 'https://via.placeholder.com/150'}" alt="${contractor.name}" class="contractor-image">
                <div class="contractor-info">
                    <div class="contractor-name">
                        ${contractor.name}
                        ${contractor.verified ? '<span class="msme-verify-icon">✓</span>' : ''}
                        ${contractor.msme?.registered && contractor.msme?.status === 'verified' ? '<span class="msme-badge">MSME</span>' : ''}
                    </div>
                    <div class="contractor-category">${formatCategory(contractor.category)}</div>
                    <div class="contractor-rating">★ ${contractor.rating || 0}</div>
                    <div class="contractor-bio">${contractor.bio || 'No bio available'}</div>
                    <div class="contractor-actions">
                        <button class="btn-view-profile" onclick="viewProfile('${contractor._id}')">View Profile</button>
                        <button class="btn-contact" onclick="startChat('${contractor._id}', '${contractor.name}')">Contact</button>
                    </div>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading contractors:', error);
        list.innerHTML = '<p>Error loading professionals. Please try again.</p>';
    }
}

function formatCategory(category) {
    if (!category) return '';
    return category.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

async function viewProfile(contractorId) {
    try {
        const response = await TechNirmaanAPI.Users.getProfile(contractorId);
        const contractor = response.user;
        const reviews = response.reviews || [];
        
        let reviewText = '';
        if (reviews.length > 0) {
            reviewText = '\n\nRecent Reviews:\n' + reviews.slice(0, 3).map(r => 
                `★${r.rating} - "${r.comment}" - ${r.reviewerId?.name || 'Anonymous'}`
            ).join('\n');
        }
        
        alert(`Profile: ${contractor.name}\n\nCategory: ${formatCategory(contractor.category)}\nRating: ${contractor.rating || 0} (${contractor.reviewCount || 0} reviews)\nLocation: ${contractor.location || 'Not specified'}\nExperience: ${contractor.experience || 0} years\n\n${contractor.bio || 'No bio available'}\n\nMSME Registered: ${contractor.msme?.registered ? 'Yes' : 'No'}${reviewText}`);
    } catch (error) {
        alert('Error loading profile. Please try again.');
    }
}

// Government Tenders
async function loadGovernmentTenders() {
    const container = document.getElementById('governmentTenders');
    if (!container) return;
    
    try {
        const response = await TechNirmaanAPI.Tenders.getAll();
        const tenders = response.tenders || [];
        
        currentUser = TechNirmaanAPI.getCurrentUser();
        
        container.innerHTML = tenders.map(tender => {
            const isEligible = (currentUser && currentUser.msme?.registered) || !tender.msmeEligible;
            const daysLeft = Math.ceil((new Date(tender.deadline) - new Date()) / (1000 * 60 * 60 * 24));
            
            return `
                <div class="tender-card">
                    <div class="tender-header">
                        <div>
                            <div class="tender-title">${tender.title}</div>
                            <div class="tender-department">📌 ${tender.department}</div>
                        </div>
                        <div class="tender-deadline">${daysLeft > 0 ? daysLeft + ' days left' : 'Expired'}</div>
                    </div>
                    <div class="tender-budget">₹${(tender.budget / 100000).toFixed(2)} Lakhs</div>
                    <div class="tender-description">${tender.description}</div>
                    ${tender.msmeEligible ? '<div class="msme-eligible">🏆 MSME Eligible - Special Benefits Available</div>' : ''}
                    <div class="tender-requirements">
                        <h4>Requirements:</h4>
                        <ul>
                            ${(tender.requirements || []).map(req => `<li>${req}</li>`).join('')}
                        </ul>
                    </div>
                    <div class="tender-actions">
                        <button class="btn-apply" onclick="applyForTender('${tender._id}')" ${!isEligible || daysLeft <= 0 ? 'disabled' : ''}>
                            ${!isEligible ? 'MSME Only' : daysLeft <= 0 ? 'Expired' : 'Apply Now'}
                        </button>
                        <button class="btn-details" onclick="viewTenderDetails('${tender._id}')">Details</button>
                    </div>
                </div>
            `;
        }).join('');
        
        if (tenders.length === 0) {
            container.innerHTML = '<p>No active tenders available at the moment.</p>';
        }
    } catch (error) {
        console.error('Error loading tenders:', error);
        container.innerHTML = '<p>Error loading tenders. Please try again.</p>';
    }
}

async function applyForTender(tenderId) {
    currentUser = TechNirmaanAPI.getCurrentUser();
    if (!currentUser) {
        alert('Please login to apply for tenders.');
        return;
    }
    
    if (!currentUser.verified) {
        alert('Please complete your profile verification first to apply for tenders.');
        return;
    }
    
    const bidAmount = prompt('Enter your bid amount (in ₹):');
    if (!bidAmount) return;
    
    const proposal = prompt('Enter a brief proposal (optional):');
    
    try {
        await TechNirmaanAPI.Tenders.apply(tenderId, {
            bidAmount: parseFloat(bidAmount),
            proposal: proposal || ''
        });
        alert('Successfully applied for tender! You will receive updates via email.');
    } catch (error) {
        alert(error.message || 'Failed to apply. Please try again.');
    }
}

async function viewTenderDetails(tenderId) {
    try {
        const response = await TechNirmaanAPI.Tenders.get(tenderId);
        const tender = response.tender;
        alert(`Tender Details:\n\n${tender.title}\n\nDepartment: ${tender.department}\nBudget: ₹${tender.budget.toLocaleString()}\nDeadline: ${new Date(tender.deadline).toLocaleDateString()}\n\nDescription:\n${tender.description}`);
    } catch (error) {
        alert('Error loading tender details.');
    }
}

// Filters
async function applyFilters() {
    const searchTerm = document.getElementById('searchInput')?.value || '';
    const categoryFilter = document.getElementById('categoryFilter')?.value || '';
    const ratingFilter = document.getElementById('ratingFilter')?.value || '';
    const msmeOnly = document.getElementById('msmeFilterCheckbox')?.checked || false;

    try {
        const params = {};
        if (searchTerm) params.search = searchTerm;
        if (categoryFilter) params.category = categoryFilter;
        if (ratingFilter) params.rating = ratingFilter;
        if (msmeOnly) params.msmeOnly = 'true';
        
        const response = await TechNirmaanAPI.Users.getContractors(params);
        const filtered = response.contractors || [];

        const list = document.getElementById('contractorsList');
        if (filtered.length === 0) {
            list.innerHTML = '<p>No professionals found matching your criteria.</p>';
        } else {
            list.innerHTML = filtered.map(contractor => `
                <div class="contractor-card">
                    <img src="${contractor.image || 'https://via.placeholder.com/150'}" alt="${contractor.name}" class="contractor-image">
                    <div class="contractor-info">
                        <div class="contractor-name">
                            ${contractor.name}
                            ${contractor.verified ? '<span class="msme-verify-icon">✓</span>' : ''}
                            ${contractor.msme?.registered && contractor.msme?.status === 'verified' ? '<span class="msme-badge">MSME</span>' : ''}
                        </div>
                        <div class="contractor-category">${formatCategory(contractor.category)}</div>
                        <div class="contractor-rating">★ ${contractor.rating || 0}</div>
                        <div class="contractor-bio">${contractor.bio || 'No bio available'}</div>
                        <div class="contractor-actions">
                            <button class="btn-view-profile" onclick="viewProfile('${contractor._id}')">View Profile</button>
                            <button class="btn-contact" onclick="startChat('${contractor._id}', '${contractor.name}')">Contact</button>
                        </div>
                    </div>
                </div>
            `).join('');
        }
    } catch (error) {
        console.error('Error filtering contractors:', error);
    }
}

// Cost Estimator - Indian Construction Rates (2024-25)
function estimateCost() {
    const projectType = document.getElementById('projectType').value;
    const area = parseFloat(document.getElementById('projectArea').value);
    const location = document.getElementById('location') ? document.getElementById('location').value : 'tier1';
    const materials = Array.from(document.querySelectorAll('.checkbox-group input[type="checkbox"]:checked')).map(cb => cb.value);

    if (!projectType || !area) {
        alert('Please fill in all required fields');
        return;
    }

    // Base rates per sq ft in INR (realistic Indian construction costs 2024-25)
    let baseRatePerSqFt = 0;
    let projectTypeName = '';
    
    switch(projectType) {
        case 'residential':
            baseRatePerSqFt = 1800; // ₹1800-2500/sqft for standard residential
            projectTypeName = 'Residential Building';
            break;
        case 'commercial':
            baseRatePerSqFt = 2500; // ₹2500-3500/sqft for commercial
            projectTypeName = 'Commercial Building';
            break;
        case 'industrial':
            baseRatePerSqFt = 1400; // ₹1400-2000/sqft for industrial sheds
            projectTypeName = 'Industrial Structure';
            break;
        case 'renovation':
            baseRatePerSqFt = 800; // ₹800-1200/sqft for renovation
            projectTypeName = 'Renovation/Repair';
            break;
        case 'infrastructure':
            baseRatePerSqFt = 3000; // ₹3000+/sqft for infrastructure
            projectTypeName = 'Infrastructure';
            break;
        default:
            baseRatePerSqFt = 1800;
            projectTypeName = 'Construction';
    }

    // Location multiplier
    let locationMultiplier = 1.0;
    let locationName = '';
    switch(location) {
        case 'metro':
            locationMultiplier = 1.4; // Delhi, Mumbai, Bangalore +40%
            locationName = 'Metro City';
            break;
        case 'tier1':
            locationMultiplier = 1.2; // Pune, Hyderabad, Chennai +20%
            locationName = 'Tier 1 City';
            break;
        case 'tier2':
            locationMultiplier = 1.0; // Jaipur, Lucknow etc
            locationName = 'Tier 2 City';
            break;
        case 'rural':
            locationMultiplier = 0.8; // Rural -20%
            locationName = 'Rural Area';
            break;
        default:
            locationMultiplier = 1.0;
            locationName = 'Standard';
    }

    // Materials cost breakdown per sq ft
    let materialsCostPerSqFt = 0;
    let materialBreakdown = [];
    
    materials.forEach(mat => {
        switch(mat) {
            case 'concrete':
                materialsCostPerSqFt += 450;
                materialBreakdown.push({ name: 'Concrete & Cement', cost: 450 * area });
                break;
            case 'steel':
                materialsCostPerSqFt += 380;
                materialBreakdown.push({ name: 'Steel & Reinforcement', cost: 380 * area });
                break;
            case 'brick':
                materialsCostPerSqFt += 180;
                materialBreakdown.push({ name: 'Bricks & Blocks', cost: 180 * area });
                break;
            case 'wood':
                materialsCostPerSqFt += 250;
                materialBreakdown.push({ name: 'Wood & Timber', cost: 250 * area });
                break;
            case 'electrical':
                materialsCostPerSqFt += 200;
                materialBreakdown.push({ name: 'Electrical Systems', cost: 200 * area });
                break;
            case 'plumbing':
                materialsCostPerSqFt += 180;
                materialBreakdown.push({ name: 'Plumbing Systems', cost: 180 * area });
                break;
            case 'hvac':
                materialsCostPerSqFt += 350;
                materialBreakdown.push({ name: 'HVAC & AC', cost: 350 * area });
                break;
            case 'finishing':
                materialsCostPerSqFt += 280;
                materialBreakdown.push({ name: 'Finishing & Painting', cost: 280 * area });
                break;
        }
    });

    // Calculate costs
    let baseCost = Math.round(area * baseRatePerSqFt * locationMultiplier);
    let materialsCost = Math.round(materialsCostPerSqFt * area * locationMultiplier);
    let labourCost = Math.round(baseCost * 0.30); // Labour ~30% of base
    let overheadCost = Math.round((baseCost + materialsCost) * 0.10); // 10% overhead
    let totalCost = baseCost + materialsCost + labourCost + overheadCost;

    // Format in Lakhs/Crores
    function formatIndianCurrency(amount) {
        if (amount >= 10000000) {
            return '₹' + (amount / 10000000).toFixed(2) + ' Crore';
        } else if (amount >= 100000) {
            return '₹' + (amount / 100000).toFixed(2) + ' Lakh';
        } else {
            return '₹' + amount.toLocaleString('en-IN');
        }
    }

    // Display results
    document.getElementById('totalCost').textContent = formatIndianCurrency(totalCost);
    
    // Detailed breakdown
    let breakdownHTML = `
        <div class="breakdown-item"><span>🏗️ Base Construction (${area} sq ft × ₹${Math.round(baseRatePerSqFt * locationMultiplier)}/sqft)</span><span>${formatIndianCurrency(baseCost)}</span></div>
        <div class="breakdown-item"><span>👷 Labour Charges (30%)</span><span>${formatIndianCurrency(labourCost)}</span></div>
    `;
    
    if (materialBreakdown.length > 0) {
        breakdownHTML += `<div class="breakdown-header">📦 Materials Breakdown:</div>`;
        materialBreakdown.forEach(mat => {
            breakdownHTML += `<div class="breakdown-item sub-item"><span>${mat.name}</span><span>${formatIndianCurrency(Math.round(mat.cost * locationMultiplier))}</span></div>`;
        });
    }
    
    breakdownHTML += `
        <div class="breakdown-item"><span>📋 Overhead & Miscellaneous (10%)</span><span>${formatIndianCurrency(overheadCost)}</span></div>
        <div class="breakdown-divider"></div>
        <div class="breakdown-item total"><span>💰 Total Estimated Cost</span><span>${formatIndianCurrency(totalCost)}</span></div>
    `;
    
    document.getElementById('costBreakdown').innerHTML = breakdownHTML;
    
    // Additional details
    let detailsHTML = `
        <p><strong>📍 Location:</strong> ${locationName} (${locationMultiplier > 1 ? '+' : ''}${Math.round((locationMultiplier - 1) * 100)}% adjustment)</p>
        <p><strong>🏠 Project Type:</strong> ${projectTypeName}</p>
        <p><strong>📐 Total Area:</strong> ${area.toLocaleString('en-IN')} sq ft</p>
        <p><strong>💡 Per Sq Ft Cost:</strong> ₹${Math.round(totalCost / area).toLocaleString('en-IN')}/sqft</p>
        <p class="estimate-note">⚠️ This is an AI-generated estimate. Actual costs may vary by ±15% based on market conditions, material quality, and contractor rates.</p>
    `;
    
    document.getElementById('costDetails').innerHTML = detailsHTML;
    document.getElementById('estimationResult').classList.remove('hidden');
}

// Chat Functions
async function loadConversations() {
    const list = document.getElementById('conversationsList');
    if (!list) return;
    
    currentUser = TechNirmaanAPI.getCurrentUser();
    if (!currentUser || !TechNirmaanAPI.Auth.isLoggedIn()) {
        list.innerHTML = '<p>Please login to view messages.</p>';
        return;
    }

    try {
        const response = await TechNirmaanAPI.Messages.getConversations();
        conversations = response.conversations || [];
        
        if (conversations.length === 0) {
            list.innerHTML = '<p>No conversations yet. Start chatting with a professional!</p>';
            return;
        }
        
        list.innerHTML = conversations.map(conv => {
            const otherParticipant = conv.participants.find(p => p._id !== currentUser.id);
            const hasUnread = conv.lastMessage && !conv.lastMessage.read && conv.lastMessage.senderId !== currentUser.id;
            
            return `
                <div class="conversation-item ${hasUnread ? 'has-unread' : ''}" onclick="selectConversation('${conv._id}', '${otherParticipant?.name || 'Unknown'}')">
                    <div class="conversation-name">
                        ${otherParticipant?.name || 'Unknown'}
                        ${hasUnread ? '<span class="unread-badge">●</span>' : ''}
                    </div>
                    <div class="conversation-preview">${conv.lastMessage?.content || 'Start conversation...'}</div>
                </div>
            `;
        }).join('');
    } catch (error) {
        console.error('Error loading conversations:', error);
        // Fallback to demo data if API fails
        loadDemoConversations();
    }
}

function loadDemoConversations() {
    const list = document.getElementById('conversationsList');
    const userRole = currentUser?.category || 'client';
    
    // Demo conversations for offline/demo mode
    const demoConversations = [
        { id: 'demo1', name: 'Raj Kumar', preview: 'Thanks for reaching out...', unread: 2 },
        { id: 'demo2', name: 'Priya Singh', preview: 'I\'d love to discuss your project...', unread: 0 },
    ];
    
    list.innerHTML = demoConversations.map(conv => `
        <div class="conversation-item ${conv.unread > 0 ? 'has-unread' : ''}" onclick="selectDemoConversation('${conv.id}', '${conv.name}')">
            <div class="conversation-name">
                ${conv.name}
                ${conv.unread > 0 ? `<span class="unread-badge">${conv.unread}</span>` : ''}
            </div>
            <div class="conversation-preview">${conv.preview}</div>
        </div>
    `).join('');
}

function selectDemoConversation(id, name) {
    const chatWindow = document.getElementById('chatWindow');
    chatWindow.innerHTML = `
        <div style="padding: 1rem; border-bottom: 1px solid var(--border-color); margin-bottom: 1rem;">
            <h3>${name}</h3>
            <span class="chat-role-badge">🔧 Professional</span>
        </div>
        <div id="messagesContainer">
            <p style="text-align: center; color: #666;">Start the server to enable real messaging</p>
        </div>
    `;
    currentConversation = { id, name, messages: [] };
}

async function startChat(contractorId, name) {
    if (!TechNirmaanAPI.Auth.isLoggedIn()) {
        alert('Please login to start a conversation.');
        return;
    }
    
    try {
        const response = await TechNirmaanAPI.Messages.startConversation(contractorId);
        const conversation = response.conversation;
        
        // Reload conversations and select the new one
        await loadConversations();
        await selectConversation(conversation._id, name);
        showSection('chat');
    } catch (error) {
        console.error('Error starting chat:', error);
        alert('Error starting conversation. Please try again.');
    }
}

async function selectConversation(conversationId, name) {
    currentConversation = { id: conversationId, name: name };
    
    const chatWindow = document.getElementById('chatWindow');
    const chatHeader = document.getElementById('chatHeader');
    const chatHeaderName = document.getElementById('chatHeaderName');
    
    if (chatHeader) chatHeader.style.display = 'block';
    if (chatHeaderName) chatHeaderName.textContent = name;
    
    chatWindow.innerHTML = '<div id="messagesContainer"><p style="text-align: center;">Loading messages...</p></div>';
    
    try {
        const response = await TechNirmaanAPI.Messages.getMessages(conversationId);
        const messages = response.messages || [];
        
        currentUser = TechNirmaanAPI.getCurrentUser();
        
        chatWindow.innerHTML = `
            <div style="padding: 1rem; border-bottom: 1px solid var(--border-color); margin-bottom: 1rem;">
                <h3>${name}</h3>
            </div>
            <div id="messagesContainer"></div>
        `;
        
        messages.forEach(msg => {
            const isOwn = msg.senderId?._id === currentUser?.id || msg.senderId === currentUser?.id;
            addMessageToWindow(msg.content, isOwn);
        });
        
        // Scroll to bottom
        const container = document.getElementById('messagesContainer');
        if (container) container.scrollTop = container.scrollHeight;
    } catch (error) {
        console.error('Error loading messages:', error);
        chatWindow.innerHTML = '<div id="messagesContainer"><p style="text-align: center; color: red;">Error loading messages.</p></div>';
    }
}

async function sendMessage() {
    const input = document.getElementById('messageInput');
    const text = input.value.trim();

    if (!text || !currentConversation) return;

    // Show message immediately in UI
    addMessageToWindow(text, true);
    input.value = '';

    try {
        await TechNirmaanAPI.Messages.sendMessage(currentConversation.id, text);
        // Refresh conversations list
        loadConversations();
    } catch (error) {
        console.error('Error sending message:', error);
        // For demo mode, just keep the message visible
    }
}

// Client reply generator for contractors
function getClientReply(message, clientName) {
    const msg = message.toLowerCase();
    
    // If contractor asks about budget
    if (msg.includes('budget') || msg.includes('kitna') || msg.includes('cost')) {
        return `Budget flexible hai, around 20-30 lakh soch rahe hain. Aap batao kya best ho sakta hai.`;
    }
    
    // If contractor asks about location
    if (msg.includes('location') || msg.includes('kahan') || msg.includes('address') || msg.includes('site')) {
        return `Location Sector 45, Noida hai. Aap kab site visit ke liye aa sakte ho?`;
    }
    
    // If contractor asks about timeline
    if (msg.includes('time') || msg.includes('kab') || msg.includes('deadline') || msg.includes('start')) {
        return `Jaldi start karna hai, ideally next month se. Possible hai?`;
    }
    
    // If contractor sends quote/price
    if (msg.includes('quote') || msg.includes('estimate') || msg.includes('lakh') || msg.includes('₹')) {
        return `Quote theek lag raha hai. Kya aap ek detailed breakdown bhej sakte ho?`;
    }
    
    // If contractor says yes/confirms
    if (msg.includes('haan') || msg.includes('yes') || msg.includes('bilkul') || msg.includes('zaroor')) {
        return `Bahut badhiya! Toh kal milte hain site pe? Mera number 98XXXXXXXX hai.`;
    }
    
    // If contractor greets
    if (msg.includes('hello') || msg.includes('hi') || msg.includes('namaste')) {
        return `Hello! Thanks for replying. Mujhe construction ke liye reliable contractor chahiye.`;
    }
    
    // Default
    return `Okay, samajh gaya. Aur kuch details chahiye toh batao. Jaldi finalize karna hai.`;
}

// Client reply generator for vendors (material inquiries)
function getVendorClientReply(message, clientName) {
    const msg = message.toLowerCase();
    
    // Price/Rate related
    if (msg.includes('rate') || msg.includes('price') || msg.includes('₹') || msg.includes('rupees') || msg.includes('cost')) {
        return `Rate theek hai. GST include hai na? Aur bulk order pe koi extra discount milega?`;
    }
    
    // Delivery related
    if (msg.includes('delivery') || msg.includes('transport') || msg.includes('pohonch') || msg.includes('bhej')) {
        return `Okay, delivery charges alag se lagenge ya included hai? Aur site pe unloading bhi karoge na?`;
    }
    
    // Stock/Availability
    if (msg.includes('stock') || msg.includes('available') || msg.includes('hai') || msg.includes('mil')) {
        return `Badhiya! Toh aaj order kar doon? Payment ke liye advance dena padega ya delivery pe?`;
    }
    
    // Quality/Brand
    if (msg.includes('quality') || msg.includes('brand') || msg.includes('original') || msg.includes('genuine')) {
        return `Quality important hai mere liye. Original bill milega na with warranty?`;
    }
    
    // Greeting
    if (msg.includes('namaste') || msg.includes('hello') || msg.includes('hi')) {
        return `Namaste! Mujhe jaldi material chahiye. Stock mein hai kya jo maine pucha?`;
    }
    
    // Quantity
    if (msg.includes('quantity') || msg.includes('kitna') || msg.includes('bags') || msg.includes('pieces') || msg.includes('ton')) {
        return `Haan, quantity confirm hai. Final rate bata do GST ke saath, main order place kar deta hoon.`;
    }
    
    // Yes/Confirmation
    if (msg.includes('haan') || msg.includes('yes') || msg.includes('bilkul') || msg.includes('done') || msg.includes('theek')) {
        return `Perfect! Toh order confirm samjho. Main advance transfer kar deta hoon. UPI ya bank transfer?`;
    }
    
    // Thanks
    if (msg.includes('thank') || msg.includes('dhanyawad') || msg.includes('shukriya')) {
        return `Thanks! Jab material ready ho jaaye toh call kar dena. Site ka address: Sector 62, Noida.`;
    }
    
    // Sample/Demo
    if (msg.includes('sample') || msg.includes('dekh') || msg.includes('visit') || msg.includes('shop')) {
        return `Okay main kal shop pe aata hoon samples dekhne. Timing kya hai aapki?`;
    }
    
    // Payment
    if (msg.includes('payment') || msg.includes('advance') || msg.includes('paisa') || msg.includes('upi')) {
        return `Payment kaise loge? UPI chalega? Ya advance + remaining on delivery?`;
    }
    
    // Default
    return `Theek hai, samajh gaya. Aur kitne din mein mil jaayega? Urgent hai mere project ke liye.`;
}

// Smart reply generator based on keywords
function getSmartReply(message, professionalName) {
    const msg = message.toLowerCase();
    
    // Greetings
    if (msg.includes('hi') || msg.includes('hello') || msg.includes('hey') || msg.includes('namaste')) {
        return `Namaste! Main ${professionalName} bol raha/rahi hoon. Aapki kya help kar sakta/sakti hoon?`;
    }
    
    // Price/Cost related
    if (msg.includes('price') || msg.includes('cost') || msg.includes('rate') || msg.includes('kitna') || msg.includes('charge') || msg.includes('fees') || msg.includes('budget')) {
        return `Pricing project ke size aur requirements pe depend karti hai. Aap apna project details share karein - location, area (sq ft), aur kya kaam karna hai. Phir main aapko accurate estimate de sakta/sakti hoon.`;
    }
    
    // Time/Duration related
    if (msg.includes('time') || msg.includes('kitne din') || msg.includes('duration') || msg.includes('kab tak') || msg.includes('deadline')) {
        return `Timeline project complexity pe depend karta hai. Normally chhote kaam 1-2 weeks mein ho jaate hain, bade projects 1-3 months le sakte hain. Aap details batayein toh exact time bata sakta/sakti hoon.`;
    }
    
    // Availability
    if (msg.includes('available') || msg.includes('free') || msg.includes('kab aa sakte') || msg.includes('milna')) {
        return `Haan, main available hoon! Aap apna address aur convenient time batayein, main site visit ke liye aa sakta/sakti hoon. Weekdays aur weekends dono chalega.`;
    }
    
    // Project inquiry
    if (msg.includes('project') || msg.includes('kaam') || msg.includes('work') || msg.includes('construction') || msg.includes('building')) {
        return `Bilkul! Main aapke project mein interested hoon. Please mujhe details batayein - kya kaam karna hai, location kahan hai, aur aapka approximate budget kya hai?`;
    }
    
    // Quality/Experience
    if (msg.includes('experience') || msg.includes('quality') || msg.includes('portfolio') || msg.includes('previous work')) {
        return `Mere paas 10+ years ka experience hai is field mein. Maine kaafi residential aur commercial projects successfully complete kiye hain. Aap chahen toh main apna portfolio share kar sakta/sakti hoon.`;
    }
    
    // Materials
    if (msg.includes('material') || msg.includes('cement') || msg.includes('steel') || msg.includes('tiles') || msg.includes('paint')) {
        return `Materials ke liye main quality brands hi use karta/karti hoon - ACC/Ultratech cement, TATA steel, Asian Paints etc. Aap apni preference batayein, main accordingly arrange kar sakta/sakti hoon.`;
    }
    
    // Location
    if (msg.includes('location') || msg.includes('area') || msg.includes('kahan') || msg.includes('city') || msg.includes('address')) {
        return `Main primarily Delhi-NCR region mein kaam karta/karti hoon, lekin nearby cities mein bhi project le sakta/sakti hoon. Aapka project kahan hai?`;
    }
    
    // Thank you
    if (msg.includes('thank') || msg.includes('dhanyawad') || msg.includes('shukriya')) {
        return `Aapka bhi dhanyawad! Agar koi aur sawaal ho toh zaroor poochein. Main hamesha help ke liye ready hoon. 🙏`;
    }
    
    // Yes/Confirmation
    if (msg.includes('haan') || msg.includes('yes') || msg.includes('ok') || msg.includes('theek') || msg.includes('done') || msg.includes('sure')) {
        return `Bahut badhiya! Toh main aage proceed karta/karti hoon. Kuch aur details chahiye toh batayein.`;
    }
    
    // Discount/Negotiation
    if (msg.includes('discount') || msg.includes('kam') || msg.includes('negotiate') || msg.includes('offer')) {
        return `Discount ki baat project finalize hone ke baad karenge. Pehle aap requirements confirm karein, phir main best possible rate de sakta/sakti hoon. Quality se compromise nahi hoga.`;
    }
    
    // MSME/Government
    if (msg.includes('msme') || msg.includes('government') || msg.includes('tender') || msg.includes('contract')) {
        return `Haan, main MSME registered hoon. Government tenders aur contracts ke liye bhi kaam karta/karti hoon. Aapko kisi specific tender ke liye help chahiye?`;
    }
    
    // Default response
    return `Samajh gaya/gayi. Aap thoda aur detail mein batayein - exactly kya kaam karna hai aur kab tak complete chahiye? Main accordingly plan karke batata/batati hoon.`;
}

function addMessageToWindow(text, isOwn) {
    const container = document.getElementById('messagesContainer');
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${isOwn ? 'message-own' : 'message-other'}`;
    messageDiv.innerHTML = `<div class="message-bubble">${text}</div>`;
    container.appendChild(messageDiv);
    container.scrollTop = container.scrollHeight;
}

// Profile Management
function uploadAvatar(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            document.getElementById('profileImage').src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
}

function registerMSME() {
    const msmeNumber = document.getElementById('msmeNumber').value;
    const businessType = document.getElementById('businessClassification').value;
    const turnover = document.getElementById('businessTurnover').value;

    if (!msmeNumber || !businessType || !turnover) {
        alert('Please fill in all MSME fields');
        return;
    }

    msmeApplications.push({
        id: Date.now(),
        name: currentUser.name,
        msmeNumber: msmeNumber,
        businessType: businessType,
        turnover: parseInt(turnover),
        status: 'pending',
        dateApplied: new Date().toISOString().split('T')[0]
    });

    alert('MSME registration submitted! Admin will verify and approve within 2-3 business days.');
    document.getElementById('msmeNumber').value = '';
    document.getElementById('businessClassification').value = '';
    document.getElementById('businessTurnover').value = '';
}

function saveProfile() {
    currentUser.name = document.getElementById('editName').value;
    currentUser.email = document.getElementById('editEmail').value;
    currentUser.phone = document.getElementById('editPhone').value;
    currentUser.bio = document.getElementById('editBio').value;

    alert('Profile updated successfully!');
    loadDashboard();
}

// ADMIN FUNCTIONS
function loadAdminDashboard() {
    updateAdminStats();
    loadPendingVerifications();
    loadMSMEApplications();
    loadUsers();
    loadTendersManagement();
    updateTime();
    setInterval(updateTime, 1000);
}

function updateAdminStats() {
    document.getElementById('totalUsers').textContent = users.length + contractors.length;
    document.getElementById('pendingVerifications').textContent = verificationQueue.filter(v => v.status === 'pending').length;
    document.getElementById('verifiedProfiles').textContent = verificationQueue.filter(v => v.status === 'verified').length;
    document.getElementById('msmeCount').textContent = msmeApplications.filter(m => m.status === 'verified').length;
    document.getElementById('totalTenders').textContent = governmentTenders.length;
    document.getElementById('totalBids').textContent = governmentTenders.length * 3;
    document.getElementById('contractsAwarded').textContent = Math.floor(governmentTenders.length * 0.6);
}

function showAdminSection(sectionId) {
    document.querySelectorAll('.admin-section').forEach(section => {
        section.classList.add('hidden');
    });
    document.querySelectorAll('.admin-menu-item').forEach(item => {
        item.classList.remove('active');
    });
    
    document.getElementById(sectionId).classList.remove('hidden');
    if (event && event.target) event.target.classList.add('active');

    if (sectionId === 'profile-verification') {
        loadPendingVerifications();
    } else if (sectionId === 'msme-verification') {
        loadMSMEApplications();
    } else if (sectionId === 'user-management') {
        loadUsers();
    } else if (sectionId === 'tender-management') {
        loadTendersManagement();
    }
}

function loadPendingVerifications() {
    const pending = verificationQueue.filter(v => v.status === 'pending');
    const verified = verificationQueue.filter(v => v.status === 'verified');
    const rejected = verificationQueue.filter(v => v.status === 'rejected');

    // Pending
    document.getElementById('pendingTable').innerHTML = pending.map(v => `
        <tr>
            <td>${v.name}</td>
            <td>${formatCategory(v.category)}</td>
            <td>${v.email}</td>
            <td>${v.dateApplied}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-small btn-view" onclick="viewVerification(${v.id})">View</button>
                    <button class="btn-small btn-verify" onclick="showVerificationModal(${v.id})">Verify</button>
                </div>
            </td>
        </tr>
    `).join('');

    // Verified
    document.getElementById('verifiedTable').innerHTML = verified.map(v => `
        <tr>
            <td>${v.name}</td>
            <td>${formatCategory(v.category)}</td>
            <td>${v.email}</td>
            <td>${v.dateApplied}</td>
            <td>
                <button class="btn-small btn-view" onclick="viewVerification(${v.id})">View</button>
            </td>
        </tr>
    `).join('');

    // Rejected
    document.getElementById('rejectedTable').innerHTML = rejected.map(v => `
        <tr>
            <td>${v.name}</td>
            <td>${formatCategory(v.category)}</td>
            <td>${v.email}</td>
            <td>Incomplete Documentation</td>
            <td>
                <button class="btn-small btn-view" onclick="viewVerification(${v.id})">View</button>
            </td>
        </tr>
    `).join('');
}

function loadMSMEApplications() {
    const table = document.getElementById('msmeTable');
    table.innerHTML = msmeApplications.map(app => `
        <tr>
            <td>${app.name}</td>
            <td>${app.msmeNumber}</td>
            <td>${formatCategory(app.businessType)}</td>
            <td>₹${(app.turnover / 100000).toFixed(2)}L</td>
            <td><span class="status-badge status-${app.status === 'verified' ? 'verified' : 'pending'}">${app.status.toUpperCase()}</span></td>
            <td>
                <div class="action-buttons">
                    <button class="btn-small btn-verify" onclick="approveMSME(${app.id})">Approve</button>
                    <button class="btn-small btn-reject" onclick="rejectMSME(${app.id})">Reject</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function loadUsers() {
    const allUsers = [...users, ...contractors];
    const table = document.getElementById('userTable');
    table.innerHTML = allUsers.map(user => `
        <tr>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${formatCategory(user.category)}</td>
            <td><span class="status-badge status-${user.verified ? 'verified' : 'pending'}">${user.verified ? 'VERIFIED' : 'PENDING'}</span></td>
            <td>
                <button class="btn-small btn-view" onclick="alert('User details for ${user.name}')">Details</button>
            </td>
        </tr>
    `).join('');
}

function loadTendersManagement() {
    const container = document.getElementById('tendersManagementList');
    container.innerHTML = governmentTenders.map(tender => `
        <div class="tender-card">
            <div class="tender-header">
                <div>
                    <div class="tender-title">${tender.title}</div>
                    <div class="tender-department">${tender.department}</div>
                </div>
            </div>
            <div class="tender-budget">₹${(tender.budget / 100000).toFixed(2)} Lakhs</div>
            <div class="tender-description">${tender.description}</div>
            <div class="tender-actions">
                <button class="btn-apply" onclick="editTender(${tender.id})">Edit</button>
                <button class="btn-details" onclick="deleteTender(${tender.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

function showVerificationModal(userId) {
    selectedProfileId = userId;
    const user = verificationQueue.find(u => u.id === userId);
    const details = document.getElementById('verificationDetails');
    
    details.innerHTML = `
        <div class="detail-row">
            <div class="detail-label">Name:</div>
            <div class="detail-value">${user.name}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Email:</div>
            <div class="detail-value">${user.email}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Category:</div>
            <div class="detail-value">${formatCategory(user.category)}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Date Applied:</div>
            <div class="detail-value">${user.dateApplied}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Status:</div>
            <div class="detail-value"><span class="status-badge status-${user.status}">${user.status.toUpperCase()}</span></div>
        </div>
        <h4 style="margin-top: 1rem;">Portfolio Images</h4>
        <div class="portfolio-preview">
            <img src="https://via.placeholder.com/120?text=Project+1" alt="Portfolio">
            <img src="https://via.placeholder.com/120?text=Project+2" alt="Portfolio">
            <img src="https://via.placeholder.com/120?text=Project+3" alt="Portfolio">
        </div>
    `;
    
    document.getElementById('verificationModal').classList.add('show');
}

function approveProfile() {
    const user = verificationQueue.find(u => u.id === selectedProfileId);
    user.status = 'verified';
    alert(`${user.name} has been verified successfully!`);
    closeModal();
    loadPendingVerifications();
    updateAdminStats();
}

function rejectProfile() {
    const reason = prompt('Enter reason for rejection:');
    if (reason) {
        const user = verificationQueue.find(u => u.id === selectedProfileId);
        user.status = 'rejected';
        alert(`${user.name} has been rejected.`);
        closeModal();
        loadPendingVerifications();
        updateAdminStats();
    }
}

function closeModal() {
    document.getElementById('verificationModal').classList.remove('show');
}

function approveMSME(appId) {
    const app = msmeApplications.find(a => a.id === appId);
    app.status = 'verified';
    alert(`MSME registration for ${app.name} has been approved!`);
    loadMSMEApplications();
    updateAdminStats();
}

function rejectMSME(appId) {
    const app = msmeApplications.find(a => a.id === appId);
    app.status = 'rejected';
    alert(`MSME registration for ${app.name} has been rejected.`);
    loadMSMEApplications();
    updateAdminStats();
}

function viewVerification(userId) {
    const user = verificationQueue.find(u => u.id === userId);
    alert(`Profile: ${user.name}\nCategory: ${formatCategory(user.category)}\nStatus: ${user.status.toUpperCase()}`);
}

function switchTab(tabId, button) {
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    document.getElementById(tabId).classList.add('active');
    button.classList.add('active');
}

function openTenderForm() {
    document.getElementById('tenderModal').classList.add('show');
}

function closeTenderModal() {
    document.getElementById('tenderModal').classList.remove('show');
}

function submitTender(event) {
    event.preventDefault();
    const title = document.getElementById('tenderTitle').value;
    const dept = document.getElementById('tenderDept').value;
    const budget = parseInt(document.getElementById('tenderBudget').value);
    const desc = document.getElementById('tenderDesc').value;
    const deadline = document.getElementById('tenderDeadline').value;
    const msmeEligible = document.getElementById('tenderMSME').checked;

    governmentTenders.push({
        id: Date.now(),
        title: title,
        department: dept,
        budget: budget,
        description: desc,
        deadline: deadline,
        msmeEligible: msmeEligible,
        requirements: ['Documentation Required', 'Valid Credentials'],
        status: 'active'
    });

    alert('Tender posted successfully!');
    closeTenderModal();
    loadTendersManagement();
    updateAdminStats();
}

function editTender(tenderId) {
    alert('Edit functionality - Tender ID: ' + tenderId);
}

function deleteTender(tenderId) {
    if (confirm('Are you sure you want to delete this tender?')) {
        governmentTenders = governmentTenders.filter(t => t.id !== tenderId);
        alert('Tender deleted successfully!');
        loadTendersManagement();
        updateAdminStats();
    }
}

function updateTime() {
    const now = new Date();
    const timeElement = document.getElementById('adminTime');
    if (timeElement) {
        timeElement.textContent = now.toLocaleString();
    }
}

// Initialize Dashboard based on User Role
function initDashboard() {
    try {
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            currentUser = JSON.parse(savedUser);
        }
    } catch (e) {}

    const navMenu = document.getElementById('navMenu');
    const dashboardStats = document.getElementById('dashboardStats');
    const welcomeHeading = document.getElementById('welcomeHeading');
    
    if (!navMenu) return;

    const userRole = currentUser ? currentUser.role : 'client';
    
    // Set welcome message
    if (welcomeHeading && currentUser) {
        if (userRole === 'contractor') {
            welcomeHeading.textContent = currentLanguage === 'hi' 
                ? `स्वागत है, ${currentUser.name}! - ठेकेदार डैशबोर्ड`
                : `Welcome, ${currentUser.name}! - Contractor Dashboard`;
        } else if (userRole === 'vendor') {
            welcomeHeading.textContent = currentLanguage === 'hi'
                ? `स्वागत है, ${currentUser.name}! - विक्रेता डैशबोर्ड`
                : `Welcome, ${currentUser.name}! - Vendor Dashboard`;
        } else {
            welcomeHeading.textContent = currentLanguage === 'hi'
                ? `स्वागत है, ${currentUser.name}! - ग्राहक डैशबोर्ड`
                : `Welcome, ${currentUser.name}! - Client Dashboard`;
        }
    }

    // Navigation based on role
    if (userRole === 'contractor') {
        // Contractor Navigation - No "Find Professionals"
        navMenu.innerHTML = `
            <li><a onclick="showSection('dashboard-home')" class="nav-link active">${t('dashboard')}</a></li>
            <li><a onclick="showSection('my-projects')" class="nav-link">${t('myProjects')}</a></li>
            <li><a onclick="showSection('government-contracts')" class="nav-link">${t('governmentTenders')}</a></li>
            <li><a onclick="showSection('chat')" class="nav-link">${t('messages')}</a></li>
            <li><a onclick="showSection('profile')" class="nav-link">${t('profile')}</a></li>
            <li><a onclick="logout()" class="nav-link">${t('logout')}</a></li>
        `;
        
        // Contractor Stats
        if (dashboardStats) {
            dashboardStats.innerHTML = `
                <div class="stat-card">
                    <h3 id="projectsCount">5</h3>
                    <p>${t('activeProjects')}</p>
                </div>
                <div class="stat-card">
                    <h3 id="leadsCount">12</h3>
                    <p>${currentLanguage === 'hi' ? 'नई लीड्स' : 'New Leads'}</p>
                </div>
                <div class="stat-card">
                    <h3 id="viewsCount">89</h3>
                    <p>${t('profileViews')}</p>
                </div>
                <div class="stat-card">
                    <h3 id="earningsCount">₹2.5L</h3>
                    <p>${t('thisMonth')}</p>
                </div>
            `;
        }
    } else if (userRole === 'vendor') {
        // Vendor Navigation
        navMenu.innerHTML = `
            <li><a onclick="showSection('dashboard-home')" class="nav-link active">${t('dashboard')}</a></li>
            <li><a onclick="showSection('my-materials')" class="nav-link">${t('myMaterials')}</a></li>
            <li><a onclick="showSection('orders')" class="nav-link">${t('orders')}</a></li>
            <li><a onclick="showSection('government-contracts')" class="nav-link">🏛 ${t('governmentTenders')}</a></li>
            <li><a onclick="showSection('chat')" class="nav-link">${t('messages')}</a></li>
            <li><a onclick="showSection('profile')" class="nav-link">${t('profile')}</a></li>
            <li><a onclick="logout()" class="nav-link">${t('logout')}</a></li>
        `;
        
        // Vendor Stats
        if (dashboardStats) {
            dashboardStats.innerHTML = `
                <div class="stat-card">
                    <h3 id="productsCount">24</h3>
                    <p>${t('listedProducts')}</p>
                </div>
                <div class="stat-card">
                    <h3 id="ordersCount">18</h3>
                    <p>${t('activeOrders')}</p>
                </div>
                <div class="stat-card">
                    <h3 id="revenueCount">₹4.2L</h3>
                    <p>${t('thisMonth')}</p>
                </div>
                <div class="stat-card">
                    <h3 id="ratingsCount">4.7 ★</h3>
                    <p>${t('avgRating')}</p>
                </div>
            `;
        }
        
        // Load vendor specific sections
        loadVendorMaterials();
        loadVendorOrders();
    } else {
        // Client Navigation - With Shopping
        navMenu.innerHTML = `
            <li><a onclick="showSection('dashboard-home')" class="nav-link active">${t('dashboard')}</a></li>
            <li><a onclick="showSection('contractors-list')" class="nav-link">${t('findProfessionals')}</a></li>
            <li><a onclick="showSection('shopping')" class="nav-link">${t('shopping')}</a></li>
            <li><a onclick="showSection('cost-estimator')" class="nav-link">${t('costEstimator')}</a></li>
            <li><a onclick="showSection('chat')" class="nav-link">${t('messages')}</a></li>
            <li><a onclick="showSection('profile')" class="nav-link">${t('profile')}</a></li>
            <li><a onclick="logout()" class="nav-link">${t('logout')}</a></li>
        `;
        
        // Client Stats
        if (dashboardStats) {
            dashboardStats.innerHTML = `
                <div class="stat-card">
                    <h3 id="projectsCount">2</h3>
                    <p>${t('myProjects')}</p>
                </div>
                <div class="stat-card">
                    <h3 id="quotesCount">8</h3>
                    <p>${currentLanguage === 'hi' ? 'कोटेशन प्राप्त' : 'Quotes Received'}</p>
                </div>
                <div class="stat-card">
                    <h3 id="messagesCount">3</h3>
                    <p>${t('messages')}</p>
                </div>
                <div class="stat-card">
                    <h3 id="completionCount">75%</h3>
                    <p>${currentLanguage === 'hi' ? 'प्रोफाइल पूर्णता' : 'Profile Completion'}</p>
                </div>
            `;
        }
        
        // Load shopping for clients
        loadShoppingMaterials();
    }
    
    // Load other data
    loadContractors();
    loadGovernmentTenders();
    loadConversations();
    loadProfile();
}

// Vendor Orders Data
let vendorOrders = [
    { id: 1, customer: 'Ramesh Builders', material: 'UltraTech Cement', qty: 100, total: 38000, status: 'pending', date: '2025-01-10' },
    { id: 2, customer: 'ABC Construction', material: 'TATA TMT 12mm', qty: 500, total: 32500, status: 'confirmed', date: '2025-01-09' },
    { id: 3, customer: 'Sharma Interiors', material: 'Asian Paints Apex', qty: 10, total: 45000, status: 'delivered', date: '2025-01-05' },
    { id: 4, customer: 'XYZ Developers', material: 'River Sand', qty: 50, total: 140000, status: 'pending', date: '2025-01-11' },
    { id: 5, customer: 'Mehta Constructions', material: 'ACC Cement', qty: 200, total: 72000, status: 'rejected', date: '2025-01-08' },
    { id: 6, customer: 'Singh Builders', material: 'Fly Ash Bricks', qty: 5000, total: 30000, status: 'rejected', date: '2025-01-06' },
];

function loadVendorOrders(filterStatus = 'all') {
    const container = document.getElementById('vendorOrdersList');
    if (!container) return;
    
    let orders = filterStatus === 'all' ? vendorOrders : vendorOrders.filter(o => o.status === filterStatus);
    
    if (orders.length === 0) {
        container.innerHTML = '<p class="no-data">No orders found for this filter.</p>';
        return;
    }
    
    container.innerHTML = orders.map(order => `
        <div class="order-card">
            <div class="order-header">
                <span class="order-id">#${order.id}</span>
                <span class="order-status status-${order.status}">${order.status.toUpperCase()}</span>
            </div>
            <h4>${order.customer}</h4>
            <p><strong>Material:</strong> ${order.material}</p>
            <p><strong>Quantity:</strong> ${order.qty}</p>
            <p><strong>Total:</strong> ₹${order.total.toLocaleString('en-IN')}</p>
            <p><strong>Date:</strong> ${order.date}</p>
            <div class="order-actions">
                ${order.status === 'pending' ? `
                    <button class="btn-primary" onclick="confirmOrder(${order.id})">Confirm</button>
                    <button class="btn-danger" onclick="rejectOrder(${order.id})">Reject</button>
                ` : order.status === 'confirmed' ? `
                    <button class="btn-primary" onclick="markDelivered(${order.id})">Mark Delivered</button>
                ` : order.status === 'rejected' ? `
                    <button class="btn-rejected" disabled>Rejected</button>
                ` : `
                    <button class="btn-completed" disabled>Completed</button>
                `}
            </div>
        </div>
    `).join('');
}

function filterOrders(status) {
    // Update active tab
    document.querySelectorAll('.orders-tabs .tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Filter orders
    loadVendorOrders(status);
}

// Vendor Materials Data - Using emoji icons as fallback (100% reliable)
let vendorMaterials = [
    { id: 1, name: 'UltraTech Cement PPC 50kg', category: 'cement', price: 380, unit: 'bag', stock: 500, brand: 'UltraTech', delivery: true, emoji: '🧱', color: '#6366f1' },
    { id: 2, name: 'TATA Tiscon TMT 12mm', category: 'steel', price: 65, unit: 'kg', stock: 2000, brand: 'TATA', delivery: true, emoji: '🔩', color: '#475569' },
    { id: 3, name: 'Red Clay Bricks (1000 pcs)', category: 'bricks', price: 6500, unit: 'piece', stock: 50000, brand: 'Local', delivery: true, emoji: '🧱', color: '#dc2626' },
    { id: 4, name: 'River Sand (per cubic meter)', category: 'sand', price: 2800, unit: 'cubic', stock: 100, brand: 'Premium', delivery: true, emoji: '🏖️', color: '#f59e0b' },
    { id: 5, name: 'Kajaria Floor Tiles 2x2', category: 'tiles', price: 55, unit: 'sqft', stock: 5000, brand: 'Kajaria', delivery: false, emoji: '🔲', color: '#0ea5e9' },
    { id: 6, name: 'ACC Cement PPC 50kg', category: 'cement', price: 370, unit: 'bag', stock: 300, brand: 'ACC', delivery: true, emoji: '🧱', color: '#8b5cf6' },
    { id: 7, name: 'Asian Paints Apex 20L', category: 'paint', price: 4500, unit: 'bucket', stock: 150, brand: 'Asian Paints', delivery: true, emoji: '🎨', color: '#22c55e' },
    { id: 8, name: 'Greenply Plywood 18mm', category: 'wood', price: 95, unit: 'sqft', stock: 800, brand: 'Greenply', delivery: false, emoji: '🪵', color: '#92400e' },
];

function showAddMaterialModal() {
    document.getElementById('addMaterialModal').classList.remove('hidden');
    // Clear form
    document.getElementById('materialName').value = '';
    document.getElementById('materialCategory').value = '';
    document.getElementById('materialPrice').value = '';
    document.getElementById('materialUnit').value = 'bag';
    document.getElementById('materialStock').value = '';
    document.getElementById('materialBrand').value = '';
    document.getElementById('materialDescription').value = '';
    document.getElementById('materialDelivery').checked = true;
}

function closeAddMaterialModal() {
    document.getElementById('addMaterialModal').classList.add('hidden');
}

function saveMaterial() {
    const name = document.getElementById('materialName').value.trim();
    const category = document.getElementById('materialCategory').value;
    const price = parseFloat(document.getElementById('materialPrice').value);
    const unit = document.getElementById('materialUnit').value;
    const stock = parseInt(document.getElementById('materialStock').value);
    const brand = document.getElementById('materialBrand').value.trim();
    const description = document.getElementById('materialDescription').value.trim();
    const delivery = document.getElementById('materialDelivery').checked;

    if (!name || !category || !price || !stock) {
        alert('Please fill in all required fields (Name, Category, Price, Stock)');
        return;
    }

    const newMaterial = {
        id: Date.now(),
        name: name,
        category: category,
        price: price,
        unit: unit,
        stock: stock,
        brand: brand || 'Generic',
        description: description,
        delivery: delivery
    };

    vendorMaterials.push(newMaterial);
    closeAddMaterialModal();
    loadVendorMaterials();
    alert('✅ Material added successfully!');
}

function loadVendorMaterials() {
    const container = document.getElementById('vendorMaterialsList');
    if (!container) return;

    if (vendorMaterials.length === 0) {
        container.innerHTML = '<p class="no-data">No materials added yet. Click "Add New Material" to get started!</p>';
        return;
    }

    container.innerHTML = vendorMaterials.map(mat => `
        <div class="material-card vendor-material">
            <div class="material-emoji-box" style="background: ${mat.color || '#6366f1'}">
                <span class="material-emoji">${mat.emoji || '📦'}</span>
            </div>
            <div class="material-info">
                <span class="material-category-tag">${formatCategory(mat.category)}</span>
                <h4>${mat.name}</h4>
                <p class="material-brand">🏭 ${mat.brand}</p>
                <p class="material-price">₹${mat.price.toLocaleString('en-IN')} <span class="price-unit">/ ${mat.unit}</span></p>
                <p class="material-stock ${mat.stock < 100 ? 'low-stock' : ''}">📦 Stock: ${mat.stock.toLocaleString('en-IN')} ${mat.unit}s</p>
                ${mat.delivery ? '<span class="delivery-badge">🚚 Free Delivery</span>' : '<span class="no-delivery-badge">No Delivery</span>'}
            </div>
            <div class="material-actions">
                <button class="btn-secondary" onclick="editMaterial(${mat.id})">✏️ Edit</button>
                <button class="btn-danger" onclick="deleteMaterial(${mat.id})">🗑️ Delete</button>
            </div>
        </div>
    `).join('');
}

function formatCategory(cat) {
    const categories = {
        'cement': '🧱 Cement',
        'steel': '🔩 Steel & TMT',
        'bricks': '🧱 Bricks',
        'sand': '🏖️ Sand',
        'tiles': '🔲 Tiles',
        'paint': '🎨 Paints',
        'wood': '🪵 Wood & Plywood',
        'plumbing': '🔧 Plumbing',
        'electrical': '💡 Electrical',
        'hardware': '🔨 Hardware'
    };
    return categories[cat] || cat.toUpperCase();
}

function editMaterial(id) {
    const mat = vendorMaterials.find(m => m.id === id);
    if (!mat) return;
    
    showAddMaterialModal();
    document.getElementById('materialName').value = mat.name;
    document.getElementById('materialCategory').value = mat.category;
    document.getElementById('materialPrice').value = mat.price;
    document.getElementById('materialUnit').value = mat.unit;
    document.getElementById('materialStock').value = mat.stock;
    document.getElementById('materialBrand').value = mat.brand;
    document.getElementById('materialDescription').value = mat.description || '';
    document.getElementById('materialDelivery').checked = mat.delivery;
    
    // Remove old and save as new (simple edit approach)
    vendorMaterials = vendorMaterials.filter(m => m.id !== id);
}

function deleteMaterial(id) {
    if (confirm('Are you sure you want to delete this material?')) {
        vendorMaterials = vendorMaterials.filter(m => m.id !== id);
        loadVendorMaterials();
        alert('Material deleted!');
    }
}

function confirmOrder(id) {
    const order = vendorOrders.find(o => o.id === id);
    if (order) {
        order.status = 'confirmed';
        loadVendorOrders('all');
        alert('Order #' + id + ' confirmed!');
    }
}

function rejectOrder(id) {
    const order = vendorOrders.find(o => o.id === id);
    if (order) {
        order.status = 'rejected';
        loadVendorOrders('all');
        alert('Order #' + id + ' rejected!');
    }
}

function markDelivered(id) {
    const order = vendorOrders.find(o => o.id === id);
    if (order) {
        order.status = 'delivered';
        loadVendorOrders('all');
        alert('Order #' + id + ' marked as delivered!');
    }
}

// Shopping Functions for Clients
function loadShoppingMaterials() {
    const container = document.getElementById('shoppingList');
    if (!container) return;
    
    renderShoppingList('all', 'price-low');
}

function renderShoppingList(category, sortBy) {
    const container = document.getElementById('shoppingList');
    if (!container) return;
    
    let filtered = category === 'all' ? [...materials] : materials.filter(m => m.category === category);
    
    // Group by product name to compare prices
    const grouped = {};
    filtered.forEach(mat => {
        const key = mat.name;
        if (!grouped[key]) {
            grouped[key] = [];
        }
        grouped[key].push(mat);
    });
    
    // Sort each group by price and find best deal
    Object.values(grouped).forEach(group => {
        group.sort((a, b) => a.price - b.price);
    });
    
    // Convert to array for sorting
    let groupedArray = Object.entries(grouped);
    
    // Sort groups
    if (sortBy === 'price-low') {
        groupedArray.sort((a, b) => a[1][0].price - b[1][0].price);
    } else if (sortBy === 'price-high') {
        groupedArray.sort((a, b) => b[1][0].price - a[1][0].price);
    } else if (sortBy === 'rating') {
        groupedArray.sort((a, b) => {
            const vendorA = vendors.find(v => v.id === a[1][0].vendorId);
            const vendorB = vendors.find(v => v.id === b[1][0].vendorId);
            return (vendorB?.rating || 0) - (vendorA?.rating || 0);
        });
    }
    
    container.innerHTML = groupedArray.map(([name, items]) => {
        const bestDeal = items[0];
        const bestVendor = vendors.find(v => v.id === bestDeal.vendorId);
        const savings = items.length > 1 ? items[items.length - 1].price - bestDeal.price : 0;
        
        return `
            <div class="shopping-card">
                <div class="shopping-header">
                    <img src="${bestDeal.image}" alt="${name}" class="shopping-image">
                    <div class="shopping-info">
                        <h4>${name}</h4>
                        <span class="category-tag">${formatCategory(bestDeal.category)}</span>
                    </div>
                </div>
                
                <div class="price-comparison">
                    <div class="best-deal">
                        <span class="best-label">🏆 Best Price</span>
                        <span class="best-price">₹${bestDeal.price.toLocaleString('en-IN')} / ${bestDeal.unit}</span>
                        <span class="best-vendor">${bestVendor?.name} (${bestVendor?.rating}★)</span>
                        ${savings > 0 ? `<span class="savings">Save ₹${savings} vs other vendors!</span>` : ''}
                    </div>
                    
                    ${items.length > 1 ? `
                        <div class="other-vendors">
                            <p class="compare-label">Compare ${items.length} vendors:</p>
                            ${items.map(item => {
                                const vendor = vendors.find(v => v.id === item.vendorId);
                                const isBest = item.id === bestDeal.id;
                                return `
                                    <div class="vendor-row ${isBest ? 'is-best' : ''}">
                                        <span class="vendor-name">${vendor?.name}</span>
                                        <span class="vendor-rating">${vendor?.rating}★</span>
                                        <span class="vendor-price">₹${item.price.toLocaleString('en-IN')}</span>
                                        <span class="vendor-stock">${item.stock} available</span>
                                        ${isBest ? '<span class="best-tag">BEST</span>' : ''}
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    ` : ''}
                </div>
                
                <div class="shopping-actions">
                    <button class="btn-primary" onclick="addToCart(${bestDeal.id})">Add to Cart</button>
                    <button class="btn-secondary" onclick="contactVendor(${bestVendor?.id}, '${bestVendor?.name}')">Contact Vendor</button>
                </div>
            </div>
        `;
    }).join('');
}

function filterShopping() {
    const category = document.getElementById('shoppingCategoryFilter').value;
    const sortBy = document.getElementById('shoppingSortFilter').value;
    renderShoppingList(category, sortBy);
}

function addToCart(materialId) {
    const material = materials.find(m => m.id === materialId);
    const vendor = vendors.find(v => v.id === material.vendorId);
    alert(`Added to cart:\n${material.name}\n₹${material.price} / ${material.unit}\nFrom: ${vendor.name}`);
}

function contactVendor(vendorId, vendorName) {
    startChat(vendorId, vendorName);
}

// Auto-init on page load
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('navMenu')) {
        initDashboard();
    }
});