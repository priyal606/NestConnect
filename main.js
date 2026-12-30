// ==========================================
// 1. INITIAL DEMO DATA & LOCALSTORAGE SETUP
// ==========================================
const STORAGE_KEY = 'nestconnect_data_v1';

const defaultData = {
  residents: [
    { id: 'RES-101', name: 'Aarav Sharma', block: 'A', flat: '101', phone: '9876543210', email: 'aarav.a101@nestconnect.demo' },
    { id: 'RES-102', name: 'Priya Nair', block: 'B', flat: '204', phone: '9876543211', email: 'priya.b204@nestconnect.demo' },
    { id: 'RES-103', name: 'Rohan Mehta', block: 'C', flat: '302', phone: '9876543212', email: 'rohan.c302@nestconnect.demo' }
  ],
  complaints: [
    { id: 'CMP-1001', residentId: 'RES-101', residentName: 'Aarav Sharma (A-101)', title: 'Kitchen Sink Leakage', category: 'Plumbing', description: 'Water dripping continuously under the sink pipe.', date: '2026-12-26', status: 'In Progress' },
    { id: 'CMP-1002', residentId: 'RES-102', residentName: 'Priya Nair (B-204)', title: 'Corridor Tube Light Flickering', category: 'Electricity', description: '2nd floor lobby light near lift needs replacement.', date: '2026-12-28', status: 'Submitted' },
    { id: 'CMP-1003', residentId: 'RES-101', residentName: 'Aarav Sharma (A-101)', title: 'Garbage Chute Cleaning', category: 'Cleaning', description: 'Block A shaft needs sanitization.', date: '2026-12-20', status: 'Resolved' }
  ],
  bookings: [
    { id: 'BKG-201', residentId: 'RES-101', residentName: 'Aarav Sharma (A-101)', facility: 'Community Hall', date: '2027-01-05', slot: '18:00 - 21:00', status: 'Approved' },
    { id: 'BKG-202', residentId: 'RES-102', residentName: 'Priya Nair (B-204)', facility: 'Badminton Court', date: '2027-01-02', slot: '07:00 - 09:00', status: 'Pending' }
  ],
  visitors: [
    { id: 'VIS-301', residentId: 'RES-101', residentName: 'Aarav Sharma (A-101)', visitorName: 'Vikram Rao', phone: '9123456780', purpose: 'Family Visit', date: '2026-12-31', status: 'Approved' },
    { id: 'VIS-302', residentId: 'RES-103', residentName: 'Rohan Mehta (C-302)', visitorName: 'UrbanClap Technician', phone: '9123456789', purpose: 'AC Service', date: '2027-01-02', status: 'Pending' }
  ],
  bills: [
    { id: 'BILL-2026-11', residentId: 'RES-101', month: 'November 2026', amount: 3500, status: 'Paid', paidDate: '2026-11-08', method: 'UPI', ref: 'UPI-449102' },
    { id: 'BILL-2026-12', residentId: 'RES-101', month: 'December 2026', amount: 3500, status: 'Pending', paidDate: '', method: '', ref: '' },
    { id: 'BILL-2026-12B', residentId: 'RES-102', month: 'December 2026', amount: 3800, status: 'Pending', paidDate: '', method: '', ref: '' },
    { id: 'BILL-2026-12C', residentId: 'RES-103', month: 'December 2026', amount: 3500, status: 'Paid', paidDate: '2026-12-05', method: 'Card', ref: 'CARD-8812' }
  ],
  announcements: [
    { id: 'ANN-1', title: 'Overhead Water Tank Cleaning', category: 'Maintenance', date: '2026-12-29', important: true, content: 'Water supply will be paused on Jan 3 from 10:00 AM to 2:00 PM for annual tank cleaning.' },
    { id: 'ANN-2', title: 'New Year Eve Community Gathering', category: 'Celebration', date: '2026-12-27', important: true, content: 'Join us at the Clubhouse Lawn at 8:00 PM on Dec 31 for music and dinner.' },
    { id: 'ANN-3', title: 'Monthly AGM Meeting', category: 'Meeting', date: '2026-12-22', important: false, content: 'Committee review scheduled for Sunday at 11:00 AM in the Community Hall.' }
  ]
};

function loadData() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));
    return JSON.parse(JSON.stringify(defaultData));
  }
  return JSON.parse(saved);
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

let appData = loadData();
let currentUser = null; // { role: 'resident' | 'admin', residentId?: string }
let currentView = 'dashboard';

// ==========================================
// 2. THEME & AUTHENTICATION
// ==========================================
const themeToggleBtn = document.getElementById('theme-toggle');
if (localStorage.getItem('nestconnect_theme') === 'dark') {
  document.body.classList.add('dark-mode');
  themeToggleBtn.textContent = '☀️ Light Mode';
}

themeToggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  localStorage.setItem('nestconnect_theme', isDark ? 'dark' : 'light');
  themeToggleBtn.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
});

function populateLoginResidents() {
  const select = document.getElementById('login-resident');
  select.innerHTML = appData.residents
    .map(r => `<option value="${r.id}">${r.name} (Block ${r.block}-${r.flat})</option>`)
    .join('');
}
populateLoginResidents();

document.getElementById('login-role').addEventListener('change', (e) => {
  const resGroup = document.getElementById('resident-select-group');
  resGroup.classList.toggle('hidden', e.target.value === 'admin');
});

document.getElementById('login-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const role = document.getElementById('login-role').value;
  const password = document.getElementById('login-password').value.trim();
  const errorEl = document.getElementById('login-error');

  if (!password) {
    errorEl.textContent = 'Please enter the demo password.';
    return;
  }
  errorEl.textContent = '';

  if (role === 'resident') {
    const residentId = document.getElementById('login-resident').value;
    currentUser = { role: 'resident', residentId };
  } else {
    currentUser = { role: 'admin' };
  }

  document.getElementById('login-screen').classList.add('hidden');
  document.getElementById('app-shell').classList.remove('hidden');
  initPortal();
});

document.getElementById('logout-btn').addEventListener('click', () => {
  currentUser = null;
  document.getElementById('app-shell').classList.add('hidden');
  document.getElementById('login-screen').classList.remove('hidden');
});

document.getElementById('reset-demo-btn').addEventListener('click', () => {
  localStorage.removeItem(STORAGE_KEY);
  appData = loadData();
  populateLoginResidents();
  alert('Demo data has been reset to defaults.');
});

// ==========================================
// 3. NAVIGATION & PORTAL INITIALIZATION
// ==========================================
function getActiveResident() {
  return appData.residents.find(r => r.id === currentUser.residentId);
}

function initPortal() {
  const navEl = document.getElementById('sidebar-nav');
  const roleBadge = document.getElementById('role-badge');
  const greeting = document.getElementById('user-greeting');

  const navItems = currentUser.role === 'resident'
    ? [
        { id: 'dashboard', label: '📊 Dashboard' },
        { id: 'complaints', label: '🛠️ Complaints' },
        { id: 'bookings', label: '🏊 Facility Booking' },
        { id: 'visitors', label: '🪪 Visitor Passes' },
        { id: 'billing', label: '💳 Maintenance Bills' },
        { id: 'announcements', label: '📢 Announcements' },
        { id: 'profile', label: '👤 My Profile' }
      ]
    : [
        { id: 'dashboard', label: '📈 Admin Analytics' },
        { id: 'residents', label: '🏘️ Manage Residents' },
        { id: 'complaints', label: '🛠️ Manage Complaints' },
        { id: 'bookings', label: '📅 Facility Approvals' },
        { id: 'visitors', label: '🪪 Visitor Approvals' },
        { id: 'billing', label: '💰 Maintenance Dues' },
        { id: 'announcements', label: '📢 Notices & Events' }
      ];

  if (currentUser.role === 'resident') {
    const res = getActiveResident();
    roleBadge.textContent = 'Resident';
    greeting.textContent = `${res.name} | Block ${res.block}-${res.flat}`;
  } else {
    roleBadge.textContent = 'Administrator';
    greeting.textContent = 'Society Admin Office';
  }

  navEl.innerHTML = navItems
    .map(item => `<button class="nav-item" data-view="${item.id}">${item.label}</button>`)
    .join('');

  navEl.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  switchView('dashboard');
}

function switchView(viewId) {
  currentView = viewId;
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === viewId);
  });

  const titles = {
    dashboard: currentUser.role === 'admin' ? 'Admin Dashboard & Analytics' : 'Resident Dashboard',
    complaints: 'Maintenance Complaints',
    bookings: 'Shared Facility Bookings',
    visitors: 'Visitor Entry Management',
    billing: 'Maintenance Billing & Receipts',
    announcements: 'Community Announcements',
    profile: 'Resident Profile',
    residents: 'Registered Residents Directory'
  };
  document.getElementById('page-title').textContent = titles[viewId] || 'Portal';

  const container = document.getElementById('view-container');
  if (currentUser.role === 'resident') {
    renderResidentView(viewId, container);
  } else {
    renderAdminView(viewId, container);
  }
}

// ==========================================
// 4. RESIDENT VIEWS
// ==========================================
function renderResidentView(view, container) {
  const res = getActiveResident();

  if (view === 'dashboard') {
    const myComplaints = appData.complaints.filter(c => c.residentId === res.id && c.status !== 'Resolved' && c.status !== 'Closed');
    const myBookings = appData.bookings.filter(b => b.residentId === res.id);
    const myVisitors = appData.visitors.filter(v => v.residentId === res.id);
    const pendingDues = appData.bills
      .filter(b => b.residentId === res.id && b.status === 'Pending')
      .reduce((sum, b) => sum + b.amount, 0);
    const importantNotices = appData.announcements.filter(a => a.important);

    container.innerHTML = `
      <div class="stats-grid">
        <div class="stat-card"><h4>Pending Complaints</h4><div class="stat-value">${myComplaints.length}</div></div>
        <div class="stat-card"><h4>Facility Bookings</h4><div class="stat-value">${myBookings.length}</div></div>
        <div class="stat-card"><h4>Visitor Requests</h4><div class="stat-value">${myVisitors.length}</div></div>
        <div class="stat-card"><h4>Pending Dues</h4><div class="stat-value">₹${pendingDues}</div></div>
      </div>

      <div class="card">
        <h3>🚨 Important Community Notices</h3>
        ${importantNotices.length ? importantNotices.map(n => `
          <div class="notice-item notice-important">
            <div class="notice-meta">${n.category} • ${n.date}</div>
            <strong>${n.title}</strong>
            <p>${n.content}</p>
          </div>
        `).join('') : '<p>No urgent notices right now.</p>'}
      </div>

      <div class="card">
        <h3>Recent Maintenance Complaints</h3>
        ${renderComplaintsTable(appData.complaints.filter(c => c.residentId === res.id), false)}
      </div>
    `;
  }

  else if (view === 'complaints') {
    const myComplaints = appData.complaints.filter(c => c.residentId === res.id);
    container.innerHTML = `
      <div class="two-col-grid">
        <div class="card">
          <h3>Raise New Complaint</h3>
          <form id="complaint-form">
            <div class="form-group">
              <label>Title</label>
              <input type="text" id="cmp-title" placeholder="e.g., Bathroom tap leaking" required />
            </div>
            <div class="form-group">
              <label>Category</label>
              <select id="cmp-category">
                <option value="Plumbing">Plumbing</option>
                <option value="Electricity">Electricity</option>
                <option value="Cleaning">Cleaning</option>
                <option value="Security">Security</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div class="form-group">
              <label>Description</label>
              <textarea id="cmp-desc" placeholder="Describe the issue clearly..." required></textarea>
            </div>
            <button type="submit" class="btn btn-primary btn-full">Submit Complaint</button>
          </form>
        </div>

        <div class="card">
          <h3>My Complaint History</h3>
          ${renderComplaintsTable(myComplaints, false)}
        </div>
      </div>
    `;

    document.getElementById('complaint-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const newCmp = {
        id: 'CMP-' + Math.floor(1000 + Math.random() * 9000),
        residentId: res.id,
        residentName: `${res.name} (${res.block}-${res.flat})`,
        title: document.getElementById('cmp-title').value.trim(),
        category: document.getElementById('cmp-category').value,
        description: document.getElementById('cmp-desc').value.trim(),
        date: new Date().toISOString().split('T')[0],
        status: 'Submitted'
      };
      appData.complaints.unshift(newCmp);
      saveData(appData);
      switchView('complaints');
    });
  }

  else if (view === 'bookings') {
    const myBookings = appData.bookings.filter(b => b.residentId === res.id);
    container.innerHTML = `
      <div class="two-col-grid">
        <div class="card">
          <h3>Book Shared Facility</h3>
          <form id="booking-form">
            <div class="form-group">
              <label>Facility</label>
              <select id="bkg-facility">
                <option value="Swimming Pool">Swimming Pool</option>
                <option value="Gymnasium">Gymnasium</option>
                <option value="Community Hall">Community Hall</option>
                <option value="Badminton Court">Badminton Court</option>
              </select>
            </div>
            <div class="form-group">
              <label>Date</label>
              <input type="date" id="bkg-date" required />
            </div>
            <div class="form-group">
              <label>Time Slot</label>
              <select id="bkg-slot">
                <option value="07:00 - 09:00">07:00 - 09:00 (Morning)</option>
                <option value="10:00 - 13:00">10:00 - 13:00 (Forenoon)</option>
                <option value="16:00 - 18:00">16:00 - 18:00 (Evening)</option>
                <option value="18:00 - 21:00">18:00 - 21:00 (Night)</option>
              </select>
            </div>
            <p id="bkg-error" class="error-msg"></p>
            <button type="submit" class="btn btn-primary btn-full">Request Booking</button>
          </form>
        </div>

        <div class="card">
          <h3>My Facility Bookings</h3>
          ${renderBookingsTable(myBookings, false)}
        </div>
      </div>
    `;

    document.getElementById('booking-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const facility = document.getElementById('bkg-facility').value;
      const date = document.getElementById('bkg-date').value;
      const slot = document.getElementById('bkg-slot').value;
      const errorEl = document.getElementById('bkg-error');

      // Prevent overlapping bookings for same facility, date, and time slot
      const conflict = appData.bookings.some(
        b => b.facility === facility && b.date === date && b.slot === slot && b.status !== 'Rejected'
      );
      if (conflict) {
        errorEl.textContent = `Slot conflict: ${facility} is already booked/requested for ${date} (${slot}).`;
        return;
      }

      appData.bookings.unshift({
        id: 'BKG-' + Math.floor(100 + Math.random() * 900),
        residentId: res.id,
        residentName: `${res.name} (${res.block}-${res.flat})`,
        facility,
        date,
        slot,
        status: 'Pending'
      });
      saveData(appData);
      switchView('bookings');
    });
  }

  else if (view === 'visitors') {
    const myVisitors = appData.visitors.filter(v => v.residentId === res.id);
    container.innerHTML = `
      <div class="two-col-grid">
        <div class="card">
          <h3>Pre-Approve Visitor Entry</h3>
          <form id="visitor-form">
            <div class="form-group">
              <label>Visitor Name</label>
              <input type="text" id="vis-name" placeholder="Full Name" required />
            </div>
            <div class="form-group">
              <label>Contact Number</label>
              <input type="tel" id="vis-phone" placeholder="10-digit mobile number" pattern="[0-9]{10}" required />
            </div>
            <div class="form-group">
              <label>Purpose of Visit</label>
              <input type="text" id="vis-purpose" placeholder="e.g., Guest, Delivery, Plumber" required />
            </div>
            <div class="form-group">
              <label>Expected Visit Date</label>
              <input type="date" id="vis-date" required />
            </div>
            <button type="submit" class="btn btn-primary btn-full">Generate Visitor Request</button>
          </form>
        </div>

        <div class="card">
          <h3>My Visitor Passes</h3>
          ${renderVisitorsTable(myVisitors, false)}
        </div>
      </div>
    `;

    document.getElementById('visitor-form').addEventListener('submit', (e) => {
      e.preventDefault();
      appData.visitors.unshift({
        id: 'VIS-' + Math.floor(100 + Math.random() * 900),
        residentId: res.id,
        residentName: `${res.name} (${res.block}-${res.flat})`,
        visitorName: document.getElementById('vis-name').value.trim(),
        phone: document.getElementById('vis-phone').value.trim(),
        purpose: document.getElementById('vis-purpose').value.trim(),
        date: document.getElementById('vis-date').value,
        status: 'Pending'
      });
      saveData(appData);
      switchView('visitors');
    });
  }

  else if (view === 'billing') {
    const myBills = appData.bills.filter(b => b.residentId === res.id);
    const outstanding = myBills.filter(b => b.status === 'Pending').reduce((s, b) => s + b.amount, 0);

    container.innerHTML = `
      <div class="stats-grid">
        <div class="stat-card"><h4>Total Outstanding</h4><div class="stat-value">₹${outstanding}</div></div>
        <div class="stat-card"><h4>Apartment</h4><div class="stat-value">Block ${res.block}-${res.flat}</div></div>
      </div>
      <div class="card">
        <h3>Monthly Maintenance Bills</h3>
        ${renderBillsTable(myBills, false)}
      </div>
    `;
  }

  else if (view === 'announcements') {
    container.innerHTML = `
      <div class="card">
        <h3>Community Notices & Events</h3>
        ${appData.announcements.map(a => `
          <div class="notice-item ${a.important ? 'notice-important' : ''}">
            <div class="notice-meta">${a.category} • Posted on ${a.date} ${a.important ? '• ⭐ IMPORTANT' : ''}</div>
            <strong>${a.title}</strong>
            <p>${a.content}</p>
          </div>
        `).join('')}
      </div>
    `;
  }

  else if (view === 'profile') {
    container.innerHTML = `
      <div class="card" style="max-width: 550px;">
        <h3>My Resident Profile</h3>
        <form id="profile-form">
          <div class="form-group">
            <label>Resident ID</label>
            <input type="text" value="${res.id}" disabled />
          </div>
          <div class="form-group">
            <label>Full Name</label>
            <input type="text" id="prof-name" value="${res.name}" required />
          </div>
          <div class="form-group">
            <label>Block & Flat</label>
            <input type="text" value="Block ${res.block} - Flat ${res.flat}" disabled />
          </div>
          <div class="form-group">
            <label>Phone Number</label>
            <input type="tel" id="prof-phone" value="${res.phone}" pattern="[0-9]{10}" required />
          </div>
          <div class="form-group">
            <label>Email Address</label>
            <input type="email" id="prof-email" value="${res.email}" required />
          </div>
          <button type="submit" class="btn btn-primary">Save Changes</button>
        </form>
      </div>
    `;

    document.getElementById('profile-form').addEventListener('submit', (e) => {
      e.preventDefault();
      res.name = document.getElementById('prof-name').value.trim();
      res.phone = document.getElementById('prof-phone').value.trim();
      res.email = document.getElementById('prof-email').value.trim();
      saveData(appData);
      populateLoginResidents();
      initPortal();
      alert('Profile updated successfully!');
    });
  }
}

// ==========================================
// 5. ADMIN VIEWS & CHART.JS ANALYTICS
// ==========================================
function renderAdminView(view, container) {
  if (view === 'dashboard') {
    const pendingCmp = appData.complaints.filter(c => c.status !== 'Resolved' && c.status !== 'Closed').length;
    const resolvedCmp = appData.complaints.filter(c => c.status === 'Resolved' || c.status === 'Closed').length;
    const collected = appData.bills.filter(b => b.status === 'Paid').reduce((s, b) => s + b.amount, 0);
    const pendingAmt = appData.bills.filter(b => b.status === 'Pending').reduce((s, b) => s + b.amount, 0);

    container.innerHTML = `
      <div class="stats-grid">
        <div class="stat-card"><h4>Registered Residents</h4><div class="stat-value">${appData.residents.length}</div></div>
        <div class="stat-card"><h4>Active Complaints</h4><div class="stat-value">${pendingCmp}</div></div>
        <div class="stat-card"><h4>Resolved Complaints</h4><div class="stat-value">${resolvedCmp}</div></div>
        <div class="stat-card"><h4>Maintenance Collected</h4><div class="stat-value">₹${collected}</div></div>
      </div>

      <div class="charts-grid">
        <div class="card">
          <h3>Complaints by Category</h3>
          <canvas id="complaintsChart"></canvas>
        </div>
        <div class="card">
          <h3>Maintenance Collection Status (₹)</h3>
          <canvas id="collectionsChart"></canvas>
        </div>
      </div>
    `;

    renderAdminCharts(collected, pendingAmt);
  }

  else if (view === 'residents') {
    container.innerHTML = `
      <div class="two-col-grid">
        <div class="card">
          <h3>Register New Resident</h3>
          <form id="add-resident-form">
            <div class="form-group"><label>Full Name</label><input type="text" id="new-res-name" required /></div>
            <div class="form-group"><label>Block</label><input type="text" id="new-res-block" placeholder="e.g., A" required /></div>
            <div class="form-group"><label>Flat Number</label><input type="text" id="new-res-flat" placeholder="e.g., 401" required /></div>
            <div class="form-group"><label>Phone</label><input type="tel" id="new-res-phone" pattern="[0-9]{10}" required /></div>
            <div class="form-group"><label>Email</label><input type="email" id="new-res-email" required /></div>
            <button type="submit" class="btn btn-primary btn-full">Add Resident</button>
          </form>
        </div>
        <div class="card">
          <h3>Registered Residents</h3>
          <div class="table-wrapper">
            <table>
              <thead><tr><th>ID</th><th>Name</th><th>Flat</th><th>Phone</th><th>Email</th></tr></thead>
              <tbody>
                ${appData.residents.map(r => `
                  <tr><td>${r.id}</td><td>${r.name}</td><td>${r.block}-${r.flat}</td><td>${r.phone}</td><td>${r.email}</td></tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    document.getElementById('add-resident-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const newId = 'RES-' + Math.floor(100 + Math.random() * 900);
      appData.residents.push({
        id: newId,
        name: document.getElementById('new-res-name').value.trim(),
        block: document.getElementById('new-res-block').value.trim().toUpperCase(),
        flat: document.getElementById('new-res-flat').value.trim(),
        phone: document.getElementById('new-res-phone').value.trim(),
        email: document.getElementById('new-res-email').value.trim()
      });
      saveData(appData);
      populateLoginResidents();
      switchView('residents');
    });
  }

  else if (view === 'complaints') {
    container.innerHTML = `
      <div class="card">
        <h3>All Resident Maintenance Complaints</h3>
        ${renderComplaintsTable(appData.complaints, true)}
      </div>
    `;
  }

  else if (view === 'bookings') {
    container.innerHTML = `
      <div class="card">
        <h3>Facility Booking Requests</h3>
        ${renderBookingsTable(appData.bookings, true)}
      </div>
    `;
  }

  else if (view === 'visitors') {
    container.innerHTML = `
      <div class="card">
        <h3>Visitor Entry Approvals</h3>
        ${renderVisitorsTable(appData.visitors, true)}
      </div>
    `;
  }

  else if (view === 'billing') {
    container.innerHTML = `
      <div class="two-col-grid">
        <div class="card">
          <h3>Generate Monthly Bill</h3>
          <form id="generate-bill-form">
            <div class="form-group">
              <label>Resident</label>
              <select id="bill-res-id">
                ${appData.residents.map(r => `<option value="${r.id}">${r.name} (${r.block}-${r.flat})</option>`).join('')}
              </select>
            </div>
            <div class="form-group"><label>Billing Month</label><input type="text" id="bill-month" placeholder="e.g., January 2027" required /></div>
            <div class="form-group"><label>Amount (₹)</label><input type="number" id="bill-amount" value="3500" min="100" required /></div>
            <button type="submit" class="btn btn-primary btn-full">Generate Bill</button>
          </form>
        </div>
        <div class="card">
          <h3>All Society Maintenance Bills</h3>
          ${renderBillsTable(appData.bills, true)}
        </div>
      </div>
    `;

    document.getElementById('generate-bill-form').addEventListener('submit', (e) => {
      e.preventDefault();
      appData.bills.unshift({
        id: 'BILL-' + Math.floor(1000 + Math.random() * 9000),
        residentId: document.getElementById('bill-res-id').value,
        month: document.getElementById('bill-month').value.trim(),
        amount: Number(document.getElementById('bill-amount').value),
        status: 'Pending',
        paidDate: '',
        method: '',
        ref: ''
      });
      saveData(appData);
      switchView('billing');
    });
  }

  else if (view === 'announcements') {
    container.innerHTML = `
      <div class="two-col-grid">
        <div class="card">
          <h3>Publish Community Notice</h3>
          <form id="announcement-form">
            <div class="form-group"><label>Notice Title</label><input type="text" id="ann-title" required /></div>
            <div class="form-group">
              <label>Category</label>
              <select id="ann-category">
                <option value="Maintenance">Maintenance</option>
                <option value="Meeting">Meeting</option>
                <option value="Celebration">Celebration</option>
                <option value="Security">Security</option>
              </select>
            </div>
            <div class="form-group"><label>Details</label><textarea id="ann-content" required></textarea></div>
            <div class="form-group">
              <label><input type="checkbox" id="ann-important" style="width:auto;" /> Mark as Important Notice</label>
            </div>
            <button type="submit" class="btn btn-primary btn-full">Post Announcement</button>
          </form>
        </div>

        <div class="card">
          <h3>Published Announcements</h3>
          ${appData.announcements.map(a => `
            <div class="notice-item ${a.important ? 'notice-important' : ''}">
              <div class="notice-meta">${a.category} • ${a.date}</div>
              <strong>${a.title}</strong>
              <p style="margin: 0.4rem 0;">${a.content}</p>
              <button class="btn btn-danger btn-sm" onclick="deleteAnnouncement('${a.id}')">Delete</button>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    document.getElementById('announcement-form').addEventListener('submit', (e) => {
      e.preventDefault();
      appData.announcements.unshift({
        id: 'ANN-' + Date.now(),
        title: document.getElementById('ann-title').value.trim(),
        category: document.getElementById('ann-category').value,
        date: new Date().toISOString().split('T')[0],
        important: document.getElementById('ann-important').checked,
        content: document.getElementById('ann-content').value.trim()
      });
      saveData(appData);
      switchView('announcements');
    });
  }
}

function renderAdminCharts(collected, pendingAmt) {
  const categories = ['Plumbing', 'Electricity', 'Cleaning', 'Security', 'Other'];
  const counts = categories.map(cat => appData.complaints.filter(c => c.category === cat).length);

  new Chart(document.getElementById('complaintsChart'), {
    type: 'bar',
    data: {
      labels: categories,
      datasets: [{
        label: 'Number of Complaints',
        data: counts,
        backgroundColor: ['#2563eb', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6']
      }]
    },
    options: { responsive: true, plugins: { legend: { display: false } } }
  });

  new Chart(document.getElementById('collectionsChart'), {
    type: 'doughnut',
    data: {
      labels: ['Collected (₹)', 'Pending Dues (₹)'],
      datasets: [{
        data: [collected, pendingAmt],
        backgroundColor: ['#16a34a', '#f59e0b']
      }]
    },
    options: { responsive: true }
  });
}

// ==========================================
// 6. REUSABLE TABLE RENDERERS & ACTIONS
// ==========================================
function renderComplaintsTable(list, isAdmin) {
  if (!list.length) return '<p>No complaints found.</p>';
  return `
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            ${isAdmin ? '<th>Resident</th>' : ''}
            <th>Title</th>
            <th>Category</th>
            <th>Date</th>
            <th>Status</th>
            ${isAdmin ? '<th>Update Status</th>' : ''}
          </tr>
        </thead>
        <tbody>
          ${list.map(c => `
            <tr>
              <td>${c.id}</td>
              ${isAdmin ? `<td>${c.residentName}</td>` : ''}
              <td><strong>${c.title}</strong><br><small>${c.description}</small></td>
              <td>${c.category}</td>
              <td>${c.date}</td>
              <td><span class="badge status-${c.status}">${c.status}</span></td>
              ${isAdmin ? `
                <td>
                  <select onchange="updateComplaintStatus('${c.id}', this.value)">
                    ${['Submitted', 'Assigned', 'In Progress', 'Resolved', 'Closed']
                      .map(st => `<option value="${st}" ${c.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                  </select>
                </td>
              ` : ''}
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderBookingsTable(list, isAdmin) {
  if (!list.length) return '<p>No facility bookings found.</p>';
  return `
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            ${isAdmin ? '<th>Resident</th>' : ''}
            <th>Facility</th>
            <th>Date</th>
            <th>Time Slot</th>
            <th>Status</th>
            ${isAdmin ? '<th>Action</th>' : ''}
          </tr>
        </thead>
        <tbody>
          ${list.map(b => `
            <tr>
              <td>${b.id}</td>
              ${isAdmin ? `<td>${b.residentName}</td>` : ''}
              <td>${b.facility}</td>
              <td>${b.date}</td>
              <td>${b.slot}</td>
              <td><span class="badge status-${b.status}">${b.status}</span></td>
              ${isAdmin ? `
                <td>
                  <button class="btn btn-success btn-sm" onclick="updateBookingStatus('${b.id}', 'Approved')">Approve</button>
                  <button class="btn btn-danger btn-sm" onclick="updateBookingStatus('${b.id}', 'Rejected')">Reject</button>
                </td>
              ` : ''}
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderVisitorsTable(list, isAdmin) {
  if (!list.length) return '<p>No visitor requests found.</p>';
  return `
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Pass ID</th>
            ${isAdmin ? '<th>Resident</th>' : ''}
            <th>Visitor</th>
            <th>Purpose</th>
            <th>Visit Date</th>
            <th>Status</th>
            ${isAdmin ? '<th>Action</th>' : ''}
          </tr>
        </thead>
        <tbody>
          ${list.map(v => `
            <tr>
              <td>${v.id}</td>
              ${isAdmin ? `<td>${v.residentName}</td>` : ''}
              <td>${v.visitorName}<br><small>${v.phone}</small></td>
              <td>${v.purpose}</td>
              <td>${v.date}</td>
              <td><span class="badge status-${v.status}">${v.status}</span></td>
              ${isAdmin ? `
                <td>
                  <button class="btn btn-success btn-sm" onclick="updateVisitorStatus('${v.id}', 'Approved')">Approve</button>
                  <button class="btn btn-danger btn-sm" onclick="updateVisitorStatus('${v.id}', 'Rejected')">Reject</button>
                </td>
              ` : ''}
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderBillsTable(list, isAdmin) {
  if (!list.length) return '<p>No bills available.</p>';
  return `
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Bill ID</th>
            ${isAdmin ? '<th>Resident</th>' : ''}
            <th>Month</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          ${list.map(b => {
            const resident = appData.residents.find(r => r.id === b.residentId);
            const resLabel = resident ? `${resident.name} (${resident.block}-${resident.flat})` : b.residentId;
            return `
              <tr>
                <td>${b.id}</td>
                ${isAdmin ? `<td>${resLabel}</td>` : ''}
                <td>${b.month}</td>
                <td>₹${b.amount}</td>
                <td><span class="badge status-${b.status}">${b.status}</span></td>
                <td>
                  ${b.status === 'Pending' && !isAdmin
                    ? `<button class="btn btn-primary btn-sm" onclick="openPaymentModal('${b.id}')">Pay Now</button>`
                    : b.status === 'Paid'
                    ? `<button class="btn btn-secondary btn-sm" onclick="downloadReceipt('${b.id}')">Download PDF</button>`
                    : '<span style="color:var(--text-muted)">Awaiting Payment</span>'}
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
}

// Global action handlers
window.updateComplaintStatus = function (id, status) {
  const cmp = appData.complaints.find(c => c.id === id);
  if (cmp) {
    cmp.status = status;
    saveData(appData);
    switchView(currentView);
  }
};

window.updateBookingStatus = function (id, status) {
  const bkg = appData.bookings.find(b => b.id === id);
  if (bkg) {
    bkg.status = status;
    saveData(appData);
    switchView(currentView);
  }
};

window.updateVisitorStatus = function (id, status) {
  const vis = appData.visitors.find(v => v.id === id);
  if (vis) {
    vis.status = status;
    saveData(appData);
    switchView(currentView);
  }
};

window.deleteAnnouncement = function (id) {
  appData.announcements = appData.announcements.filter(a => a.id !== id);
  saveData(appData);
  switchView('announcements');
};

// ==========================================
// 7. PAYMENT SIMULATION & JSPDF RECEIPT
// ==========================================
window.openPaymentModal = function (billId) {
  const bill = appData.bills.find(b => b.id === billId);
  if (!bill) return;
  document.getElementById('pay-bill-id').value = bill.id;
  document.getElementById('modal-bill-details').textContent = `Paying ₹${bill.amount} for ${bill.month} (${bill.id})`;
  document.getElementById('payment-modal').classList.remove('hidden');
};

document.getElementById('close-modal-btn').addEventListener('click', () => {
  document.getElementById('payment-modal').classList.add('hidden');
});

document.getElementById('payment-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const billId = document.getElementById('pay-bill-id').value;
  const bill = appData.bills.find(b => b.id === billId);
  if (bill) {
    bill.status = 'Paid';
    bill.paidDate = new Date().toISOString().split('T')[0];
    bill.method = document.getElementById('payment-method').value;
    bill.ref = document.getElementById('payment-ref').value.trim();
    saveData(appData);
  }
  document.getElementById('payment-modal').classList.add('hidden');
  switchView('billing');
});

window.downloadReceipt = function (billId) {
  const bill = appData.bills.find(b => b.id === billId);
  const resident = appData.residents.find(r => r.id === bill.residentId);
  if (!bill || !window.jspdf) {
    alert('PDF library still loading. Please try again in a second.');
    return;
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text('NestConnect Residential Society', 20, 22);
  doc.setFontSize(12);
  doc.text('Official Maintenance Payment Receipt', 20, 30);
  doc.line(20, 34, 190, 34);

  doc.setFontSize(11);
  doc.text(`Receipt / Bill ID: ${bill.id}`, 20, 46);
  doc.text(`Resident Name: ${resident ? resident.name : bill.residentId}`, 20, 54);
  doc.text(`Apartment: ${resident ? `Block ${resident.block} - Flat ${resident.flat}` : 'N/A'}`, 20, 62);
  doc.text(`Billing Period: ${bill.month}`, 20, 70);
  doc.text(`Amount Paid: INR ${bill.amount}`, 20, 78);
  doc.text(`Payment Date: ${bill.paidDate}`, 20, 86);
  doc.text(`Payment Mode: ${bill.method}`, 20, 94);
  doc.text(`Reference No: ${bill.ref}`, 20, 102);
  doc.text(`Status: PAID`, 20, 110);

  doc.line(20, 120, 190, 120);
  doc.setFontSize(9);
  doc.text('This is a computer-generated receipt from the NestConnect Portal.', 20, 128);

  doc.save(`${bill.id}_Receipt.pdf`);
};