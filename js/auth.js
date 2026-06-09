import { checkEmptyFields, checkMinLength, checkEmail, showErrors, showMessage } from './utilities.js';

const STORAGE_USERS = 'sahabat_users';
const STORAGE_SESSION = 'sahabat_session';

async function hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

function getUsers() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_USERS)) || [];
    } catch {
        return [];
    }
}

function saveUsers(users) {
    localStorage.setItem(STORAGE_USERS, JSON.stringify(users));
}

function getSession() {
    try {
        return JSON.parse(sessionStorage.getItem(STORAGE_SESSION)) || null;
    } catch {
        return null;
    }
}

function setSession(session) {
    sessionStorage.setItem(STORAGE_SESSION, JSON.stringify(session));
}

export function clearSession() {
    sessionStorage.removeItem(STORAGE_SESSION);
}

export async function signupUser(formData) {
    const errors = [];
    const email = formData.get('email')?.trim();
    const username = formData.get('username')?.trim();
    const password = formData.get('password');

    errors.push(...checkEmptyFields(['email', 'username', 'password']));
    errors.push(...checkMinLength({ username: 4, password: 6 }));
    errors.push(...checkEmail({ email }));

    if (errors.length > 0) {
        return { success: false, errors };
    }

    const users = getUsers();
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
        return { success: false, errors: ['Email is already registered'] };
    }

    const hashedPassword = await hashPassword(password);
    const newUser = {
        email,
        username,
        password: hashedPassword,
        joinDate: new Date().toISOString()
    };

    users.push(newUser);
    saveUsers(users);

    return { success: true, message: 'Registration successful. Please log in.' };
}

export async function loginUser(formData) {
    const email = formData.get('email')?.trim();
    const password = formData.get('password');

    if (!email || !password) {
        return { success: false, errors: ['Email and password are required'] };
    }

    const users = getUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!user) {
        return { success: false, errors: ['Invalid email or password'] };
    }

    const hashedPassword = await hashPassword(password);
    if (user.password !== hashedPassword) {
        return { success: false, errors: ['Invalid email or password'] };
    }

    setSession({ email: user.email, username: user.username, loginTime: new Date().toISOString() });
    return { success: true, message: 'Login successful' };
}

export function logoutUser() {
    clearSession();
    window.location.href = 'login.html';
}

export function requireAuth() {
    const session = getSession();
    if (!session) {
        window.location.href = 'login.html';
        return null;
    }
    return session;
}

export function getCurrentUser() {
    return getSession();
}

export function initNavbar() {
    const navPlaceholder = document.getElementById('navbar-placeholder');
    if (!navPlaceholder) return;

    const session = getSession();
    const isLoggedIn = !!session;

    const authLinks = isLoggedIn
        ? `<li class="nav-item"><a class="nav-link" href="dashboard.html">Dashboard</a></li>
           <li class="nav-item"><a class="nav-link" href="#" id="logout-link">Keluar</a></li>`
        : `<li class="nav-item"><a class="nav-link" href="login.html">Masuk</a></li>
           <li class="nav-item"><a class="nav-link" href="signup.html">Daftar Baru</a></li>`;

    navPlaceholder.innerHTML = `
        <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
            <div class="container">
                <a class="navbar-brand" href="index.html">
                    <img src="img/logo-black.svg" alt="Logo" width="120" height="40" style="filter:invert(1)">
                </a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNav">
                    <ul class="navbar-nav ms-auto">
                        <li class="nav-item"><a class="nav-link" href="index.html">Beranda</a></li>
                        ${authLinks}
                    </ul>
                </div>
            </div>
        </nav>
    `;

    const logoutLink = document.getElementById('logout-link');
    if (logoutLink) {
        logoutLink.addEventListener('click', (e) => {
            e.preventDefault();
            logoutUser();
        });
    }
}

export function initFooter() {
    const footerPlaceholder = document.getElementById('footer-placeholder');
    if (!footerPlaceholder) return;

    footerPlaceholder.innerHTML = `
        <footer class="footer mt-auto py-3 bg-light border-top">
            <div class="container text-center">
                <span class="text-muted">&copy; ${new Date().getFullYear()} Sahabat Pemerintah Kota Bogor. All rights reserved.</span>
            </div>
        </footer>
    `;
}

export { showErrors, showMessage };
