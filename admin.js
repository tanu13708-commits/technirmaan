/************************************************
 * ADMIN AUTH CHECK (SAFE)
 ************************************************/
(function () {
    try {
        if (localStorage.getItem("adminAuth") !== "true") {
            window.location.href = "main.html";
        }
    } catch (e) {
        window.location.href = "main.html";
    }
})();

/************************************************
 * STATE
 ************************************************/
let adminUsers = [];
let adminVerifications = [];
let adminMSME = [];

/************************************************
 * TOAST NOTIFICATION
 ************************************************/
function showToast(message, duration = 2000) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerText = message;

    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add("show"), 100);

    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 400);
    }, duration);
}

/************************************************
 * NAVIGATION
 ************************************************/
function showAdminSection(sectionId) {
    document.querySelectorAll(".admin-section").forEach(sec => {
        sec.classList.add("hidden");
        sec.classList.remove("active");
    });

    document.getElementById(sectionId).classList.remove("hidden");
    document.getElementById(sectionId).classList.add("active");

    document.querySelectorAll(".nav-link").forEach(link =>
        link.classList.remove("active")
    );

    event.target.classList.add("active");
}

/************************************************
 * DASHBOARD LOAD
 ************************************************/
document.addEventListener("DOMContentLoaded", () => {
    loadAdminDashboard();
});

/************************************************
 * LOAD DASHBOARD
 ************************************************/
async function loadAdminDashboard() {
    await loadOverview();
    await loadUsers();
    await loadVerificationQueue();
    await loadMSME();
    loadAnalytics();
    loadAIMatches();
}

/************************************************
 * OVERVIEW
 ************************************************/
async function loadOverview() {
    try {
        const response = await TechNirmaanAPI.Admin.getStats();
        const stats = response.stats;
        
        document.getElementById("totalUsers").innerText = stats.totalUsers || 0;
        document.getElementById("msmeCount").innerText = stats.msmeCount || 0;
        document.getElementById("pendingVerifications").innerText = stats.pendingVerifications || 0;
        document.getElementById("activeLeadsCount").innerText = stats.activeProjects || 0;
    } catch (error) {
        console.error('Error loading overview:', error);
        // Fallback to demo data
        document.getElementById("totalUsers").innerText = 4;
        document.getElementById("msmeCount").innerText = 2;
        document.getElementById("pendingVerifications").innerText = 2;
        document.getElementById("activeLeadsCount").innerText = 14;
    }
}

/************************************************
 * USER MANAGEMENT
 ************************************************/
async function loadUsers() {
    const table = document.getElementById("userTable");
    if (!table) return;

    try {
        const response = await TechNirmaanAPI.Admin.getUsers();
        adminUsers = response.users || [];
        
        table.innerHTML = "";
        
        adminUsers.forEach((user, index) => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${formatCategory(user.category)}</td>
                <td>${user.msme?.registered ? "Yes" : "No"}</td>
                <td>${user.verificationStatus || 'pending'}</td>
                <td>
                    <button class="btn-small view-btn" data-id="${user._id}">View</button>
                    <button class="btn-small ${user.verificationStatus === 'verified' ? 'success' : 'primary'} verify-btn" data-id="${user._id}">
                        ${user.verificationStatus === 'verified' ? '✓ Verified' : 'Verify'}
                    </button>
                    <button class="btn-small danger block-btn" data-id="${user._id}">
                        ${user.verificationStatus === "blocked" ? "Unblock" : "Block"}
                    </button>
                </td>
            `;
            table.appendChild(row);
        });

        // Event listeners
        document.querySelectorAll(".view-btn").forEach(btn => {
            btn.addEventListener("click", function () {
                const user = adminUsers.find(u => u._id === this.dataset.id);
                if (user) {
                    alert(`Viewing ${user.name}\nEmail: ${user.email}\nCategory: ${formatCategory(user.category)}\nMSME: ${user.msme?.registered ? "Yes" : "No"}\nStatus: ${user.verificationStatus}`);
                }
            });
        });

        document.querySelectorAll(".verify-btn").forEach(btn => {
            btn.addEventListener("click", async function () {
                const userId = this.dataset.id;
                try {
                    await TechNirmaanAPI.Admin.verifyUser(userId, 'verified');
                    showToast(`User verified ✅`);
                    loadUsers();
                    loadOverview();
                } catch (error) {
                    showToast(`Error verifying user ❌`);
                }
            });
        });

        document.querySelectorAll(".block-btn").forEach(btn => {
            btn.addEventListener("click", async function () {
                const userId = this.dataset.id;
                try {
                    await TechNirmaanAPI.Admin.blockUser(userId);
                    showToast(`User status updated`);
                    loadUsers();
                    loadOverview();
                } catch (error) {
                    showToast(`Error updating user ❌`);
                }
            });
        });
    } catch (error) {
        console.error('Error loading users:', error);
        // Fallback to demo data
        loadDemoUsers();
    }
}

function loadDemoUsers() {
    const demoUsers = [
        { name: "Rahul Sharma", email: "rahul@gmail.com", category: "contractor", msme: { registered: true }, verificationStatus: "verified" },
        { name: "Anita Verma", email: "anita@gmail.com", category: "architect", msme: { registered: false }, verificationStatus: "pending" },
        { name: "Suresh Patel", email: "suresh@gmail.com", category: "material-supplier", msme: { registered: true }, verificationStatus: "verified" },
        { name: "Pooja Singh", email: "pooja@gmail.com", category: "client", msme: { registered: false }, verificationStatus: "verified" }
    ];
    
    const table = document.getElementById("userTable");
    table.innerHTML = "";
    
    demoUsers.forEach((user, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${formatCategory(user.category)}</td>
            <td>${user.msme?.registered ? "Yes" : "No"}</td>
            <td>${user.verificationStatus}</td>
            <td>
                <button class="btn-small view-btn" data-index="${index}">View</button>
                <button class="btn-small danger block-btn" data-index="${index}">Block</button>
            </td>
        `;
        table.appendChild(row);
    });
}

function formatCategory(category) {
    if (!category) return '';
    return category.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

/************************************************
 * VERIFICATION QUEUE
 ************************************************/
async function loadVerificationQueue() {
    const container = document.getElementById("verificationQueue");
    if (!container) return;

    try {
        const response = await TechNirmaanAPI.Admin.getVerificationQueue();
        adminVerifications = response.users || [];
        
        container.innerHTML = "";
        
        if (adminVerifications.length === 0) {
            container.innerHTML = '<p>No pending verifications.</p>';
            return;
        }

        adminVerifications.forEach((v) => {
            const card = document.createElement("div");
            card.className = "verification-card";
            card.innerHTML = `
                <h4>${v.name}</h4>
                <p>Email: ${v.email}</p>
                <p>Category: ${formatCategory(v.category)}</p>
                <button class="btn-small success approve-btn" data-id="${v._id}">Approve</button>
                <button class="btn-small danger reject-btn" data-id="${v._id}">Reject</button>
            `;
            container.appendChild(card);
        });

        // Event listeners
        document.querySelectorAll(".approve-btn").forEach(btn => {
            btn.addEventListener("click", async function () {
                const userId = this.dataset.id;
                try {
                    await TechNirmaanAPI.Admin.verifyUser(userId, 'verified');
                    loadVerificationQueue();
                    loadUsers();
                    loadOverview();
                    showToast(`User approved ✅`);
                } catch (error) {
                    showToast(`Error approving user ❌`);
                }
            });
        });

        document.querySelectorAll(".reject-btn").forEach(btn => {
            btn.addEventListener("click", async function () {
                const userId = this.dataset.id;
                try {
                    await TechNirmaanAPI.Admin.verifyUser(userId, 'rejected');
                    loadVerificationQueue();
                    loadOverview();
                    showToast(`User rejected ❌`);
                } catch (error) {
                    showToast(`Error rejecting user ❌`);
                }
            });
        });
    } catch (error) {
        console.error('Error loading verification queue:', error);
        container.innerHTML = '<p>Error loading verification queue. Please ensure the server is running.</p>';
    }
}

/************************************************
 * MSME MANAGEMENT
 ************************************************/
async function loadMSME() {
    try {
        const response = await TechNirmaanAPI.Admin.getMSMEQueue();
        adminMSME = response.users || [];
        
        // Get counts from main stats
        const statsResponse = await TechNirmaanAPI.Admin.getStats();
        const stats = statsResponse.stats;
        
        document.getElementById("totalMSMECount").innerText = stats.msmeCount || adminMSME.length;
        document.getElementById("verifiedMSMECount").innerText = 
            adminMSME.filter(m => m.msme?.status === "verified").length;
        document.getElementById("pendingMSMECount").innerText = 
            adminMSME.filter(m => m.msme?.status === "pending").length;
        document.getElementById("rejectedMSMECount").innerText = 
            adminMSME.filter(m => m.msme?.status === "rejected").length;

        const list = document.getElementById("msmeListAdmin");
        list.innerHTML = "";

        if (adminMSME.length === 0) {
            list.innerHTML = '<p>No pending MSME verifications.</p>';
            return;
        }

        adminMSME.forEach(m => {
            const div = document.createElement("div");
            div.className = "msme-card";
            div.innerHTML = `
                <strong>${m.name}</strong>
                <p>MSME Number: ${m.msme?.number || 'N/A'}</p>
                <span>Status: ${m.msme?.status || 'pending'}</span>
                <div style="margin-top: 0.5rem;">
                    <button class="btn-small success msme-approve-btn" data-id="${m._id}">Approve</button>
                    <button class="btn-small danger msme-reject-btn" data-id="${m._id}">Reject</button>
                </div>
            `;
            list.appendChild(div);
        });

        // Event listeners
        document.querySelectorAll(".msme-approve-btn").forEach(btn => {
            btn.addEventListener("click", async function () {
                const userId = this.dataset.id;
                try {
                    await TechNirmaanAPI.Admin.verifyMSME(userId, 'verified');
                    showToast(`MSME approved ✅`);
                    loadMSME();
                } catch (error) {
                    showToast(`Error approving MSME ❌`);
                }
            });
        });

        document.querySelectorAll(".msme-reject-btn").forEach(btn => {
            btn.addEventListener("click", async function () {
                const userId = this.dataset.id;
                try {
                    await TechNirmaanAPI.Admin.verifyMSME(userId, 'rejected');
                    showToast(`MSME rejected ❌`);
                    loadMSME();
                } catch (error) {
                    showToast(`Error rejecting MSME ❌`);
                }
            });
        });
    } catch (error) {
        console.error('Error loading MSME:', error);
        // Fallback to demo data
        document.getElementById("totalMSMECount").innerText = 3;
        document.getElementById("verifiedMSMECount").innerText = 1;
        document.getElementById("pendingMSMECount").innerText = 1;
        document.getElementById("rejectedMSMECount").innerText = 1;
        
        const list = document.getElementById("msmeListAdmin");
        list.innerHTML = '<p>Start the server to view MSME registrations.</p>';
    }
}

/************************************************
 * ANALYTICS (CHART.JS)
 ************************************************/
async function loadAnalytics() {
    try {
        const response = await TechNirmaanAPI.Admin.getStats();
        const stats = response.stats;
        
        document.getElementById("avgCompletion").innerText = "81%";
        document.getElementById("totalConversations").innerText = stats.totalOrders || 0;
        document.getElementById("totalEstimations").innerText = "47";
        document.getElementById("avgRating").innerText = "4.7";

        if (typeof Chart === "undefined") return;

        // User Growth from API
        const userGrowth = stats.userGrowth || [];
        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const growthLabels = userGrowth.map(g => months[g._id - 1] || 'N/A');
        const growthData = userGrowth.map(g => g.count);

        new Chart(document.getElementById("userGrowthChart"), {
            type: "line",
            data: {
                labels: growthLabels.length > 0 ? growthLabels : ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
                datasets: [{
                    label: "New Users",
                    data: growthData.length > 0 ? growthData : [10, 25, 45, 70, 100, 120],
                    borderColor: "#3b82f6",
                    backgroundColor: "rgba(59, 130, 246, 0.2)",
                    fill: true,
                    tension: 0.4,
                    borderWidth: 2
                }]
            },
            options: { responsive: true, scales: { y: { beginAtZero: true } } }
        });

        // Category Distribution from API
        const catDist = stats.categoryDistribution || [];
        const catLabels = catDist.map(c => formatCategory(c._id));
        const catData = catDist.map(c => c.count);

        new Chart(document.getElementById("categoryChart"), {
            type: "pie",
            data: {
                labels: catLabels.length > 0 ? catLabels : ["Contractors", "Clients", "Suppliers", "Professionals"],
                datasets: [{
                    data: catData.length > 0 ? catData : [45, 25, 15, 15],
                    backgroundColor: ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899"]
                }]
            },
            options: { responsive: true }
        });
    } catch (error) {
        console.error('Error loading analytics:', error);
        loadDemoAnalytics();
    }
}

function loadDemoAnalytics() {
    document.getElementById("avgCompletion").innerText = "81%";
    document.getElementById("totalConversations").innerText = "163";
    document.getElementById("totalEstimations").innerText = "47";
    document.getElementById("avgRating").innerText = "4.7";

    if (typeof Chart === "undefined") return;

    new Chart(document.getElementById("userGrowthChart"), {
        type: "line",
        data: {
            labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
            datasets: [{
                label: "New Users",
                data: [10, 25, 45, 70, 100, 120, 150],
                borderColor: "#3b82f6",
                backgroundColor: "rgba(59, 130, 246, 0.2)",
                fill: true,
                tension: 0.4,
                borderWidth: 2
            }]
        },
        options: { responsive: true, scales: { y: { beginAtZero: true } } }
    });

    new Chart(document.getElementById("categoryChart"), {
        type: "pie",
        data: {
            labels: ["Contractors", "Clients", "Suppliers", "Professionals"],
            datasets: [{
                data: [45, 25, 15, 15],
                backgroundColor: ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"]
            }]
        },
        options: { responsive: true }
    });
}

/************************************************
 * AI MATCHING (DEMO)
 ************************************************/
function loadAIMatches() {
    const container = document.getElementById("aiMatchesMonitor");
    if (!container) return;

    // Demo AI leads
    const aiLeads = [
        { project: "Residential Building – Pune", category: "Contractor", budget: 4500000, location: "Pune" },
        { project: "Office Interior – Delhi", category: "Interior Designer", budget: 1200000, location: "Delhi" },
        { project: "Shop Renovation – Mumbai", category: "Painter", budget: 250000, location: "Mumbai" }
    ];

    container.innerHTML = "";

    aiLeads.forEach((lead) => {
        const matchedCount = Math.floor(Math.random() * 5) + 2; // Random 2-6 matches

        const card = document.createElement("div");
        card.className = "verification-card";

        card.innerHTML = `
            <h4>${lead.project}</h4>
            <p><strong>Required:</strong> ${lead.category}</p>
            <p><strong>Budget:</strong> ₹${lead.budget.toLocaleString()}</p>
            <p><strong>Location:</strong> ${lead.location}</p>
            <p><strong>AI Matches Found:</strong> ${matchedCount} professionals</p>
            <button class="btn-small primary" onclick="alert('AI matching feature - View matched professionals for this project')">View Matches</button>
        `;

        container.appendChild(card);
    });
}

/************************************************
 * LOGOUT
 ************************************************/
function logout() {
    TechNirmaanAPI.Auth.logout();
}
