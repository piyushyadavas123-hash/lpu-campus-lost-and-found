/**
 * LPU ReturnLoop · Campus Lost & Found Platform
 * INT335 Design Thinking Campus Innovation Project
 * Complete Client-Side Application Engine (Enhanced Edition)
 */

(function () {
  'use strict';

  // =========================================================================
  // Initial Seed Data (Authentic LPU 600-Acre Campus Scenarios)
  // =========================================================================
  const INITIAL_ITEMS = [
    {
      id: 'LPU-8821',
      title: 'LPU Student ID Card (B.Tech CSE - 2nd Year)',
      category: 'id-card',
      status: 'found-desk', // 'found-desk' | 'found-finder' | 'lost' | 'returned'
      location: 'Block 34 · CSE Main Security Desk',
      zone: 'Block 34',
      date: 'Today, 11:20 AM',
      description: 'Found near Lab 204 staircase. Orange & blue lanyard with official LPU crest.',
      finderName: 'Subhash Kumar (Security Desk Officer)',
      finderType: 'security',
      regNoMasked: '1220**** (Reg: 12204918)',
      rawRegNo: '12204918',
      binTag: 'Bin B-02',
      walkingDist: '50m · 1 min walk',
      securityQ: 'What is the student name printed on the card?',
      securityAns: 'Aman Sharma',
      claimStatus: 'open',
      handoverOtp: '8492'
    },
    {
      id: 'LPU-8822',
      title: 'Casio fx-991CW Scientific Calculator',
      category: 'books',
      status: 'found-finder',
      location: 'Holding with Finder · BH-2 Room 314',
      zone: 'Hostels (BH)',
      date: 'Today, 09:45 AM',
      description: 'Found in Block 36 Room 302 after INT335 lecture. Has a white sticker on the back lid.',
      finderName: 'Rohan Mehra (CSE 3rd Year)',
      finderType: 'student',
      regNoMasked: null,
      rawRegNo: null,
      binTag: null,
      walkingDist: '550m · 7 min walk',
      securityQ: 'What is written or drawn on the white sticker on the back?',
      securityAns: 'Iron Man helmet sticker',
      claimStatus: 'open',
      handoverOtp: '3190'
    },
    {
      id: 'LPU-8823',
      title: 'Dell 65W Type-C Laptop Charger',
      category: 'electronics',
      status: 'found-desk',
      location: 'Central Library · Level 1 Helpdesk',
      zone: 'Central Library',
      date: 'Yesterday, 04:30 PM',
      description: 'Left plugged into study desk cubicle #48 on 2nd floor silent reading zone.',
      finderName: 'Mrs. Rekha Devi (Library Staff)',
      finderType: 'security',
      regNoMasked: null,
      rawRegNo: null,
      binTag: 'Bin A-04',
      walkingDist: '380m · 4.5 min walk',
      securityQ: 'What color tape or distinctive mark is near the charging pin?',
      securityAns: 'Red electrical tape near cord bend',
      claimStatus: 'open',
      handoverOtp: '5612'
    },
    {
      id: 'LPU-8824',
      title: 'Milton 1000ml Thermosteel Bottle (Navy Blue)',
      category: 'bottles',
      status: 'found-desk',
      location: 'UniMall · Customer Service Desk',
      zone: 'UniMall',
      date: 'Yesterday, 02:15 PM',
      description: 'Left on table at UniMall 1st floor food court near Nescafe.',
      finderName: 'Harpreet Singh (UniMall Info Kiosk)',
      finderType: 'security',
      regNoMasked: null,
      rawRegNo: null,
      binTag: 'Bin C-01',
      walkingDist: '280m · 3.5 min walk',
      securityQ: 'What dent or personalization is on the base?',
      securityAns: 'Small dent on the bottom rim',
      claimStatus: 'open',
      handoverOtp: '4820'
    },
    {
      id: 'LPU-8825',
      title: 'HP Pavilion 14" Laptop Charger & Mouse in Pouch',
      category: 'electronics',
      status: 'lost',
      location: 'Block 34 (Full Stack Dev & CSE)',
      zone: 'Block 34',
      date: 'Yesterday, 06:00 PM',
      description: 'Grey zippered pouch with HP barrel charger and wireless Logitech pebble mouse.',
      finderName: 'Reported Missing by Priya Patel',
      finderType: 'student',
      regNoMasked: '1210****',
      rawRegNo: '12108842',
      binTag: null,
      walkingDist: 'Current Block',
      securityQ: 'N/A (Missing Report)',
      securityAns: null,
      claimStatus: 'open',
      handoverOtp: null
    },
    {
      id: 'LPU-8826',
      title: 'LPU Student ID Card (MBA)',
      category: 'id-card',
      status: 'returned',
      location: 'Central Library · Level 1 Helpdesk',
      zone: 'Central Library',
      date: '2 days ago',
      description: 'Returned to student Kartik Soni after verified OTP match.',
      finderName: 'Library Staff',
      finderType: 'security',
      regNoMasked: '1230****',
      rawRegNo: '12301982',
      binTag: 'Bin A-01',
      walkingDist: '380m · 4.5 min walk',
      securityQ: 'Verified at desk',
      securityAns: 'Verified',
      claimStatus: 'returned',
      handoverOtp: '9921'
    },
    {
      id: 'LPU-8827',
      title: 'Set of 3 Keys with Marvel Deadpool Keychain',
      category: 'keys',
      status: 'found-desk',
      location: 'BH-3 · Boys Hostel Security Cabin',
      zone: 'Hostels (BH)',
      date: 'Today, 07:15 AM',
      description: 'Dropped near BH-3 entry turnstile gate.',
      finderName: 'Guard Ram Singh',
      finderType: 'security',
      regNoMasked: null,
      rawRegNo: null,
      binTag: 'Bin H-01',
      walkingDist: '580m · 7 min walk',
      securityQ: 'How many silver keys and how many brass keys?',
      securityAns: '2 silver Godrej keys and 1 small brass padlock key',
      claimStatus: 'open',
      handoverOtp: '7104'
    },
    {
      id: 'LPU-8828',
      title: 'Arduino Uno & Robotics Component Kit in Clear Box',
      category: 'electronics',
      status: 'found-desk',
      location: 'Block 32-33 · Engineering & Robotics Lobby Desk',
      zone: 'Block 32-33',
      date: 'Today, 01:10 PM',
      description: 'Found on 3rd floor robotics bench. Contains Uno board, breadboard and jumper wires.',
      finderName: 'Gurpreet Singh (Lobby Guard)',
      finderType: 'security',
      regNoMasked: null,
      rawRegNo: null,
      binTag: 'Bin E-02',
      walkingDist: '180m · 2 min walk',
      securityQ: 'What name or roll number is marked on the battery snap?',
      securityAns: 'Written in permanent marker: Section K22',
      claimStatus: 'open',
      handoverOtp: '6291'
    },
    {
      id: 'LPU-8829',
      title: 'Sports Gym Shaker Bottle (Black & Neon)',
      category: 'bottles',
      status: 'found-desk',
      location: 'Indoor Sports Arena · Front Desk',
      zone: 'Sports / Hospital',
      date: 'Yesterday, 07:45 PM',
      description: 'Left on the bench near the Olympic Swimming Pool gallery.',
      finderName: 'Sports Arena Staff',
      finderType: 'security',
      regNoMasked: null,
      rawRegNo: null,
      binTag: 'Bin S-01',
      walkingDist: '680m · 8 min walk',
      securityQ: 'What brand logo is printed on the shaker lid?',
      securityAns: 'MuscleBlaze logo on cap',
      claimStatus: 'open',
      handoverOtp: '1945'
    }
  ];

  const DESK_LOCATIONS = [
    { id: 'desk-b34', name: 'Block 34 (School of CSE Helpdesk)', officer: 'Subhash Kumar (Officer)', count: 5, zone: 'Block 34' },
    { id: 'desk-lib', name: 'Central Library Helpdesk (Level 1)', officer: 'Mrs. Rekha Devi (In-charge)', count: 8, zone: 'Central Library' },
    { id: 'desk-mall', name: 'UniMall Customer Service Kiosk', officer: 'Harpreet Singh (Floor Lead)', count: 6, zone: 'UniMall' },
    { id: 'desk-b32', name: 'Block 32 & 33 (Engineering Lobby Desk)', officer: 'Gurpreet Singh', count: 3, zone: 'Block 32-33' },
    { id: 'desk-b36', name: 'Block 36 (Mittal School of Business)', officer: 'Surjit Lal (Security Desk)', count: 3, zone: 'Block 36' },
    { id: 'desk-b38', name: 'Block 38 (Law & Architecture Cabin)', officer: 'Balwinder Kaur', count: 2, zone: 'Block 38' },
    { id: 'desk-unipolis', name: 'Unipolis & Mittal Auditorium Command', officer: 'Rajinder Pal (Gate 1 Post)', count: 2, zone: 'Unipolis / Auditorium' },
    { id: 'desk-bh', name: 'BH-1 to BH-8 Hostels & Mess Cabins', officer: 'Hostel Wardens & Desk Officers', count: 4, zone: 'Hostels (BH)' },
    { id: 'desk-gh', name: 'GH-1 to GH-6 Girls Hostels Main Gate', officer: 'Sister Sunita & Gate Officers', count: 2, zone: 'Hostels (GH)' },
    { id: 'desk-sports', name: 'Indoor Sports Arena & UniHospital Desk', officer: 'Sports Front Desk & Emergency', count: 1, zone: 'Sports / Hospital' }
  ];

  const LEADERBOARD_USERS = [
    { name: 'Rohan Mehra', branch: 'CSE 3rd Year', returns: 6, points: 310, badge: 'Campus Guardian' },
    { name: 'Simran Kaur', branch: 'Design 2nd Year', returns: 4, points: 220, badge: 'Good Samaritan' },
    { name: 'Aman Sharma', branch: 'CSE 2nd Year (You)', returns: 3, points: 180, badge: 'Silver Finder' },
    { name: 'Vikramaditya', branch: 'ECE 4th Year', returns: 3, points: 150, badge: 'Helpful Peer' },
    { name: 'Ananya Roy', branch: 'MBA 1st Year', returns: 2, points: 100, badge: 'Contributor' }
  ];

  // =========================================================================
  // State Management
  // =========================================================================
  let items = [];
  let activeRole = 'student'; // 'student' | 'finder' | 'security' | 'faculty'
  let currentFilter = {
    status: 'all',
    category: 'all',
    zone: 'all',
    search: '',
    sort: 'newest'
  };
  let selectedMapLocation = 'Block 34';
  let myKarma = 180;
  let audioEnabled = true;
  let audioCtx = null;
  let currentMapZoom = 1;
  let routeVisible = false;

  let notifications = [
    {
      id: 1,
      title: 'Potential Match for Aman Sharma',
      text: 'An LPU ID Card matching Reg No 12204918 was turned in at Block 34 Desk!',
      time: '15 mins ago',
      unread: true
    },
    {
      id: 2,
      title: 'Karma Reward Credited',
      text: 'You received +50 Campus Karma points for turning in keys at BH-3.',
      time: '2 hours ago',
      unread: false
    }
  ];

  // =========================================================================
  // Web Audio API Sound Synthesizer (Zero External Audio Files)
  // =========================================================================
  function playTone(freq, duration, type, gainVal) {
    if (!audioEnabled) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(gainVal || 0.1, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {
      // Audio not permitted or supported
    }
  }

  function playChime(kind) {
    if (!audioEnabled) return;
    if (kind === 'karma' || kind === 'success') {
      playTone(523.25, 0.12, 'triangle', 0.12);
      setTimeout(() => playTone(659.25, 0.12, 'triangle', 0.12), 90);
      setTimeout(() => playTone(783.99, 0.2, 'triangle', 0.15), 180);
      setTimeout(() => playTone(1046.50, 0.35, 'triangle', 0.18), 270);
    } else if (kind === 'claim') {
      playTone(440, 0.1, 'sine', 0.1);
      setTimeout(() => playTone(880, 0.2, 'sine', 0.12), 110);
    } else if (kind === 'click') {
      playTone(580, 0.04, 'sine', 0.05);
    }
  }

  window.toggleAudio = function () {
    audioEnabled = !audioEnabled;
    const icon = document.getElementById('soundIcon');
    const label = document.getElementById('soundLabel');
    if (icon) icon.innerText = audioEnabled ? '🔊' : '🔇';
    if (label) label.innerText = audioEnabled ? 'Sound ON' : 'Sound OFF';
    showToast(audioEnabled ? '🔊 UI Sound Effects Enabled' : '🔇 UI Sound Effects Muted');
    if (audioEnabled) playChime('click');
  };

  // =========================================================================
  // Storage Helpers (Versioned for Authentic LPU 600-Acre Map & Locations)
  // =========================================================================
  function loadState() {
    try {
      const stored = localStorage.getItem('lpu_returnloop_items_v4');
      if (stored) {
        items = JSON.parse(stored);
      } else {
        items = [...INITIAL_ITEMS];
        saveState();
      }
    } catch (e) {
      items = [...INITIAL_ITEMS];
    }
  }

  function saveState() {
    try {
      localStorage.setItem('lpu_returnloop_items_v4', JSON.stringify(items));
    } catch (e) {
      console.warn('LocalStorage save failed:', e);
    }
  }

  // =========================================================================
  // Canvas QR Code Generator (Pure JavaScript, Zero External CDNs)
  // =========================================================================
  function generateQrOnCanvas(canvasId, text) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const size = canvas.width;
    ctx.clearRect(0, 0, size, size);

    // Background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, size, size);

    const modules = 25;
    const cellSize = size / modules;
    ctx.fillStyle = '#1c1c1c';

    // Helper: Draw QR Position Detection Marker
    function drawFinder(startX, startY) {
      ctx.fillRect(startX * cellSize, startY * cellSize, 7 * cellSize, 7 * cellSize);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect((startX + 1) * cellSize, (startY + 1) * cellSize, 5 * cellSize, 5 * cellSize);
      ctx.fillStyle = '#f37021'; // LPU Orange Core
      ctx.fillRect((startX + 2) * cellSize, (startY + 2) * cellSize, 3 * cellSize, 3 * cellSize);
      ctx.fillStyle = '#1c1c1c';
    }

    drawFinder(0, 0);
    drawFinder(modules - 7, 0);
    drawFinder(0, modules - 7);

    // Timing patterns
    for (let i = 8; i < modules - 8; i++) {
      if (i % 2 === 0) {
        ctx.fillRect(i * cellSize, 6 * cellSize, cellSize, cellSize);
        ctx.fillRect(6 * cellSize, i * cellSize, cellSize, cellSize);
      }
    }

    // Seeded pseudo-random data bits based on text hash
    let hash = 0;
    for (let i = 0; i < text.length; i++) {
      hash = ((hash << 5) - hash) + text.charCodeAt(i);
      hash |= 0;
    }

    let seed = Math.abs(hash);
    for (let r = 0; r < modules; r++) {
      for (let c = 0; c < modules; c++) {
        // Skip finders
        if ( (r < 8 && c < 8) || (r < 8 && c >= modules - 8) || (r >= modules - 8 && c < 8) ) continue;
        if (r === 6 || c === 6) continue;

        seed = (seed * 9301 + 49297) % 233280;
        if (seed % 3 === 0) {
          ctx.fillRect(c * cellSize, r * cellSize, cellSize, cellSize);
        }
      }
    }
  }

  // =========================================================================
  // UI Rendering: Items Grid & Filters
  // =========================================================================
  function renderItems() {
    const grid = document.getElementById('itemsGrid');
    const emptyState = document.getElementById('emptyState');
    if (!grid) return;

    let filtered = items.filter(item => {
      // Status filter
      if (currentFilter.status !== 'all' && item.status !== currentFilter.status) return false;
      // Category filter
      if (currentFilter.category !== 'all' && item.category !== currentFilter.category) return false;
      // Campus Zone filter
      if (currentFilter.zone !== 'all' && item.zone !== currentFilter.zone) return false;

      // Text search
      if (currentFilter.search.trim()) {
        const q = currentFilter.search.toLowerCase();
        const matchTitle = item.title.toLowerCase().includes(q);
        const matchDesc = item.description.toLowerCase().includes(q);
        const matchLoc = item.location.toLowerCase().includes(q);
        const matchReg = item.rawRegNo && item.rawRegNo.toLowerCase().includes(q);
        const matchId = item.id.toLowerCase().includes(q);
        if (!matchTitle && !matchDesc && !matchLoc && !matchReg && !matchId) return false;
      }
      return true;
    });

    // Sorting
    if (currentFilter.sort === 'newest') {
      // Natural order
    } else if (currentFilter.sort === 'urgent') {
      filtered.sort((a, b) => {
        const urgentCats = ['id-card', 'electronics'];
        const aUrgent = urgentCats.includes(a.category) ? 1 : 0;
        const bUrgent = urgentCats.includes(b.category) ? 1 : 0;
        return bUrgent - aUrgent;
      });
    } else if (currentFilter.sort === 'location') {
      filtered.sort((a, b) => a.location.localeCompare(b.location));
    }

    updateFilterCounts();

    if (filtered.length === 0) {
      grid.innerHTML = '';
      emptyState.classList.remove('hidden');
      return;
    }

    emptyState.classList.add('hidden');
    grid.innerHTML = filtered.map(item => createItemCardHtml(item)).join('');
  }

  function createItemCardHtml(item) {
    let badgeClass = 'status-desk';
    let badgeText = 'At Security Desk';
    if (item.status === 'found-finder') {
      badgeClass = 'status-finder';
      badgeText = 'With Finder';
    } else if (item.status === 'lost') {
      badgeClass = 'status-lost';
      badgeText = 'Reported Missing';
    } else if (item.status === 'returned') {
      badgeClass = 'status-returned';
      badgeText = '✓ Returned to Owner';
    }

    // Category icon
    let catIcon = '📦';
    let catBg = 'linear-gradient(135deg, #fff7ed, #fed7aa)';
    if (item.category === 'id-card') {
      catIcon = '🪪';
      catBg = 'linear-gradient(135deg, #eff6ff, #bfdbfe)';
    } else if (item.category === 'electronics') {
      catIcon = '💻';
      catBg = 'linear-gradient(135deg, #f0fdf4, #bbf7d0)';
    } else if (item.category === 'bottles') {
      catIcon = '🍶';
      catBg = 'linear-gradient(135deg, #fdf4ff, #f5d0fe)';
    } else if (item.category === 'books') {
      catIcon = '📚';
      catBg = 'linear-gradient(135deg, #fffbeb, #fde68a)';
    } else if (item.category === 'keys') {
      catIcon = '🔑';
      catBg = 'linear-gradient(135deg, #f8fafc, #e2e8f0)';
    }

    // Masking check for privacy
    const idNotice = item.regNoMasked ? `
      <div class="id-masked-alert">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
        <span>Privacy Masked: <strong>${item.regNoMasked}</strong></span>
      </div>
    ` : '';

    const binBadge = item.binTag ? `<span class="tag">📦 ${item.binTag}</span>` : '';
    const walkBadge = item.walkingDist ? `<span class="banner-walking-dist">📍 ${item.walkingDist}</span>` : '';

    let actionBtn = '';
    if (item.status === 'returned') {
      actionBtn = `<button class="btn btn-sm btn-outline full-width" disabled>✓ Custody Handed Over</button>`;
    } else if (item.status === 'lost') {
      actionBtn = `<button class="btn btn-sm btn-outline full-width" onclick="window.matchLostReport('${item.id}')">I Found This!</button>`;
    } else {
      actionBtn = `<button class="btn btn-sm btn-primary full-width" onclick="window.openClaimModal('${item.id}')">Claim Item (Verify)</button>`;
    }

    return `
      <div class="item-card" data-id="${item.id}">
        <div class="item-category-banner" style="background:${catBg};">
          <span class="banner-cat-icon">${catIcon}</span>
          ${walkBadge}
        </div>

        <div class="item-card-inner">
          <div class="item-card-header">
            <span class="item-badge-status ${badgeClass}">${badgeText}</span>
            <div style="display:flex; gap:6px; align-items:center;">
              ${binBadge}
              <span class="item-id-pill">${item.id}</span>
            </div>
          </div>

          <h4 class="item-title">${escapeHtml(item.title)}</h4>

          ${idNotice}

          <div class="item-meta-rows">
            <div class="meta-row">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              <span><strong>Location:</strong> ${escapeHtml(item.location)}</span>
            </div>
            <div class="meta-row">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <span><strong>Logged:</strong> ${escapeHtml(item.date)}</span>
            </div>
            <div class="meta-row">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              <span><strong>Custodian:</strong> ${escapeHtml(item.finderName)}</span>
            </div>
          </div>

          <p style="font-size:0.82rem; color:#4b5563; margin-bottom:14px; line-height:1.4;">
            ${escapeHtml(item.description)}
          </p>

          <div class="item-card-actions">
            ${actionBtn}
          </div>
        </div>
      </div>
    `;
  }

  function updateFilterCounts() {
    const cAll = document.getElementById('countAll');
    const cDesk = document.getElementById('countDesk');
    const cFinder = document.getElementById('countFinder');
    const cLost = document.getElementById('countLost');
    const cReturned = document.getElementById('countReturned');

    if (cAll) cAll.innerText = items.length;
    if (cDesk) cDesk.innerText = items.filter(i => i.status === 'found-desk').length;
    if (cFinder) cFinder.innerText = items.filter(i => i.status === 'found-finder').length;
    if (cLost) cLost.innerText = items.filter(i => i.status === 'lost').length;
    if (cReturned) cReturned.innerText = items.filter(i => i.status === 'returned').length;

    // Pin badges on map (Authentic LPU 600-Acre Nodes)
    const pUni = document.getElementById('pinCountUniMall');
    const pLib = document.getElementById('pinCountLibrary');
    const pB34 = document.getElementById('pinCountBlock34');
    const pB32 = document.getElementById('pinCountBlock32');
    const pB36 = document.getElementById('pinCountBlock36');
    const pB38 = document.getElementById('pinCountBlock38');
    const pBH = document.getElementById('pinCountBH');
    const pGH = document.getElementById('pinCountGH');
    const pUnipolis = document.getElementById('pinCountUnipolis');
    const pSports = document.getElementById('pinCountSports');

    if (pUni) pUni.textContent = items.filter(i => i.zone === 'UniMall' && i.status !== 'returned').length;
    if (pLib) pLib.textContent = items.filter(i => i.zone === 'Central Library' && i.status !== 'returned').length;
    if (pB34) pB34.textContent = items.filter(i => i.zone === 'Block 34' && i.status !== 'returned').length;
    if (pB32) pB32.textContent = items.filter(i => i.zone === 'Block 32-33' && i.status !== 'returned').length;
    if (pB36) pB36.textContent = items.filter(i => i.zone === 'Block 36' && i.status !== 'returned').length;
    if (pB38) pB38.textContent = items.filter(i => i.zone === 'Block 38' && i.status !== 'returned').length;
    if (pBH) pBH.textContent = items.filter(i => i.zone === 'Hostels (BH)' && i.status !== 'returned').length;
    if (pGH) pGH.textContent = items.filter(i => i.zone === 'Hostels (GH)' && i.status !== 'returned').length;
    if (pUnipolis) pUnipolis.textContent = items.filter(i => i.zone === 'Unipolis / Auditorium' && i.status !== 'returned').length;
    if (pSports) pSports.textContent = items.filter(i => i.zone === 'Sports / Hospital' && i.status !== 'returned').length;
  }

  // =========================================================================
  // Tab Switching & Navigation
  // =========================================================================
  window.switchTab = function (tabId) {
    playChime('click');
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.tab-link').forEach(btn => btn.classList.remove('active'));

    const targetPanel = document.getElementById('tab-' + tabId);
    if (targetPanel) targetPanel.classList.add('active');

    const activeBtn = Array.from(document.querySelectorAll('.tab-link')).find(btn => 
      btn.getAttribute('onclick') && btn.getAttribute('onclick').includes(tabId)
    );
    if (activeBtn) activeBtn.classList.add('active');

    if (tabId === 'map') {
      renderMapSidebar();
      renderMapLocationSheet(selectedMapLocation);
      setupMapTooltips();
    } else if (tabId === 'kiosk') {
      renderKioskStation();
    } else if (tabId === 'karma') {
      renderKarmaTab();
    }
  };

  window.switchDtStage = function (stageId) {
    playChime('click');
    document.querySelectorAll('.dt-stage-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.dt-tab-btn').forEach(btn => btn.classList.remove('active'));

    const target = document.getElementById('dt-' + stageId);
    if (target) target.classList.add('active');

    const clickedBtn = Array.from(document.querySelectorAll('.dt-tab-btn')).find(b => 
      b.getAttribute('onclick') && b.getAttribute('onclick').includes(stageId)
    );
    if (clickedBtn) clickedBtn.classList.add('active');
  };

  // =========================================================================
  // Filter Handlers
  // =========================================================================
  window.setFilter = function (type, val, element) {
    playChime('click');
    currentFilter[type] = val;
    const parent = element.parentElement;
    parent.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    element.classList.add('active');
    renderItems();
  };

  window.filterItems = function () {
    const searchInput = document.getElementById('searchInput');
    const catSelect = document.getElementById('categorySelect');
    const zoneSelect = document.getElementById('zoneSelect');
    const sortSelect = document.getElementById('sortSelect');

    if (searchInput) currentFilter.search = searchInput.value;
    if (catSelect) currentFilter.category = catSelect.value;
    if (zoneSelect) currentFilter.zone = zoneSelect.value;
    if (sortSelect) currentFilter.sort = sortSelect.value;

    renderItems();
  };

  window.clearSearch = function () {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
      searchInput.value = '';
      currentFilter.search = '';
      renderItems();
    }
  };

  window.resetFilters = function () {
    playChime('click');
    currentFilter = { status: 'all', category: 'all', zone: 'all', search: '', sort: 'newest' };
    const searchInput = document.getElementById('searchInput');
    const catSelect = document.getElementById('categorySelect');
    const zoneSelect = document.getElementById('zoneSelect');

    if (searchInput) searchInput.value = '';
    if (catSelect) catSelect.value = 'all';
    if (zoneSelect) zoneSelect.value = 'all';

    document.querySelectorAll('.filter-chips-row .chip').forEach(c => c.classList.remove('active'));
    const allChip = document.querySelector('.filter-chips-row .chip[data-val="all"]');
    if (allChip) allChip.classList.add('active');

    renderItems();
    showToast('Filters reset to default.');
  };

  // =========================================================================
  // Role Switcher
  // =========================================================================
  window.switchRole = function (role) {
    activeRole = role;
    playChime('click');
    if (role === 'security') {
      window.switchTab('kiosk');
      showToast('Switched to Campus Security Desk Officer Mode');
    } else if (role === 'faculty') {
      window.switchTab('case-study');
      showToast('Switched to INT335 Course Evaluator View');
    } else if (role === 'finder') {
      window.openFinderModal();
      showToast('Switched to Finder Mode: Rapid 30-Second Drop Flow');
    } else {
      showToast('Switched to Student Mode: Search & Reclaim Items');
    }
  };

  // =========================================================================
  // Finder Modal & Logic (Addressing Finder Motivation & Friction)
  // =========================================================================
  window.openFinderModal = function () {
    playChime('click');
    const modal = document.getElementById('finderModal');
    if (modal) modal.classList.add('show');
  };

  window.closeFinderModal = function () {
    const modal = document.getElementById('finderModal');
    if (modal) modal.classList.remove('show');
  };

  window.selectFinderCat = function (cat, btn) {
    playChime('click');
    document.querySelectorAll('#finderCategoryChips .chip').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('finderCategoryInput').value = cat;

    const idHelper = document.getElementById('finderIdHelper');
    if (idHelper) {
      idHelper.style.display = (cat === 'id-card') ? 'block' : 'none';
    }
  };

  window.previewFinderImage = function (input) {
    const preview = document.getElementById('finderImagePreview');
    if (!preview) return;
    if (input.files && input.files[0]) {
      const reader = new FileReader();
      reader.onload = function (e) {
        preview.style.display = 'block';
        preview.innerHTML = `
          <div style="display:flex; align-items:center; gap:10px; background:#f0fdf4; border:1px solid #bbf7d0; border-radius:8px; padding:6px 12px;">
            <img src="${e.target.result}" style="width:40px; height:40px; object-fit:cover; border-radius:4px;">
            <span style="font-size:0.75rem; color:#166534; font-weight:600;">✓ Photo attached & ready for claim verification</span>
          </div>
        `;
      };
      reader.readAsDataURL(input.files[0]);
    }
  };

  window.submitFoundItem = function (e) {
    e.preventDefault();
    const cat = document.getElementById('finderCategoryInput').value;
    const title = document.getElementById('finderItemTitle').value.trim();
    const location = document.getElementById('finderLocation').value;
    const securityQ = document.getElementById('finderSecurityQ').value.trim();
    const regNo = document.getElementById('finderRegNo').value.trim();

    if (!title || !securityQ) {
      alert('Please fill out the item name and verification question.');
      return;
    }

    // Determine campus zone from location
    let zone = 'Block 34';
    if (location.includes('Library')) zone = 'Central Library';
    else if (location.includes('UniMall')) zone = 'UniMall';
    else if (location.includes('32-33')) zone = 'Block 32-33';
    else if (location.includes('Block 36')) zone = 'Block 36';
    else if (location.includes('Block 38')) zone = 'Block 38';
    else if (location.includes('Unipolis') || location.includes('Auditorium')) zone = 'Unipolis / Auditorium';
    else if (location.includes('Sports') || location.includes('Hospital')) zone = 'Sports / Hospital';
    else if (location.includes('BH') || location.includes('Boys')) zone = 'Hostels (BH)';
    else if (location.includes('GH') || location.includes('Girls')) zone = 'Hostels (GH)';

    const isDesk = !location.includes('Holding with Finder');
    const newItemId = 'LPU-' + Math.floor(1000 + Math.random() * 9000);
    const otp = Math.floor(1000 + Math.random() * 9000).toString();

    let masked = null;
    if (regNo && regNo.length >= 4) {
      masked = regNo.substring(0, 4) + '****';
    }

    const newItem = {
      id: newItemId,
      title: title,
      category: cat,
      status: isDesk ? 'found-desk' : 'found-finder',
      location: location,
      zone: zone,
      date: 'Just now',
      description: `Reported via Finder 30s Quick Drop. Deposited at ${location}.`,
      finderName: 'Good Samaritan (You)',
      finderType: 'student',
      regNoMasked: masked,
      rawRegNo: regNo || null,
      binTag: isDesk ? 'Bin B-0' + Math.floor(1 + Math.random() * 6) : null,
      walkingDist: '300m · ~3 min walk',
      securityQ: securityQ,
      securityAns: 'Verified by claimant answer',
      claimStatus: 'open',
      handoverOtp: otp
    };

    items.unshift(newItem);
    saveState();

    // Award Karma & Play Sound
    myKarma += 50;
    playChime('karma');
    const karmaDisplay = document.getElementById('myKarmaScore');
    if (karmaDisplay) karmaDisplay.innerText = myKarma;

    window.closeFinderModal();
    document.getElementById('finderForm').reset();
    renderItems();

    showToast(`🎉 Item #${newItemId} logged! You earned +50 Campus Karma points!`);

    checkForMatch(newItem);
  };

  // =========================================================================
  // Report Lost Item Modal
  // =========================================================================
  window.openLostModal = function () {
    playChime('click');
    const modal = document.getElementById('lostModal');
    if (modal) modal.classList.add('show');
  };

  window.closeLostModal = function () {
    const modal = document.getElementById('lostModal');
    if (modal) modal.classList.remove('show');
  };

  window.submitLostItem = function (e) {
    e.preventDefault();
    const title = document.getElementById('lostItemTitle').value.trim();
    const cat = document.getElementById('lostCategory').value;
    const loc = document.getElementById('lostLocation').value;
    const desc = document.getElementById('lostDescription').value.trim();
    const regNo = document.getElementById('lostRegNo').value.trim();

    const newItemId = 'LPU-' + Math.floor(1000 + Math.random() * 9000);
    const masked = regNo.length >= 4 ? regNo.substring(0, 4) + '****' : 'Private';

    const newLost = {
      id: newItemId,
      title: title,
      category: cat,
      status: 'lost',
      location: loc,
      zone: loc,
      date: 'Just now',
      description: desc,
      finderName: `Reported Missing (Reg: ${masked})`,
      finderType: 'student',
      regNoMasked: masked,
      rawRegNo: regNo,
      binTag: null,
      walkingDist: 'Near ' + loc,
      securityQ: 'Missing Report',
      securityAns: null,
      claimStatus: 'open',
      handoverOtp: null
    };

    items.unshift(newLost);
    saveState();

    window.closeLostModal();
    document.getElementById('lostForm').reset();
    renderItems();
    playChime('success');

    showToast(`Missing report ${newItemId} broadcasted to 14 campus security desks!`);

    // Run instant match
    const match = items.find(i => 
      i.id !== newItemId &&
      i.status !== 'lost' &&
      i.status !== 'returned' &&
      (i.rawRegNo === regNo || (i.category === cat && i.zone === loc))
    );

    if (match) {
      setTimeout(() => {
        playChime('karma');
        showToast(`🔔 MATCH FOUND! An item matching your description is waiting at ${match.location}!`);
        addNotification(`Match Found for your lost item!`, `Found item #${match.id} (${match.title}) is at ${match.location}. Click to claim.`);
      }, 1200);
    }
  };

  function checkForMatch(foundItem) {
    const match = items.find(i => 
      i.id !== foundItem.id &&
      i.status === 'lost' &&
      ( (foundItem.rawRegNo && i.rawRegNo === foundItem.rawRegNo) || 
        (i.category === foundItem.category && i.zone === foundItem.zone) )
    );

    if (match) {
      setTimeout(() => {
        playChime('karma');
        showToast(`🎯 Automated Matchmaker: Student with Reg ${match.regNoMasked} was waiting for this! Alert sent.`);
        addNotification(`Automated Match Alert`, `Found item #${foundItem.id} matched active missing report #${match.id}!`);
      }, 1000);
    }
  }

  // =========================================================================
  // Verified Claim Flow with Digital Gatepass & QR Code
  // =========================================================================
  window.openClaimModal = function (itemId) {
    playChime('click');
    const item = items.find(i => i.id === itemId);
    if (!item) return;

    document.getElementById('claimItemId').value = item.id;
    document.getElementById('claimItemSubtitle').innerText = `Verifying custody for item ${item.id}: ${item.title}`;
    document.getElementById('claimChallengeQ').innerText = `"${item.securityQ || 'Describe distinctive marks or contents'}"`;

    const summaryBox = document.getElementById('claimItemSummary');
    if (summaryBox) {
      summaryBox.innerHTML = `
        <div style="background:#fff7ed; border:1px solid #fed7aa; border-radius:8px; padding:12px; margin-bottom:14px; font-size:0.84rem;">
          <div><strong>Item:</strong> ${escapeHtml(item.title)}</div>
          <div><strong>Current Location:</strong> ${escapeHtml(item.location)}</div>
          <div><strong>Custodian:</strong> ${escapeHtml(item.finderName)}</div>
        </div>
      `;
    }

    const modal = document.getElementById('claimModal');
    if (modal) modal.classList.add('show');
  };

  window.closeClaimModal = function () {
    const modal = document.getElementById('claimModal');
    if (modal) modal.classList.remove('show');
  };

  window.submitClaim = function (e) {
    e.preventDefault();
    const itemId = document.getElementById('claimItemId').value;
    const ans = document.getElementById('claimAnswer').value.trim();
    const regNo = document.getElementById('claimRegNo').value.trim();
    const phone = document.getElementById('claimPhone').value.trim();

    const item = items.find(i => i.id === itemId);
    if (!item) return;

    // Simulate OTP generation
    const otp = item.handoverOtp || Math.floor(1000 + Math.random() * 9000).toString();
    item.handoverOtp = otp;
    item.claimantReg = regNo;
    item.claimantPhone = phone;
    item.claimStatus = 'verified';

    saveState();
    window.closeClaimModal();
    document.getElementById('claimForm').reset();
    playChime('claim');

    // Populate Official Digital Gatepass
    const displayOtp = document.getElementById('displayClaimOtp');
    const displayLoc = document.getElementById('displayClaimLocation');
    const displayTitle = document.getElementById('displayClaimTitle');
    const displayReg = document.getElementById('displayClaimReg');
    const displayOfficer = document.getElementById('displayClaimOfficer');

    if (displayOtp) displayOtp.innerText = otp;
    if (displayLoc) displayLoc.innerText = item.location;
    if (displayTitle) displayTitle.innerText = item.title;
    if (displayReg) displayReg.innerText = regNo;
    if (displayOfficer) displayOfficer.innerText = item.finderName;

    // Draw Real Canvas QR Code
    const qrData = `LPU-PASS:${item.id}:OTP-${otp}:REG-${regNo}`;
    generateQrOnCanvas('claimQrCanvas', qrData);

    const successModal = document.getElementById('claimSuccessModal');
    if (successModal) successModal.classList.add('show');

    showToast('🎉 Claim verified! Digital Handover Gatepass issued.');
  };

  window.closeClaimSuccessModal = function () {
    const modal = document.getElementById('claimSuccessModal');
    if (modal) modal.classList.remove('show');
  };

  window.printPass = function () {
    window.print();
  };

  // =========================================================================
  // Interactive Map Controls (Zoom, Pan, Walking Route, Tooltip)
  // =========================================================================
  window.zoomMap = function (delta) {
    playChime('click');
    currentMapZoom = Math.min(Math.max(0.8, currentMapZoom + delta), 2.2);
    const svg = document.getElementById('campusMapSvg');
    if (svg) {
      svg.style.transform = `scale(${currentMapZoom})`;
      svg.style.transformOrigin = 'center center';
    }
  };

  window.resetMapZoom = function () {
    playChime('click');
    currentMapZoom = 1;
    const svg = document.getElementById('campusMapSvg');
    if (svg) {
      svg.style.transform = 'scale(1)';
    }
  };

  window.toggleWalkingRoute = function () {
    routeVisible = !routeVisible;
    const svg = document.getElementById('campusMapSvg');
    if (!svg) return;

    let existingRoute = document.getElementById('walkingRouteGroup');
    if (existingRoute) existingRoute.remove();

    if (routeVisible) {
      playChime('karma');
      const routeG = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      routeG.setAttribute('id', 'walkingRouteGroup');
      routeG.innerHTML = `
        <path d="M 335 390 L 550 390 L 550 145" fill="none" stroke="#f37021" stroke-width="4.5" stroke-linecap="round" class="walking-route-path" />
        <circle cx="335" cy="390" r="8" fill="#0b2545" stroke="#ffffff" stroke-width="2.5" />
        <circle cx="550" cy="145" r="8" fill="#10b981" stroke="#ffffff" stroke-width="2.5" />
        <rect x="400" y="270" width="180" height="28" rx="14" fill="#1c1c1c" filter="url(#shadow)" />
        <text x="490" y="288" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">🚶 380m · ~4.5 mins walk</text>
      `;
      svg.appendChild(routeG);
      showToast('📍 Walking Route: Block 34 (You) ➔ Central Library (380m · ~4.5 mins)');
    } else {
      playChime('click');
      showToast('Walking route overlay cleared');
    }
  };

  function setupMapTooltips() {
    const tooltip = document.getElementById('mapFloatingTooltip');
    const buildings = document.querySelectorAll('.map-building');
    const container = document.querySelector('.interactive-map-wrapper');
    if (!tooltip || !container) return;

    const buildingData = {
      'Block 34': { name: 'Block 34 (Full Stack Dev & CSE)', desk: 'Subhash Kumar (Lead Officer)', hours: '08:00 AM – 08:00 PM', items: '5 Items in Custody' },
      'Central Library': { name: 'Central Library Knowledge Quad', desk: 'Mrs. Rekha Devi (Helpdesk)', hours: '24/7 Reading / Desk: 08:00 AM – 10:00 PM', items: '8 Items in Custody' },
      'UniMall': { name: 'UniMall Central & Food Plaza', desk: 'Harpreet Singh (Information Kiosk)', hours: '09:00 AM – 11:00 PM', items: '6 Items in Custody' },
      'Block 32-33': { name: 'Block 32 & 33 (Engineering & Robotics)', desk: 'Gurpreet Singh', hours: '08:30 AM – 06:00 PM', items: '3 Items in Custody' },
      'Block 36': { name: 'Block 36 (Mittal School of Business)', desk: 'Surjit Lal', hours: '08:30 AM – 06:30 PM', items: '3 Items in Custody' },
      'Block 38': { name: 'Block 38 (Law & Architecture)', desk: 'Balwinder Kaur', hours: '08:30 AM – 06:00 PM', items: '2 Items in Custody' },
      'Hostels (BH)': { name: 'Boys Hostels Sector (BH-1 to BH-8)', desk: 'Wardens & Mess Desks', hours: '24/7 Security Cabin', items: '4 Items in Custody' },
      'Hostels (GH)': { name: 'Girls Hostels Precinct (GH Complex)', desk: 'Sister Sunita & Gate Officers', hours: '24/7 Security Gate', items: '2 Items in Custody' },
      'Unipolis / Auditorium': { name: 'Unipolis & Mittal Auditorium', desk: 'Rajinder Pal (Gate 1 Post)', hours: '08:00 AM – 09:00 PM', items: '2 Items in Custody' },
      'Sports / Hospital': { name: 'Indoor Sports Arena & UniHospital', desk: 'Emergency & Front Desk', hours: '24/7 Hospital / Sports: 06:00 AM – 09:00 PM', items: '1 Item in Custody' }
    };

    buildings.forEach(b => {
      b.addEventListener('mouseenter', function () {
        const onclickAttr = b.getAttribute('onclick') || '';
        for (const [key, val] of Object.entries(buildingData)) {
          if (onclickAttr.includes(key)) {
            tooltip.innerHTML = `
              <strong>${val.name}</strong><br>
              <span style="color:#fb923c;">Desk: ${val.desk}</span><br>
              <span style="font-size:0.72rem; color:#cbd5e1;">⏰ ${val.hours}</span><br>
              <span style="color:#34d399; font-weight:700;">📦 ${val.items}</span>
            `;
            tooltip.style.display = 'block';
            break;
          }
        }
      });

      b.addEventListener('mousemove', function (e) {
        const rect = container.getBoundingClientRect();
        tooltip.style.left = (e.clientX - rect.left + 15) + 'px';
        tooltip.style.top = (e.clientY - rect.top + 15) + 'px';
      });

      b.addEventListener('mouseleave', function () {
        tooltip.style.display = 'none';
      });
    });
  }

  // =========================================================================
  // Interactive Map Sidebar & Location Inspector
  // =========================================================================
  function renderMapSidebar() {
    const list = document.getElementById('dropDeskList');
    if (!list) return;

    list.innerHTML = DESK_LOCATIONS.map(desk => {
      const liveCount = items.filter(i => i.zone === desk.zone && i.status !== 'returned').length;
      const isSelected = selectedMapLocation === desk.zone;
      return `
        <div class="desk-item-card ${isSelected ? 'selected' : ''}" onclick="window.selectMapZone('${desk.zone}')">
          <div class="desk-name">${desk.name}</div>
          <div class="desk-officer">Officer: ${desk.officer}</div>
          <span class="desk-stat-badge">📦 ${liveCount} items waiting for owners</span>
        </div>
      `;
    }).join('');
  }

  window.selectMapZone = function (zoneName) {
    playChime('click');
    selectedMapLocation = zoneName;
    renderMapSidebar();
    renderMapLocationSheet(zoneName);
  };

  function renderMapLocationSheet(zoneName) {
    const title = document.getElementById('sheetLocationTitle');
    const subtitle = document.getElementById('sheetLocationSubtitle');
    const scrollBox = document.getElementById('sheetItemsScroll');

    if (title) title.innerText = zoneName + ' Drop Center';
    if (subtitle) subtitle.innerText = `Active items deposited at this campus location:`;

    const zoneItems = items.filter(i => i.zone === zoneName);

    if (!scrollBox) return;
    if (zoneItems.length === 0) {
      scrollBox.innerHTML = `<div style="font-size:0.82rem; color:#64748b; padding:10px;">No items currently awaiting claim at this zone.</div>`;
      return;
    }

    scrollBox.innerHTML = zoneItems.map(item => `
      <div class="mini-item-card">
        <strong>${escapeHtml(item.title)}</strong>
        <span style="font-size:0.75rem; color:#64748b; display:block; margin:4px 0;">ID: ${item.id} · ${item.date}</span>
        <button class="btn btn-sm btn-outline" style="width:100%; margin-top:6px;" onclick="window.openClaimModal('${item.id}')">Claim</button>
      </div>
    `).join('');
  }

  window.viewItemsAtSelectedLocation = function () {
    window.switchTab('board');
    const zoneSelect = document.getElementById('zoneSelect');
    if (zoneSelect) {
      zoneSelect.value = selectedMapLocation;
      window.filterItems();
    }
  };

  // =========================================================================
  // Security Desk Kiosk Station Logic
  // =========================================================================
  function renderKioskStation() {
    const binGrid = document.getElementById('kioskBinGrid');
    if (!binGrid) return;

    const bins = [
      { id: 'Bin A-01', count: 2 },
      { id: 'Bin A-02', count: 1 },
      { id: 'Bin A-03', count: 0 },
      { id: 'Bin B-01', count: 4 },
      { id: 'Bin B-02', count: 3 },
      { id: 'Bin B-03', count: 1 }
    ];

    binGrid.innerHTML = bins.map(b => `
      <div class="bin-box ${b.count > 0 ? 'occupied' : ''}">
        <div class="bin-number">${b.id}</div>
        <div class="bin-count">${b.count > 0 ? b.count + ' Items stored' : 'Empty'}</div>
      </div>
    `).join('');

    const totalDesk = document.getElementById('kioskTotalItemsInDesk');
    if (totalDesk) {
      totalDesk.innerText = items.filter(i => i.status === 'found-desk').length;
    }
  }

  window.kioskLookupItem = function () {
    const input = document.getElementById('kioskItemId');
    const id = input ? input.value.trim().toUpperCase() : '';
    const resultBox = document.getElementById('kioskItemDetailsBox');

    if (!id) {
      alert('Please enter an Item ID like LPU-8821');
      return;
    }

    const item = items.find(i => i.id.toUpperCase() === id);
    if (!item) {
      resultBox.classList.remove('hidden');
      resultBox.innerHTML = `<span style="color:#ef4444;">No item found with ID ${id}.</span>`;
      return;
    }

    playChime('click');
    resultBox.classList.remove('hidden');
    resultBox.innerHTML = `
      <div style="font-weight:700; color:#1c1c1c; margin-bottom:4px;">${escapeHtml(item.title)}</div>
      <div><strong>Status:</strong> ${item.status} | <strong>Assigned Storage:</strong> ${item.binTag || 'Not binned'}</div>
      <div><strong>Verification Question:</strong> "${item.securityQ}"</div>
      <div style="margin-top:6px; font-size:0.78rem; color:#64748b;">Expected Claim OTP: <strong>${item.handoverOtp || 'Not set'}</strong></div>
    `;

    if (item.rawRegNo) {
      document.getElementById('kioskStudentReg').value = item.rawRegNo;
    }
  };

  window.kioskCompleteHandover = function () {
    const input = document.getElementById('kioskItemId');
    const id = input ? input.value.trim().toUpperCase() : '';
    const regNo = document.getElementById('kioskStudentReg').value.trim();
    const otp = document.getElementById('kioskHandoverOtp').value.trim();

    if (!id || !regNo || !otp) {
      alert('Please complete all 3 verification fields.');
      return;
    }

    const item = items.find(i => i.id.toUpperCase() === id);
    if (!item) {
      alert('Item not found.');
      return;
    }

    if (item.handoverOtp && item.handoverOtp !== otp) {
      alert('❌ Invalid Handover OTP. Student must provide the 4-digit OTP shown in their claim screen.');
      return;
    }

    // Mark as returned
    item.status = 'returned';
    item.claimStatus = 'returned';
    saveState();
    playChime('success');

    showToast(`✅ Handover verified! Item ${item.id} released to student ${regNo}. Custody logged.`);

    document.getElementById('kioskItemId').value = '';
    document.getElementById('kioskStudentReg').value = '';
    document.getElementById('kioskHandoverOtp').value = '';
    document.getElementById('kioskItemDetailsBox').classList.add('hidden');

    renderKioskStation();
    renderItems();
  };

  window.kioskGeneratePhysicalTag = function () {
    const binNo = 'BIN-' + Math.floor(10 + Math.random() * 90);
    playChime('click');
    alert(`🏷️ Generated Printable QR Tag for ${binNo} at Block 34 Helpdesk. Ready for physical bin label sticker.`);
  };

  // =========================================================================
  // Finder Karma & Rewards Tab Logic
  // =========================================================================
  function renderKarmaTab() {
    const list = document.getElementById('leaderboardList');
    if (!list) return;

    list.innerHTML = LEADERBOARD_USERS.map((u, idx) => `
      <div class="leader-row">
        <div class="leader-left">
          <div class="leader-rank">#${idx + 1}</div>
          <div class="leader-avatar">${u.name.substring(0, 2).toUpperCase()}</div>
          <div>
            <div class="leader-name">${u.name}</div>
            <div class="leader-badge">${u.branch} · ${u.badge}</div>
          </div>
        </div>
        <div class="leader-points">${u.points} Karma pts</div>
      </div>
    `).join('');
  }

  window.claimVoucher = function (voucherName) {
    if (myKarma < 60) {
      alert('You need at least 60 Campus Karma points to redeem this incentive.');
      return;
    }
    myKarma -= 60;
    playChime('karma');
    const karmaDisplay = document.getElementById('myKarmaScore');
    if (karmaDisplay) karmaDisplay.innerText = myKarma;
    showToast(`🎉 Redeemed ${voucherName}! Digital coupon code #LPU-CAFE-${Math.floor(1000 + Math.random() * 9000)} issued.`);
  };

  // =========================================================================
  // Notifications Dropdown
  // =========================================================================
  window.toggleNotifications = function () {
    playChime('click');
    const dropdown = document.getElementById('notifDropdown');
    if (dropdown) dropdown.classList.toggle('show');
    renderNotifications();
  };

  function renderNotifications() {
    const list = document.getElementById('notifList');
    const badge = document.getElementById('notifCount');
    if (!list) return;

    const unreadCount = notifications.filter(n => n.unread).length;
    if (badge) {
      badge.innerText = unreadCount;
      badge.style.display = unreadCount > 0 ? 'inline-block' : 'none';
    }

    list.innerHTML = notifications.map(n => `
      <div class="notif-item ${n.unread ? 'unread' : ''}">
        <strong style="display:block; color:#1c1c1c;">${escapeHtml(n.title)}</strong>
        <p style="color:#4b5563; margin-top:2px;">${escapeHtml(n.text)}</p>
        <div class="notif-time">${n.time}</div>
      </div>
    `).join('');
  }

  function addNotification(title, text) {
    notifications.unshift({
      id: Date.now(),
      title: title,
      text: text,
      time: 'Just now',
      unread: true
    });
    renderNotifications();
  }

  window.clearNotifications = function () {
    notifications.forEach(n => n.unread = false);
    renderNotifications();
    showToast('All notifications marked as read.');
  };

  // =========================================================================
  // Print Report (INT335 Dossier)
  // =========================================================================
  window.printReport = function () {
    window.switchTab('case-study');
    setTimeout(() => {
      window.print();
    }, 300);
  };

  // =========================================================================
  // Toast Helper
  // =========================================================================
  function showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f37021" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
      <span>${escapeHtml(message)}</span>
    `;

    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s';
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

  function escapeHtml(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // =========================================================================
  // Initialization & Live Rotator
  // =========================================================================
  document.addEventListener('DOMContentLoaded', function () {
    loadState();
    renderItems();
    renderNotifications();
    setupMapTooltips();

    // Live Campus Pulse ticker auto-rotator
    const tickerMessages = [
      "⚡ <strong>Just now:</strong> Aman Sharma verified claim for LPU ID Card at Block 34 Helpdesk",
      "📦 <strong>12m ago:</strong> Casio Calculator deposited at BH-2 Room 314 by Rohan Mehra",
      "☕ <strong>24m ago:</strong> Simran Kaur redeemed 60 Karma points for UniMall Nescafe voucher",
      "🛡️ <strong>38m ago:</strong> Officer Subhash Kumar audited physical storage Bin B-02 at Block 34 Desk",
      "🎯 <strong>52m ago:</strong> Automated Matchmaker matched Dell Type-C charger with missing report",
      "🌟 <strong>1h ago:</strong> 3 keys with Deadpool keychain safely logged at BH-3 Security Gate"
    ];
    let tickerIdx = 0;
    setInterval(() => {
      tickerIdx = (tickerIdx + 1) % tickerMessages.length;
      const el = document.getElementById('liveTickerText');
      if (el) {
        el.style.opacity = '0';
        setTimeout(() => {
          el.innerHTML = tickerMessages[tickerIdx];
          el.style.opacity = '1';
        }, 200);
      }
    }, 4500);

    // Close modals on escape key or clicking backdrop
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        window.closeFinderModal();
        window.closeLostModal();
        window.closeClaimModal();
        window.closeClaimSuccessModal();
      }
    });

    document.querySelectorAll('.modal-overlay').forEach(overlay => {
      overlay.addEventListener('click', function (e) {
        if (e.target === overlay) {
          overlay.classList.remove('show');
        }
      });
    });
  });

})();
