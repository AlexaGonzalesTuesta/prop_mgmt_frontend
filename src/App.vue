<template>
  <div class="app">
    <nav class="navbar">
      <router-link to="/" class="nav-brand">
        <span class="brand-icon">&#9750;</span>
        <span class="brand-text">PropManager</span>
      </router-link>
      <router-link to="/properties/new" class="nav-btn">+ New Property</router-link>
    </nav>
    <main class="main-content">
      <router-view />
    </main>
    <footer class="footer">
      <p>PropManager &mdash; Property Management App &mdash; MGMT 545</p>
    </footer>
  </div>
</template>

<style>
/* ========== RESET & GLOBALS ========== */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

:root {
  --green-50: #f0f7f4;
  --green-100: #d9ede2;
  --green-200: #b3dbc5;
  --green-300: #7cc49e;
  --green-400: #4aad78;
  --green-500: #2e8b57;
  --green-600: #236b43;
  --green-700: #1a5234;
  --green-800: #133d27;
  --green-900: #0d2a1b;

  --neutral-50: #f8f9fa;
  --neutral-100: #f1f3f5;
  --neutral-200: #e9ecef;
  --neutral-300: #dee2e6;
  --neutral-400: #ced4da;
  --neutral-500: #adb5bd;
  --neutral-600: #868e96;
  --neutral-700: #495057;
  --neutral-800: #343a40;
  --neutral-900: #212529;

  --red-500: #c0392b;
  --red-100: #fde8e8;
  --amber-500: #d4a017;
  --amber-100: #fef9e7;

  --font-display: 'Playfair Display', Georgia, serif;
  --font-body: 'DM Sans', system-ui, sans-serif;

  --shadow-sm: 0 1px 3px rgba(0,0,0,0.08);
  --shadow-md: 0 4px 12px rgba(0,0,0,0.1);
  --shadow-lg: 0 8px 30px rgba(0,0,0,0.12);

  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 16px;
}

body {
  font-family: var(--font-body);
  background: var(--green-50);
  color: var(--neutral-800);
  line-height: 1.6;
  min-height: 100vh;
}

a {
  text-decoration: none;
  color: inherit;
}

/* ========== NAVBAR ========== */
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 32px;
  background: var(--green-700);
  color: white;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: var(--shadow-md);
}

.nav-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  color: white;
  transition: opacity 0.2s;
}

.nav-brand:hover {
  opacity: 0.85;
}

.brand-icon {
  font-size: 28px;
}

.brand-text {
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.5px;
}

.nav-btn {
  display: inline-flex;
  align-items: center;
  padding: 10px 20px;
  background: var(--green-400);
  color: white;
  border-radius: var(--radius-sm);
  font-weight: 600;
  font-size: 14px;
  transition: background 0.2s, transform 0.15s;
}

.nav-btn:hover {
  background: var(--green-300);
  transform: translateY(-1px);
}

/* ========== MAIN ========== */
.main-content {
  max-width: 1100px;
  margin: 0 auto;
  padding: 32px 24px;
  min-height: calc(100vh - 140px);
}

/* ========== FOOTER ========== */
.footer {
  text-align: center;
  padding: 20px;
  color: var(--neutral-500);
  font-size: 13px;
  border-top: 1px solid var(--neutral-200);
  background: white;
}

/* ========== SHARED COMPONENTS ========== */
.card {
  background: white;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--neutral-200);
  transition: box-shadow 0.2s, transform 0.15s;
}

.card:hover {
  box-shadow: var(--shadow-md);
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 20px;
  border: none;
  border-radius: var(--radius-sm);
  font-family: var(--font-body);
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.2s, transform 0.15s, opacity 0.2s;
}

.btn:hover {
  transform: translateY(-1px);
}

.btn:active {
  transform: translateY(0);
}

.btn-primary {
  background: var(--green-500);
  color: white;
}

.btn-primary:hover {
  background: var(--green-600);
}

.btn-secondary {
  background: var(--neutral-200);
  color: var(--neutral-700);
}

.btn-secondary:hover {
  background: var(--neutral-300);
}

.btn-danger {
  background: var(--red-500);
  color: white;
}

.btn-danger:hover {
  background: #a93226;
}

.btn-sm {
  padding: 6px 14px;
  font-size: 13px;
}

/* ========== FORMS ========== */
.form-group {
  margin-bottom: 18px;
}

.form-group label {
  display: block;
  font-weight: 600;
  font-size: 13px;
  color: var(--neutral-700);
  margin-bottom: 6px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 10px 14px;
  border: 1.5px solid var(--neutral-300);
  border-radius: var(--radius-sm);
  font-family: var(--font-body);
  font-size: 15px;
  color: var(--neutral-800);
  background: white;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--green-400);
  box-shadow: 0 0 0 3px rgba(46, 139, 87, 0.15);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

/* ========== ALERTS ========== */
.alert {
  padding: 12px 18px;
  border-radius: var(--radius-sm);
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 20px;
  animation: slideDown 0.3s ease;
}

.alert-success {
  background: var(--green-100);
  color: var(--green-700);
  border: 1px solid var(--green-200);
}

.alert-error {
  background: var(--red-100);
  color: var(--red-500);
  border: 1px solid #f5c6cb;
}

@keyframes slideDown {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ========== PAGE HEADERS ========== */
.page-header {
  margin-bottom: 28px;
}

.page-header h1 {
  font-family: var(--font-display);
  font-size: 32px;
  color: var(--green-800);
  font-weight: 700;
}

.page-header p {
  color: var(--neutral-600);
  margin-top: 4px;
  font-size: 15px;
}

/* ========== BADGE ========== */
.badge {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.3px;
}

.badge-green {
  background: var(--green-100);
  color: var(--green-600);
}

/* ========== LOADING ========== */
.loading {
  text-align: center;
  padding: 60px 20px;
  color: var(--neutral-500);
}

.spinner {
  display: inline-block;
  width: 36px;
  height: 36px;
  border: 3px solid var(--neutral-200);
  border-top-color: var(--green-500);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin-bottom: 12px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.empty-state {
  text-align: center;
  padding: 48px 20px;
  color: var(--neutral-500);
}

.empty-state p {
  font-size: 15px;
}
</style>
