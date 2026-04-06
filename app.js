// Configuration
const API_BASE = 'http://localhost:8080/mediguard_backend/';

// Utility: Authentication Check
function checkAuth() {
    const userId = localStorage.getItem('user_id');
    const path = window.location.pathname;
    const isAuthPage = path.endsWith('index.html') || path === '/' || path.endsWith('/');
    
    if (!userId && !isAuthPage) {
        window.location.href = 'index.html';
    } else if (userId && isAuthPage) {
        window.location.href = 'dashboard.html';
    }
}

function getUserId() {
    return localStorage.getItem('user_id');
}

function setUserId(id) {
    localStorage.setItem('user_id', id);
}

function logout() {
    localStorage.removeItem('user_id');
    window.location.href = 'index.html';
}

// Global API Helper
async function apiGet(endpoint, params = {}) {
    const url = new URL(API_BASE + endpoint);
    Object.keys(params).forEach(key => url.searchParams.append(key, params[key]));
    
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Network response was not ok');
        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        return { success: false, message: 'Server communication failed: ' + error.message };
    }
}

async function apiPost(endpoint, data) {
    try {
        const formData = new FormData();
        Object.keys(data).forEach(key => formData.append(key, data[key]));

        const response = await fetch(API_BASE + endpoint, {
            method: 'POST',
            body: formData
        });
        
        if (!response.ok) throw new Error('Network response was not ok');
        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        return { success: false, message: 'Server communication failed: ' + error.message };
    }
}

// UI Alert Helper
function showAlert(elementId, type, message) {
    const el = document.getElementById(elementId);
    if (!el) return;
    el.className = `alert ${type}`;
    el.innerText = message;
    el.style.display = 'block';
    setTimeout(() => {
        el.style.display = 'none';
    }, 5000);
}

// Date formatter
function formatDate(dateStr) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateStr).toLocaleDateString(undefined, options);
}

function getExpiryStatus(expiryDate) {
    const today = new Date();
    const exp = new Date(expiryDate);
    const diffTime = Math.abs(exp - today);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
    
    if (exp < today) return { class: 'danger', label: 'Expired' };
    if (diffDays <= 30) return { class: 'warning', label: 'Risk (Expires Soon)' };
    return { class: 'safe', label: 'Safe' };
}

// Attach logout to any button with .logout-btn
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    
    document.querySelectorAll('.logout-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            logout();
        });
    });
});
