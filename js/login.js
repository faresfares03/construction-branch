/*
 * واجهة تسجيل الدخول - فرع الإنشاءات
 * تنبيه: هذه حماية واجهة فقط؛ كلمة المرور موجودة في JavaScript ويمكن استخراجها.
 * غيّر قيمة ACCESS_PASSWORD إلى كلمة المرور التي تريدها.
 */
(() => {
    'use strict';

    const ACCESS_PASSWORD = 'Branch@2026'; // غيّر كلمة المرور من هنا
    const SESSION_KEY = 'branch_construction_authenticated';

    const loginScreen = document.getElementById('loginScreen');
    const loginForm = document.getElementById('loginForm');
    const passwordInput = document.getElementById('passwordInput');
    const loginError = document.getElementById('loginError');
    const togglePassword = document.getElementById('togglePassword');
    const app = document.getElementById('app');

    if (!loginScreen || !loginForm || !passwordInput || !app) {
        console.error('Login: تعذر العثور على عناصر واجهة تسجيل الدخول.');
        return;
    }

    function showApp() {
        loginScreen.classList.add('hidden');
        app.classList.remove('hidden');
        addLogoutButton();
    }

    function showLogin() {
        app.classList.add('hidden');
        loginScreen.classList.remove('hidden');
        passwordInput.value = '';
        if (loginError) loginError.classList.add('hidden');
        passwordInput.focus();
    }

    function addLogoutButton() {
        const actions = document.querySelector('header .flex.items-center.gap-2');
        if (!actions || document.getElementById('logoutBtn')) return;

        const button = document.createElement('button');
        button.id = 'logoutBtn';
        button.type = 'button';
        button.className = 'secondary-btn';
        button.textContent = 'تسجيل الخروج';
        button.addEventListener('click', () => {
            sessionStorage.removeItem(SESSION_KEY);
            showLogin();
        });

        actions.appendChild(button);
    }

    loginForm.addEventListener('submit', (event) => {
        event.preventDefault();

        if (passwordInput.value === ACCESS_PASSWORD) {
            sessionStorage.setItem(SESSION_KEY, 'true');
            if (loginError) loginError.classList.add('hidden');
            showApp();
        } else {
            if (loginError) loginError.classList.remove('hidden');
            passwordInput.select();
        }
    });

    if (togglePassword) {
        togglePassword.addEventListener('click', () => {
            const isHidden = passwordInput.type === 'password';
            passwordInput.type = isHidden ? 'text' : 'password';
            togglePassword.textContent = isHidden ? 'إخفاء' : 'إظهار';
        });
    }

    if (sessionStorage.getItem(SESSION_KEY) === 'true') {
        showApp();
    } else {
        showLogin();
    }
})();
