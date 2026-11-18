/**
 * LPU CAMPUS CONNECT · Official Application Engine
 * INT335 Design Thinking Campus Innovation Project
 * Lovely Professional University (LPU), Phagwara, Punjab
 * Features: Leaflet.js Real Interactive Map, Smart Possible Matches,
 * Multi-Step Reporting, Verified Claims, Admin & Security Kiosk,
 * Building Directory Manager, and Design Thinking Showcase.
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
      buildingId: 'bld-04',
      location: 'Block 34 · CSE Main Security Helpdesk',
      zone: 'Block 34',
      date: 'Today, 11:20 AM',
      description: 'Found near Lab 204 staircase. Orange and blue lanyard with official LPU crest and RFID tag.',
      finderName: 'Subhash Kumar (Security Desk Officer)',
      finderType: 'security',
      regNoMasked: '1220**** (Reg: 12204918)',
      rawRegNo: '12204918',
      binTag: 'Bin B-02',
      walkingDist: '50m · 1 min walk',
      securityQ: 'What is the student name printed on the front of the ID card?',
      securityAns: 'Aman Sharma',
      claimStatus: 'open',
      handoverOtp: '8492',
      image: null
    },
    {
      id: 'LPU-8822',
      title: 'Casio fx-991CW ClassWiz Scientific Calculator',
      category: 'books',
      status: 'found-finder',
      buildingId: 'bld-13',
      location: 'Holding with Finder · BH-2 Room 314',
      zone: 'Hostels (BH)',
      date: 'Today, 09:45 AM',
      description: 'Found in Block 36 Room 302 after INT335 lecture. Has a white sticker on the back cover.',
      finderName: 'Rohan Mehra (CSE 3rd Year)',
      finderType: 'student',
      regNoMasked: null,
      rawRegNo: null,
      binTag: null,
      walkingDist: '550m · 7 min walk',
      securityQ: 'What is written or drawn on the white sticker on the back cover?',
      securityAns: 'Iron Man helmet sticker',
      claimStatus: 'open',
      handoverOtp: '3190',
      image: null
    },
    {
      id: 'LPU-8823',
      title: 'Dell 65W Type-C Original Laptop Charger',
      category: 'laptop',
      status: 'found-desk',
      buildingId: 'bld-10',
      location: 'Dr. APJ Abdul Kalam Central Library · Level 1 Helpdesk',
      zone: 'Central Library',
      date: 'Yesterday, 04:30 PM',
      description: 'Left plugged into study cubicle #48 on the 2nd floor silent reading zone.',
      finderName: 'Mrs. Rekha Devi (Library Staff)',
      finderType: 'security',
      regNoMasked: null,
      rawRegNo: null,
      binTag: 'Bin A-04',
      walkingDist: '380m · ~4.5 mins walk',
      securityQ: 'What distinctive color tape or mark is wrapped near the charging connector?',
      securityAns: 'Red electrical tape near cord bend',
      claimStatus: 'open',
      handoverOtp: '5612',
      image: null
    },
    {
      id: 'LPU-8824',
      title: 'Milton 1000ml Thermosteel Water Bottle (Navy Blue)',
      category: 'bottles',
      status: 'found-desk',
      buildingId: 'bld-12',
      location: 'UniMall · Ground Floor Customer Service Desk',
      zone: 'UniMall',
      date: 'Yesterday, 02:15 PM',
      description: 'Left on table at UniMall 1st floor food court near Nescafe kiosk.',
      finderName: 'Harpreet Singh (UniMall Info Kiosk)',
      finderType: 'security',
      regNoMasked: null,
      rawRegNo: null,
      binTag: 'Bin C-01',
      walkingDist: '280m · 3.5 mins walk',
      securityQ: 'What dent or personalization mark is on the bottom base rim?',
      securityAns: 'Small dent on the bottom rim',
      claimStatus: 'open',
      handoverOtp: '4820',
      image: null
    },
    {
      id: 'LPU-8825',
      title: 'HP Pavilion 14" Laptop Charger & Mouse in Grey Pouch',
      category: 'laptop',
      status: 'lost',
      buildingId: 'bld-04',
      location: 'Block 34 (School of Computer Science & CSE)',
      zone: 'Block 34',
      date: 'Yesterday, 06:00 PM',
      description: 'Grey zippered pouch containing HP 45W blue-pin charger and Logitech wireless pebble mouse.',
      finderName: 'Reported Missing by Priya Patel',
      finderType: 'student',
      regNoMasked: '1210****',
      rawRegNo: '12108842',
      binTag: null,
      walkingDist: 'Current Block',
      securityQ: 'N/A (Missing Report)',
      securityAns: null,
      claimStatus: 'open',
      handoverOtp: null,
      image: null
    },
    {
      id: 'LPU-8826',
      title: 'LPU Student ID Card (MBA Mittal School of Business)',
      category: 'id-card',
      status: 'returned',
      buildingId: 'bld-10',
      location: 'Central Library · Level 1 Helpdesk',
      zone: 'Central Library',
      date: '2 Days Ago',
      description: 'Successfully verified and returned to student via Handover OTP.',
      finderName: 'Central Library Desk',
      finderType: 'security',
      regNoMasked: '1230****',
      rawRegNo: '12301984',
      binTag: 'Archived',
      walkingDist: 'Returned',
      securityQ: 'Student Name Verification',
      securityAns: 'Karan Verma',
      claimStatus: 'returned',
      handoverOtp: '9182',
      image: null
    },
    {
      id: 'LPU-8827',
      title: 'Apple AirPods Pro (2nd Gen) in Matte Black Case',
      category: 'earbuds',
      status: 'lost',
      buildingId: 'bld-11',
      location: 'Baldev Raj Mittal Unipolis & Amphitheatre',
      zone: 'Unipolis',
      date: 'Today, 01:15 PM',
      description: 'Lost near middle tier seating during youth festival rehearsals. Spigen lock case with small carabiner.',
      finderName: 'Reported Missing by Aman Sharma',
      finderType: 'student',
      regNoMasked: '1220****',
      rawRegNo: '12204918',
      binTag: null,
      walkingDist: '320m · ~4 mins walk',
      securityQ: 'N/A (Missing Report)',
      securityAns: null,
      claimStatus: 'open',
      handoverOtp: null,
      image: null
    },
    {
      id: 'LPU-8828',
      title: 'Noise ColorFit Pro 4 Smartwatch with Charcoal Strap',
      category: 'watch',
      status: 'found-desk',
      buildingId: 'bld-20',
      location: 'Shanti Devi Mittal Indoor Stadium · Front Desk',
      zone: 'Sports Stadium',
      date: 'Yesterday, 07:30 PM',
      description: 'Found on badminton court bench #3. Black silicone strap, 68% battery remaining.',
      finderName: 'Sports Complex Desk Officer',
      finderType: 'security',
      regNoMasked: null,
      rawRegNo: null,
      binTag: 'Bin D-03',
      walkingDist: '600m · ~8 mins walk',
      securityQ: 'What custom watch face image or theme is set on the display?',
      securityAns: 'Neon cyber skull wallpaper',
      claimStatus: 'open',
      handoverOtp: '7419',
      image: null
    },
    {
      id: 'LPU-8829',
      title: 'Wildcraft Brown Leather Bi-fold Wallet',
      category: 'wallet',
      status: 'found-desk',
      buildingId: 'bld-12',
      location: 'UniMall · Customer Service Desk',
      zone: 'UniMall',
      date: 'Today, 10:10 AM',
      description: 'Found on second floor dining chair. Contains Delhi Metro Smart Card and student transit pass.',
      finderName: 'Harpreet Singh (UniMall Desk)',
      finderType: 'security',
      regNoMasked: null,
      rawRegNo: null,
      binTag: 'Bin C-02',
      walkingDist: '280m · 3.5 mins walk',
      securityQ: 'What is the last 4 digits of the transit pass inside or family photo?',
      securityAns: 'Family photo with white dog',
      claimStatus: 'open',
      handoverOtp: '6523',
      image: null
    },
    {
      id: 'LPU-8830',
      title: 'Royal Enfield Bike Key with LPU Orange Keychain',
      category: 'keys',
      status: 'found-desk',
      buildingId: 'bld-01',
      location: 'Main Gate 1 · Security Post Cabin',
      zone: 'Main Gates',
      date: 'Today, 08:30 AM',
      description: 'Found near visitor parking bay #12. Single key with metal RE logo and official LPU lanyard.',
      finderName: 'Gate 1 Attendant',
      finderType: 'security',
      regNoMasked: null,
      rawRegNo: null,
      binTag: 'Bin G-01',
      walkingDist: '750m · ~9.5 mins walk',
      securityQ: 'What vehicle registration state code is engraved on the small metal tag?',
      securityAns: 'PB 08',
      claimStatus: 'open',
      handoverOtp: '1984',
      image: null
    }
  ];

  // Verified Campus Building Landmarks (Center: LPU Phagwara 31.2554, 75.7050)
  const INITIAL_BUILDINGS = [
    { id: 'bld-01', name: 'Main Gate 1 (GT Road Entrance)', block: 'Gate 1', lat: 31.2588, lng: 75.7032, category: 'Main Gates', verified: true, status: 'Verified Campus Landmark', description: 'Primary campus entrance on NH-44 Jalandhar-Delhi GT Road. 24/7 Security Cabin with Lost & Found drop kiosk.', source: 'LPU Campus Master Directory' },
    { id: 'bld-02', name: 'Main Gate 2 (Administrative Entrance)', block: 'Gate 2', lat: 31.2575, lng: 75.7018, category: 'Main Gates', verified: true, status: 'Verified Campus Landmark', description: 'West campus access gate near UniHospital and Division of Student Welfare.', source: 'LPU Campus Master Directory' },
    { id: 'bld-03', name: 'Main Gate 3 (Residential & Hostels Exit)', block: 'Gate 3', lat: 31.2515, lng: 75.7085, category: 'Main Gates', verified: true, status: 'Verified Campus Landmark', description: 'Southeastern perimeter gate connecting south hostel sectors to Law Gate residential hub.', source: 'LPU Campus Master Directory' },
    { id: 'bld-04', name: 'Block 34 (School of Computer Science & Engineering)', block: 'Block 34', lat: 31.2562, lng: 75.7046, category: 'Academic Blocks', verified: true, status: 'Verified Campus Landmark', description: 'Hub of CSE, Full Stack Development, AI & Data Science labs. Features ground-floor central Security Helpdesk (Subhash Kumar) and INT335 Lab 204.', source: 'LPU School of CSE Directory' },
    { id: 'bld-05', name: 'Block 36 (Lecture Hall Complex & Engineering)', block: 'Block 36', lat: 31.2555, lng: 75.7042, category: 'Academic Blocks', verified: true, status: 'Verified Campus Landmark', description: 'Central amphitheatre lecture halls, interactive engineering auditoriums, and security desk at main foyer.', source: 'LPU Academic Affairs' },
    { id: 'bld-06', name: 'Block 38 (Civil, Mechanical & Aerospace Labs)', block: 'Block 38', lat: 31.2547, lng: 75.7038, category: 'Academic Blocks', verified: true, status: 'Verified Campus Landmark', description: 'Heavy machinery workshops, robotics fabrication bays, and ground desk.', source: 'LPU School of Mechanical Engineering' },
    { id: 'bld-07', name: 'Block 32 & 33 (Applied Sciences, Bio-Tech & Pharma)', block: 'Block 32', lat: 31.2568, lng: 75.7052, category: 'Academic Blocks', verified: true, status: 'Verified Campus Landmark', description: 'Pharmaceutical research labs, chemistry labs, and applied sciences faculty offices.', source: 'LPU Bio-Sciences Directory' },
    { id: 'bld-08', name: 'Block 29 (School of Design, Fashion & Multimedia)', block: 'Block 29', lat: 31.2572, lng: 75.7056, category: 'Academic Blocks', verified: true, status: 'Verified Campus Landmark', description: 'Architecture drafting studios, fashion runway lab, high-performance animation render suites.', source: 'LPU School of Design' },
    { id: 'bld-09', name: 'Block 14 (Mittal School of Business - MBA & Commerce)', block: 'Block 14', lat: 31.2560, lng: 75.7065, category: 'Academic Blocks', verified: true, status: 'Verified Campus Landmark', description: 'Mittal School of Business executive suites, live financial market trading room, and seminar halls.', source: 'LPU Business School Directory' },
    { id: 'bld-10', name: 'Dr. APJ Abdul Kalam Central Library', block: 'Central Library', lat: 31.2550, lng: 75.7058, category: 'Central Library', verified: true, status: 'Verified Campus Landmark', description: '5-storey campus knowledge hub with 24/7 reading halls, digital repository, and Level 1 Helpdesk (Mrs. Rekha Devi).', source: 'LPU Central Library Master Records' },
    { id: 'bld-11', name: 'Baldev Raj Mittal Unipolis & Open-Air Theatre', block: 'Unipolis', lat: 31.2542, lng: 75.7049, category: 'Auditorium', verified: true, status: 'Verified Campus Landmark', description: 'Massive 10,000+ seat covered amphitheatre and cultural heart of LPU for youth festivals and concerts.', source: 'LPU Events & Student Affairs' },
    { id: 'bld-12', name: 'UniMall (Shopping Centre, Canteen & Services)', block: 'UniMall', lat: 31.2538, lng: 75.7062, category: 'Food Courts', verified: true, status: 'Verified Campus Landmark', description: 'Multi-storey commercial hub: stationery, banks, post office, food court, and Customer Service Desk (Harpreet Singh).', source: 'LPU Commercial Services' },
    { id: 'bld-13', name: 'Boys Hostel 1 & 2 (BH-1 / BH-2 - Shanti Devi Precinct)', block: 'BH-1 / BH-2', lat: 31.2530, lng: 75.7022, category: 'Boys Hostels', verified: true, status: 'Verified Campus Landmark', description: 'Senior student residence towers with 24/7 biometric turnstiles and warden control cabin.', source: 'LPU Residence Life' },
    { id: 'bld-14', name: 'Boys Hostel 3 & 4 (BH-3 / BH-4)', block: 'BH-3 / BH-4', lat: 31.2520, lng: 75.7026, category: 'Boys Hostels', verified: true, status: 'Verified Campus Landmark', description: 'Undergraduate residence blocks with study cubicles, gym, and round-the-clock security post.', source: 'LPU Residence Life' },
    { id: 'bld-15', name: 'Boys Hostel 7 & 8 (BH-7 / BH-8)', block: 'BH-7 / BH-8', lat: 31.2508, lng: 75.7035, category: 'Boys Hostels', verified: true, status: 'Verified Campus Landmark', description: 'High-rise modern hostel blocks with dedicated dining mess and central security counter.', source: 'LPU Residence Life' },
    { id: 'bld-16', name: 'Girls Hostel Complex 1 & 2 (GH-1 / GH-2)', block: 'GH-1 / GH-2', lat: 31.2565, lng: 75.7078, category: 'Girls Hostels', verified: true, status: 'Verified Campus Landmark', description: 'Secured residential precinct with dedicated warden post and Sister Sunita\'s security checkpoint.', source: 'LPU Residence Life' },
    { id: 'bld-17', name: 'Girls Hostel Complex 3 & 4 (GH-3 / GH-4)', block: 'GH-3 / GH-4', lat: 31.2555, lng: 75.7085, category: 'Girls Hostels', verified: true, status: 'Verified Campus Landmark', description: 'Secured girls residence towers with study halls, cafe, and round-the-clock security surveillance.', source: 'LPU Residence Life' },
    { id: 'bld-18', name: 'North Central Mess Complex', block: 'North Mess', lat: 31.2522, lng: 75.7042, category: 'Mess', verified: true, status: 'Verified Campus Landmark', description: 'Multi-cuisine student dining hall serving engineering clusters. Lost item deposit counter at biometric entry.', source: 'LPU Food & Hospitality Services' },
    { id: 'bld-19', name: 'South Central Mess Complex', block: 'South Mess', lat: 31.2515, lng: 75.7045, category: 'Mess', verified: true, status: 'Verified Campus Landmark', description: 'Large dining facility serving south hostel precinct with token counter and lost item notice board.', source: 'LPU Food & Hospitality Services' },
    { id: 'bld-20', name: 'Shanti Devi Mittal Indoor Sports Stadium', block: 'Sports Stadium', lat: 31.2528, lng: 75.7055, category: 'Sports Facilities', verified: true, status: 'Verified Campus Landmark', description: 'Olympic-standard indoor sports arena with swimming pool, basketball courts, badminton courts, and equipment desk.', source: 'LPU Sports & Athletics Board' },
    { id: 'bld-21', name: 'UniHospital & 24/7 University Health Centre', block: 'UniHospital', lat: 31.2570, lng: 75.7025, category: 'Medical Facilities', verified: true, status: 'Verified Campus Landmark', description: '24/7 multi-speciality university hospital, ambulance fleet, inpatient wards, pharmacy, and central reception.', source: 'LPU Health Services Directory' },
    { id: 'bld-22', name: 'Division of Student Welfare (Administration Block)', block: 'Admin Block', lat: 31.2572, lng: 75.7038, category: 'Administration', verified: true, status: 'Verified Campus Landmark', description: 'Headquarters of DSA, Registrar\'s Office, and Central Campus Lost Property Archive.', source: 'LPU Administrative Affairs' },
    { id: 'bld-23', name: 'Multi-Level Campus Parking Facility', block: 'Parking', lat: 31.2582, lng: 75.7026, category: 'Parking', verified: true, status: 'Verified Campus Landmark', description: 'Covered multi-tier vehicle parking facility at Main Gate 1 for students and university buses.', source: 'LPU Campus Master Plan' },
    { id: 'bld-24', name: 'Outdoor Sports Ground & 400m Athletic Track', block: 'Athletic Track', lat: 31.2535, lng: 75.7072, category: 'Sports Facilities', verified: true, status: 'Verified Campus Landmark', description: 'Synthetic athletic track, full-sized football pitch, and cricket pavilions.', source: 'LPU Sports & Athletics Board' },
    { id: 'bld-25', name: 'Campus Innovation & Incubation Centre (LPU Startups)', block: 'Startup Hub', lat: 31.2548, lng: 75.7050, category: 'Other Facilities', verified: false, status: 'Location Needs Verification', description: 'Student venture incubator and makerspace. Tagged for GPS coordinate re-verification.', source: 'Campus Survey Note · Needs Verification' }
  ];

  const INITIAL_CLAIMS = [
    {
      id: 'CLM-101',
      itemId: 'LPU-8823',
      itemTitle: 'Dell 65W Type-C Original Laptop Charger',
      claimantName: 'Vikram Sethi',
      claimantReg: '12104590',
      contact: 'vikram.12104590@lpu.in',
      ownershipExplanation: 'Left it at study desk #48 while running for INT306 lab exam.',
      secretDetail: 'Red electrical tape wrapped around wire 2 inches from pin.',
      securityAnswer: 'Red electrical tape near cord bend',
      status: 'pending', // 'pending' | 'under-review' | 'approved' | 'rejected' | 'returned'
      submittedAt: 'Today, 10:15 AM',
      reviewNote: ''
    }
  ];

  const INITIAL_ACTIVITY = [
    { time: 'Just now', text: '⚡ Subhash Kumar confirmed Handover OTP for LPU ID Card (Reg: 12204918) at Block 34 Helpdesk.' },
    { time: '15m ago', text: '📦 Casio ClassWiz fx-991CW deposited at BH-2 Room 314 by Rohan Mehra.' },
    { time: '45m ago', text: '🎁 Harpreet Singh assigned Bin C-02 to Wildcraft Brown Leather Wallet at UniMall Desk.' },
    { time: '1h ago', text: '☕ Rohan Mehra earned +50 Karma Points redeemable for UniMall Nescafe vouchers.' },
    { time: '2h ago', text: '🗺️ Map audit completed: 25 official LPU campus landmarks geocoded.' }
  ];

  // =========================================================================
  // State Management
  // =========================================================================
  const STORAGE_KEYS = {
    ITEMS: 'lpu_campus_connect_items_v3',
    BUILDINGS: 'lpu_campus_connect_buildings_v3',
    CLAIMS: 'lpu_campus_connect_claims_v3',
    ACTIVITY: 'lpu_campus_connect_activity_v3',
    NOTIFS: 'lpu_campus_connect_notifs_v3',
    ROLE: 'lpu_campus_connect_role_v3',
    AUDIO: 'lpu_campus_connect_audio_v3',
    THEME: 'lpu_campus_connect_theme_v3',
    USERS: 'lpu_campus_connect_users_v1',
    CURRENT_USER: 'lpu_campus_connect_current_user_v1'
  };

  const INITIAL_USERS = [
    {
      id: 'USR-1001',
      name: 'Piyush Kumar',
      email: 'piyushyadavas123@gmail.com',
      phone: '9876543210',
      regNo: '12204918',
      role: 'student',
      password: 'password123',
      karma: 150,
      avatar: '👨‍🎓',
      createdAt: '2026-11-14'
    },
    {
      id: 'USR-9001',
      name: 'Subhash Kumar',
      email: 'admin@lpu.in',
      phone: '9818245170',
      regNo: 'STAFF-SEC-34',
      role: 'admin',
      password: 'admin123',
      designation: 'Chief Security Officer (Block 34 Central Desk)',
      avatar: '🛡️',
      createdAt: '2026-11-14'
    }
  ];

  let users = [];
  let currentUser = null;
  let items = [];
  let buildings = [];
  let claims = [];
  let activityLog = [];
  let notifications = [
    { id: 1, title: 'Possible Match Detected', desc: 'A Dell 65W charger found at Central Library matches your recent search.', time: '10m ago', unread: true },
    { id: 2, title: 'Karma Points Credited', desc: 'You received +50 Karma points for reporting found item at UniMall.', time: '1h ago', unread: true }
  ];

  let currentTab = 'board';
  let currentRole = 'student';
  let audioEnabled = true;
  let darkMode = false;

  let activeFilters = {
    search: '',
    category: 'all',
    status: 'all', // 'all' | 'lost' | 'found' | 'matched' | 'returned'
    location: 'all',
    sort: 'newest'
  };

  let leafletMap = null;
  let markerGroup = null;
  let routePolyline = null;
  let activeMapCategory = 'all';
  let selectedReportLocationId = null;

  // Multi-step report form states — exposed on window so inline onclick attributes can read them
  window.lostFormStep = 1;
  window.foundFormStep = 1;
  let lostUploadedImage = null;
  let foundUploadedImage = null;

  // =========================================================================
  // Web Audio API Synthesizer (Zero External Audio Files)
  // =========================================================================
  let audioCtx = null;

  function getAudioContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function playChime(type) {
    if (!audioEnabled) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'click') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(800, now + 0.05);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.05);
      } else if (type === 'success' || type === 'celebrate') {
        const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
        notes.forEach((freq, idx) => {
          const noteOsc = ctx.createOscillator();
          const noteGain = ctx.createGain();
          noteOsc.connect(noteGain);
          noteGain.connect(ctx.destination);
          noteOsc.type = 'triangle';
          noteOsc.frequency.setValueAtTime(freq, now + idx * 0.08);
          noteGain.gain.setValueAtTime(0.12, now + idx * 0.08);
          noteGain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.25);
          noteOsc.start(now + idx * 0.08);
          noteOsc.stop(now + idx * 0.08 + 0.25);
        });
      } else if (type === 'alert') {
        osc.type = 'square';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.setValueAtTime(880, now + 0.08);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.2);
      } else if (type === 'karma') {
        const notes = [659.25, 880.00, 1318.51];
        notes.forEach((freq, idx) => {
          const nOsc = ctx.createOscillator();
          const nGain = ctx.createGain();
          nOsc.connect(nGain);
          nGain.connect(ctx.destination);
          nOsc.type = 'sine';
          nOsc.frequency.setValueAtTime(freq, now + idx * 0.07);
          nGain.gain.setValueAtTime(0.1, now + idx * 0.07);
          nGain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.2);
          nOsc.start(now + idx * 0.07);
          nOsc.stop(now + idx * 0.07 + 0.2);
        });
      }
    } catch (e) {
      console.warn('Audio playback not supported or blocked:', e);
    }
  }

  window.toggleAudio = function () {
    audioEnabled = !audioEnabled;
    localStorage.setItem(STORAGE_KEYS.AUDIO, JSON.stringify(audioEnabled));
    updateAudioButtonUI();
    if (audioEnabled) playChime('click');
    showToast(audioEnabled ? '🔊 UI Sound Effects Enabled' : '🔇 UI Sound Muted');
  };

  function updateAudioButtonUI() {
    const btn = document.getElementById('soundToggleBtn');
    const icon = document.getElementById('soundIcon');
    const label = document.getElementById('soundLabel');
    if (btn && icon && label) {
      icon.textContent = audioEnabled ? '🔊' : '🔇';
      label.textContent = audioEnabled ? 'Sound ON' : 'Sound OFF';
    }
  }

  // =========================================================================
  // LocalStorage State Load & Save
  // =========================================================================
  function loadState() {
    try {
      const storedUsers = localStorage.getItem(STORAGE_KEYS.USERS);
      users = storedUsers ? JSON.parse(storedUsers) : INITIAL_USERS;

      const storedUser = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
      currentUser = storedUser ? JSON.parse(storedUser) : users[0];
      currentRole = currentUser ? currentUser.role : 'student';

      const storedItems = localStorage.getItem(STORAGE_KEYS.ITEMS);
      items = storedItems ? JSON.parse(storedItems) : INITIAL_ITEMS;

      const storedBuildings = localStorage.getItem(STORAGE_KEYS.BUILDINGS);
      buildings = storedBuildings ? JSON.parse(storedBuildings) : INITIAL_BUILDINGS;

      const storedClaims = localStorage.getItem(STORAGE_KEYS.CLAIMS);
      claims = storedClaims ? JSON.parse(storedClaims) : INITIAL_CLAIMS;

      const storedActivity = localStorage.getItem(STORAGE_KEYS.ACTIVITY);
      activityLog = storedActivity ? JSON.parse(storedActivity) : INITIAL_ACTIVITY;

      const storedAudio = localStorage.getItem(STORAGE_KEYS.AUDIO);
      if (storedAudio !== null) audioEnabled = JSON.parse(storedAudio);

      const storedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
      if (storedTheme !== null) darkMode = JSON.parse(storedTheme);
    } catch (e) {
      console.error('Error loading LocalStorage state:', e);
      users = INITIAL_USERS;
      currentUser = INITIAL_USERS[0];
      currentRole = 'student';
      items = INITIAL_ITEMS;
      buildings = INITIAL_BUILDINGS;
      claims = INITIAL_CLAIMS;
      activityLog = INITIAL_ACTIVITY;
    }
  }

  function saveUsers() {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  }

  function saveCurrentUser() {
    if (currentUser) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(currentUser));
      localStorage.setItem(STORAGE_KEYS.ROLE, currentUser.role);
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
  }

  function saveItems() {
    localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(items));
    updateStatisticsCounters();
  }

  function saveBuildings() {
    localStorage.setItem(STORAGE_KEYS.BUILDINGS, JSON.stringify(buildings));
  }

  function saveClaims() {
    localStorage.setItem(STORAGE_KEYS.CLAIMS, JSON.stringify(claims));
  }

  function saveActivity() {
    localStorage.setItem(STORAGE_KEYS.ACTIVITY, JSON.stringify(activityLog));
  }

  function logActivity(text) {
    activityLog.unshift({ time: 'Just now', text });
    if (activityLog.length > 30) activityLog.pop();
    saveActivity();
    renderActivityLog();
    updateLiveTicker();
  }

  // =========================================================================
  // Theme Toggle (Dark / Light Mode)
  // =========================================================================
  window.toggleTheme = function () {
    darkMode = !darkMode;
    localStorage.setItem(STORAGE_KEYS.THEME, JSON.stringify(darkMode));
    applyTheme();
    playChime('click');
    showToast(darkMode ? '🌙 Dark Mode Activated' : '☀️ Light Mode Activated');
  };

  function applyTheme() {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
    const themeIcon = document.getElementById('themeIcon');
    if (themeIcon) {
      themeIcon.textContent = darkMode ? '☀️' : '🌓';
    }
  }

  // =========================================================================
  // Statistics Bar Live Calculation
  // =========================================================================
  function updateStatisticsCounters() {
    const totalCount = items.length;
    const foundCount = items.filter(it => it.status === 'found-desk' || it.status === 'found-finder').length;
    const returnedCount = items.filter(it => it.status === 'returned').length;
    const activeCount = items.filter(it => it.status !== 'returned').length;

    const elTotal = document.getElementById('statTotalReports');
    const elFound = document.getElementById('statItemsFound');
    const elReturned = document.getElementById('statItemsReturned');
    const elActive = document.getElementById('statActiveReports');

    if (elTotal) elTotal.textContent = totalCount;
    if (elFound) elFound.textContent = foundCount;
    if (elReturned) elReturned.textContent = returnedCount;
    if (elActive) elActive.textContent = activeCount;

    // Header Quick Metrics
    const metricReturnRate = document.getElementById('metricReturnRate');
    if (metricReturnRate && totalCount > 0) {
      const rate = ((returnedCount / totalCount) * 100).toFixed(1);
      metricReturnRate.textContent = `${rate}%`;
    }
    const metricRecoveredCount = document.getElementById('metricRecoveredCount');
    if (metricRecoveredCount) metricRecoveredCount.textContent = returnedCount;
  }

  // =========================================================================
  // Canvas QR Code Generator (Zero External CDNs)
  // =========================================================================
  function generateQrOnCanvas(canvasId, text) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = 160;
    canvas.width = size;
    canvas.height = size;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, size, size);

    // Simple robust pseudo-QR pattern generator with functional corner anchors
    let hash = 0;
    for (let i = 0; i < text.length; i++) {
      hash = (hash << 5) - hash + text.charCodeAt(i);
      hash |= 0;
    }

    const gridSize = 21;
    const cellSize = Math.floor(size / gridSize);
    const offset = Math.floor((size - gridSize * cellSize) / 2);

    function drawFinder(x, y) {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(offset + x * cellSize, offset + y * cellSize, 7 * cellSize, 7 * cellSize);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(offset + (x + 1) * cellSize, offset + (y + 1) * cellSize, 5 * cellSize, 5 * cellSize);
      ctx.fillStyle = '#f37021';
      ctx.fillRect(offset + (x + 2) * cellSize, offset + (y + 2) * cellSize, 3 * cellSize, 3 * cellSize);
    }

    drawFinder(0, 0);
    drawFinder(gridSize - 7, 0);
    drawFinder(0, gridSize - 7);

    ctx.fillStyle = '#1e293b';
    for (let r = 0; r < gridSize; r++) {
      for (let c = 0; c < gridSize; c++) {
        if ((r < 8 && c < 8) || (r < 8 && c >= gridSize - 8) || (r >= gridSize - 8 && c < 8)) {
          continue;
        }
        const bit = Math.abs(Math.sin((r * 31 + c * 17) ^ hash));
        if (bit > 0.45) {
          ctx.fillRect(offset + c * cellSize, offset + r * cellSize, cellSize, cellSize);
        }
      }
    }
  }

  // =========================================================================
  // Smart Possible Match Algorithm
  // =========================================================================
  function calculatePossibleMatches() {
    const lostItems = items.filter(it => it.status === 'lost');
    const foundItems = items.filter(it => it.status === 'found-desk' || it.status === 'found-finder');
    const matches = [];

    lostItems.forEach(lost => {
      foundItems.forEach(found => {
        let score = 0;
        let reasons = [];

        // Factor 1: Category Match (40 pts)
        if (lost.category === found.category) {
          score += 40;
          reasons.push('Same item category');
        }

        // Factor 2: Building / Location Proximity (25 pts)
        if (lost.buildingId && found.buildingId && lost.buildingId === found.buildingId) {
          score += 25;
          reasons.push('Reported in the same campus building');
        } else if (lost.zone && found.zone && lost.zone === found.zone) {
          score += 15;
          reasons.push('Reported in the same campus sector');
        }

        // Factor 3: Keyword / Title Overlap (25 pts)
        const lostWords = (lost.title + ' ' + (lost.description || '')).toLowerCase().split(/\W+/).filter(w => w.length > 3);
        const foundWords = (found.title + ' ' + (found.description || '')).toLowerCase().split(/\W+/).filter(w => w.length > 3);
        const commonWords = lostWords.filter(w => foundWords.includes(w));
        if (commonWords.length > 0) {
          const pts = Math.min(25, commonWords.length * 8);
          score += pts;
          reasons.push(`Keywords matched: "${commonWords.slice(0, 3).join(', ')}"`);
        }

        // Factor 4: Timeline proximity (10 pts)
        score += 10;

        if (score >= 50) {
          matches.push({
            lost,
            found,
            score: Math.min(96, score),
            reasons
          });
        }
      });
    });

    return matches;
  }

  function getMatchForFoundItem(foundItemId) {
    const allMatches = calculatePossibleMatches();
    return allMatches.find(m => m.found.id === foundItemId);
  }

  // =========================================================================
  // Rendering: Item Discovery Cards & Filters
  // =========================================================================
  function renderItems() {
    const grid = document.getElementById('itemsGrid');
    if (!grid) return;

    let filtered = items.slice();

    // Search query filter
    if (activeFilters.search.trim()) {
      const q = activeFilters.search.toLowerCase().trim();
      filtered = filtered.filter(it => 
        it.title.toLowerCase().includes(q) ||
        (it.description && it.description.toLowerCase().includes(q)) ||
        it.location.toLowerCase().includes(q) ||
        it.category.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (activeFilters.category !== 'all') {
      filtered = filtered.filter(it => it.category === activeFilters.category);
    }

    // Status filter
    if (activeFilters.status === 'lost') {
      filtered = filtered.filter(it => it.status === 'lost');
    } else if (activeFilters.status === 'found') {
      filtered = filtered.filter(it => it.status === 'found-desk' || it.status === 'found-finder');
    } else if (activeFilters.status === 'returned') {
      filtered = filtered.filter(it => it.status === 'returned');
    } else if (activeFilters.status === 'matched') {
      const matchedFoundIds = calculatePossibleMatches().map(m => m.found.id);
      const matchedLostIds = calculatePossibleMatches().map(m => m.lost.id);
      filtered = filtered.filter(it => matchedFoundIds.includes(it.id) || matchedLostIds.includes(it.id));
    }

    // Location / Block filter
    if (activeFilters.location !== 'all') {
      filtered = filtered.filter(it => it.buildingId === activeFilters.location || (it.zone && it.zone.includes(activeFilters.location)));
    }

    // Sort
    if (activeFilters.sort === 'newest') {
      filtered.reverse();
    }

    const countLabel = document.getElementById('resultsCount');
    if (countLabel) {
      countLabel.textContent = `Showing ${filtered.length} of ${items.length} Campus Items`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 48px 20px; background: var(--bg-card); border-radius: var(--radius-xl); border: 1px dashed var(--border-color);">
          <div style="font-size: 2.4rem; margin-bottom: 12px;">🔍</div>
          <h4 style="font-size: 1.15rem; font-weight: 700; color: var(--navy-heading);">No Matching Campus Items Found</h4>
          <p style="font-size: 0.85rem; color: var(--text-muted); max-width: 420px; margin: 6px auto 16px;">Try adjusting your search terms, campus building filter, or report a new lost or found item.</p>
          <button class="btn btn-report-gradient" onclick="window.openLostModal()">Report Lost Item</button>
        </div>
      `;
      return;
    }

    const categoryIcons = {
      'id-card': '🆔',
      'laptop': '💻',
      'mobile': '📱',
      'wallet': '👛',
      'earbuds': '🎧',
      'books': '📚',
      'bottles': '🍶',
      'keys': '🔑',
      'bag': '🎒',
      'documents': '📄',
      'watch': '⌚',
      'clothing': '👕',
      'other': '📦'
    };

    grid.innerHTML = filtered.map(item => {
      const icon = categoryIcons[item.category] || '📦';
      const isLost = item.status === 'lost';
      const isReturned = item.status === 'returned';

      let statusBadgeClass = 'badge-found-desk';
      let statusText = 'Found at Desk';
      if (item.status === 'found-finder') {
        statusBadgeClass = 'badge-found-finder';
        statusText = 'With Finder';
      } else if (item.status === 'lost') {
        statusBadgeClass = 'badge-lost';
        statusText = 'Reported Missing';
      } else if (item.status === 'returned') {
        statusBadgeClass = 'badge-returned';
        statusText = 'Recovered & Returned';
      }

      const possibleMatch = !isLost && !isReturned ? getMatchForFoundItem(item.id) : null;

      return `
        <div class="item-card" data-item-id="${item.id}" id="item-card-${item.id}">
          <div class="item-card-top">
            <div class="category-icon-badge cat-${item.category}">${icon}</div>
            <span class="status-badge-pill ${statusBadgeClass}">${statusText}</span>
          </div>
          <div class="item-card-body">
            <h4 class="item-title">${escapeHtml(item.title)}</h4>
            <p class="item-desc">${escapeHtml(item.description || 'No description provided.')}</p>
            <div class="item-metadata-list">
              <div class="meta-row">
                <span>📍</span>
                <span><strong>Location:</strong> ${escapeHtml(item.location)}</span>
              </div>
              <div class="meta-row">
                <span>🕒</span>
                <span><strong>Reported:</strong> ${escapeHtml(item.date)}</span>
              </div>
              ${item.binTag ? `
                <div class="meta-row">
                  <span>🗄️</span>
                  <span><strong>Storage Desk:</strong> <span style="color:var(--lpu-orange); font-weight:700;">${escapeHtml(item.binTag)}</span></span>
                </div>
              ` : ''}
              ${item.regNoMasked ? `
                <div class="meta-row">
                  <span>🛡️</span>
                  <span><strong>Student ID:</strong> ${escapeHtml(item.regNoMasked)}</span>
                </div>
              ` : ''}
            </div>
            ${possibleMatch ? `
              <div class="possible-match-banner">
                <span>⚡</span>
                <span><strong>${possibleMatch.score}% Possible Match:</strong> Matches student lost report</span>
              </div>
            ` : ''}
          </div>
          <div class="item-card-footer">
            <button class="btn-card-action btn-card-view" onclick="window.viewItemDetails('${item.id}')">
              <span>View Details</span>
            </button>
            ${!isReturned ? (
              isLost ? `
                <button class="btn-card-action btn-card-claim" onclick="window.openFinderForLost('${item.id}')" style="background:#10b981;">
                  <span>I Found This!</span>
                </button>
              ` : `
                <button class="btn-card-action btn-card-claim" onclick="window.openClaimModal('${item.id}')">
                  <span>Claim Item</span>
                </button>
              `
            ) : `
              <button class="btn-card-action btn-card-view" style="color:#059669; font-weight:700;" disabled>
                <span>✓ Recovered</span>
              </button>
            `}
          </div>
        </div>
      `;
    }).join('');
  }

  function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>'"]/g, tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag));
  }

  // Filter Event Handlers
  window.setFilter = function (type, val, element) {
    playChime('click');
    activeFilters[type] = val;

    if (type === 'status') {
      document.querySelectorAll('.status-btn').forEach(btn => btn.classList.remove('active', 'lost-active', 'found-active', 'matched-active'));
      if (element) {
        element.classList.add('active');
        if (val === 'lost') element.classList.add('lost-active');
        if (val === 'found') element.classList.add('found-active');
        if (val === 'matched') element.classList.add('matched-active');
      }
    } else if (type === 'category') {
      document.querySelectorAll('.cat-chip').forEach(c => c.classList.remove('active'));
      if (element) element.classList.add('active');
    }

    renderItems();

    // Responsive auto-scroll: if user is on board, smoothly position search/grid into viewport
    if (currentTab === 'board') {
      const searchHero = document.querySelector('.search-hero');
      if (searchHero) {
        const rect = searchHero.getBoundingClientRect();
        if (rect.top < 65 || rect.top > window.innerHeight - 150) {
          const topPos = searchHero.getBoundingClientRect().top + window.pageYOffset - 110;
          window.scrollTo({ top: Math.max(0, topPos), behavior: 'smooth' });
        }
      }
    }
  };

  window.handleSearchInput = function (query) {
    activeFilters.search = query;
    renderItems();
  };

  window.handleLocationFilter = function (loc) {
    activeFilters.location = loc;
    renderItems();
  };

  window.handleSortChange = function (sortVal) {
    activeFilters.sort = sortVal;
    renderItems();
  };

  function syncFilterUI() {
    document.querySelectorAll('.status-btn').forEach(btn => {
      btn.classList.remove('active', 'lost-active', 'found-active', 'matched-active');
      if (btn.textContent.trim().toLowerCase().includes('all items')) {
        btn.classList.add('active');
      }
    });
    document.querySelectorAll('.cat-chip').forEach(c => {
      c.classList.remove('active');
      if (c.textContent.trim().toLowerCase().includes('all categories')) {
        c.classList.add('active');
      }
    });
    const searchInput = document.querySelector('.search-input-box input');
    if (searchInput) searchInput.value = '';
    const locSelect = document.querySelector('.search-bar-row .filter-select');
    if (locSelect) locSelect.value = 'all';
  }

  // =========================================================================
  // Tab Switching Engine (Intelligent Viewport Auto-Scroll)
  // =========================================================================
  window.switchTab = function (tabId, shouldScroll = true) {
    playChime('click');
    currentTab = tabId;

    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.tab-link').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.nav-link-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.drawer-link-btn').forEach(btn => btn.classList.remove('active'));

    const targetPanel = document.getElementById(`tab-${tabId}`);
    if (targetPanel) targetPanel.classList.add('active');

    // Highlight desktop links
    const desktopLink = document.querySelector(`.nav-link-btn[onclick*="'${tabId}'"]`);
    if (desktopLink) desktopLink.classList.add('active');

    // Highlight tabs bar
    const tabBtn = document.querySelector(`.tab-link[onclick*="'${tabId}'"]`);
    if (tabBtn) tabBtn.classList.add('active');

    // Highlight mobile drawer links
    const drawerLink = document.querySelector(`.drawer-link-btn[onclick*="'${tabId}'"]`);
    if (drawerLink) drawerLink.classList.add('active');

    window.closeMobileDrawer();

    // Tab-specific initializations
    if (tabId === 'map') {
      setTimeout(initCampusMap, 150);
    } else if (tabId === 'matches') {
      renderMatchCenter();
    } else if (tabId === 'student-dashboard') {
      renderStudentDashboard();
    } else if (tabId === 'admin-dashboard') {
      updateAuthUI();
      renderAdminDashboard();
    }

    // Responsive auto-scroll: smoothly scroll directly into the selected feature
    if (shouldScroll && typeof window.scrollTo === 'function') {
      if (tabId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (tabId === 'board') {
        const boardEl = document.getElementById('tab-board');
        if (boardEl) {
          const topPos = boardEl.getBoundingClientRect().top + window.pageYOffset - 110;
          window.scrollTo({ top: Math.max(0, topPos), behavior: 'smooth' });
        }
      } else {
        const tabsNav = document.querySelector('.main-tabs-nav');
        if (tabsNav) {
          const navTop = tabsNav.getBoundingClientRect().top + window.pageYOffset - 72;
          window.scrollTo({ top: Math.max(0, navTop), behavior: 'smooth' });
        } else if (targetPanel) {
          targetPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }
  };

  // Jump and Smooth-Scroll to specific item card on board
  window.scrollToItem = function (itemId) {
    playChime('click');
    window.switchTab('board', false);

    // Reset filters to guarantee item is visible
    activeFilters.status = 'all';
    activeFilters.category = 'all';
    activeFilters.search = '';
    activeFilters.location = 'all';
    syncFilterUI();
    renderItems();

    setTimeout(() => {
      const card = document.getElementById(`item-card-${itemId}`) || document.querySelector(`.item-card[data-item-id="${itemId}"]`);
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.classList.add('pulse-highlight-card');
        setTimeout(() => card.classList.remove('pulse-highlight-card'), 2800);
      } else {
        window.viewItemDetails(itemId);
      }
    }, 120);
  };

  // =========================================================================
  // REAL INTERACTIVE LPU CAMPUS MAP (LEAFLET.JS ENGINE)
  // =========================================================================
  const LPU_CENTER = [31.2554, 75.7050]; // Lovely Professional University Phagwara

  function initCampusMap() {
    const mapContainer = document.getElementById('leafletCampusMap');
    if (!mapContainer) return;

    // Check if Leaflet is loaded from CDN
    if (typeof L === 'undefined') {
      console.warn('Leaflet.js CDN not available. Initializing high-fidelity fallback vector map.');
      renderFallbackSvgMap();
      return;
    }

    if (leafletMap) {
      leafletMap.invalidateSize();
      return;
    }

    try {
      leafletMap = L.map('leafletCampusMap', {
        center: LPU_CENTER,
        zoom: 16,
        minZoom: 14,
        maxZoom: 19,
        zoomControl: false
      });

      // OpenStreetMap Tiles
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a> · Lovely Professional University',
        maxZoom: 19
      }).addTo(leafletMap);

      // Add Zoom Control at bottom right
      L.control.zoom({ position: 'bottomright' }).addTo(leafletMap);

      markerGroup = L.layerGroup().addTo(leafletMap);
      renderMapMarkers();
      renderMapSidebar();
      setupMapSearchAutocomplete();
    } catch (err) {
      console.error('Error initializing Leaflet map:', err);
      renderFallbackSvgMap();
    }
  }

  function getCategoryPinColor(cat) {
    switch (cat) {
      case 'Academic Blocks': return '#f37021'; // LPU Orange
      case 'Central Library': return '#6366f1'; // Indigo
      case 'Boys Hostels': return '#3b82f6'; // Blue
      case 'Girls Hostels': return '#ec4899'; // Rose
      case 'Food Courts': return '#10b981'; // Emerald
      case 'Mess': return '#f59e0b'; // Amber
      case 'Administration': return '#0f172a'; // Navy
      case 'Sports Facilities': return '#06b6d4'; // Cyan
      case 'Auditorium': return '#8b5cf6'; // Purple
      case 'Medical Facilities': return '#ef4444'; // Red
      case 'Main Gates': return '#64748b'; // Slate
      case 'Parking': return '#7c3aed'; // Violet
      default: return '#64748b';
    }
  }

  function getCategoryPinIcon(cat) {
    switch (cat) {
      case 'Academic Blocks': return '🎓';
      case 'Central Library': return '📚';
      case 'Boys Hostels': return '🏢';
      case 'Girls Hostels': return '🏡';
      case 'Food Courts': return '🍽️';
      case 'Mess': return '🍲';
      case 'Administration': return '🏛️';
      case 'Sports Facilities': return '⚽';
      case 'Auditorium': return '🎭';
      case 'Medical Facilities': return '🏥';
      case 'Main Gates': return '🚪';
      case 'Parking': return '🅿️';
      default: return '📍';
    }
  }

  function renderMapMarkers() {
    if (!leafletMap || !markerGroup) return;
    markerGroup.clearLayers();

    buildings.forEach(bld => {
      if (activeMapCategory !== 'all' && bld.category !== activeMapCategory) {
        return;
      }

      // Check how many active lost/found items exist in this building
      const activeItemsAtBuilding = items.filter(it => it.buildingId === bld.id && it.status !== 'returned');
      const itemCount = activeItemsAtBuilding.length;
      const hasActiveItems = itemCount > 0;
      const pinColor = getCategoryPinColor(bld.category);
      const iconSymbol = getCategoryPinIcon(bld.category);

      const customIcon = L.divIcon({
        className: 'custom-lpu-pin-wrapper',
        html: `
          <div class="custom-lpu-pin" title="${escapeHtml(bld.name)}">
            ${hasActiveItems ? '<div class="pin-active-pulse"></div>' : ''}
            <div class="pin-marker-body" style="background:${pinColor};">
              <span class="pin-marker-icon">${iconSymbol}</span>
            </div>
            ${itemCount > 0 ? `<span class="pin-count-badge">${itemCount}</span>` : ''}
          </div>
        `,
        iconSize: [36, 36],
        iconAnchor: [18, 36],
        popupAnchor: [0, -32]
      });

      const marker = L.marker([bld.lat, bld.lng], { icon: customIcon });

      const popupHtml = `
        <div class="building-popup-card">
          <div class="popup-building-title">${escapeHtml(bld.name)}</div>
          <span class="popup-verified-tag">✓ ${escapeHtml(bld.status || 'Verified Campus Landmark')}</span>
          <p class="popup-desc">${escapeHtml(bld.description || 'Authentic campus location at Lovely Professional University.')}</p>
          <div class="popup-items-count">📦 ${itemCount} Active Items Reported Here</div>
          <div class="popup-btn-group">
            <button class="popup-action-btn btn-popup-select" onclick="window.selectLocationForReport('${bld.id}')">
              📍 Select for Report
            </button>
            <button class="popup-action-btn btn-popup-items" onclick="window.filterItemsByBuilding('${bld.id}')">
              🔎 View Items Here
            </button>
          </div>
        </div>
      `;

      marker.bindPopup(popupHtml);
      marker.on('click', () => {
        playChime('click');
        inspectBuilding(bld.id);
      });

      markerGroup.addLayer(marker);
    });
  }

  window.filterMapCategory = function (cat, btnElement) {
    playChime('click');
    activeMapCategory = cat;

    document.querySelectorAll('.map-cat-btn').forEach(btn => btn.classList.remove('active'));
    if (btnElement) btnElement.classList.add('active');

    renderMapMarkers();
  };

  window.resetCampusMap = function () {
    playChime('click');
    if (leafletMap) {
      leafletMap.setView(LPU_CENTER, 16);
      if (routePolyline) {
        leafletMap.removeLayer(routePolyline);
        routePolyline = null;
      }
      showToast('🗺️ Map Reset to LPU Campus Centre');
    }
  };

  window.toggleMapFullscreen = function () {
    playChime('click');
    const container = document.getElementById('leafletCampusMap');
    if (!container) return;

    if (!document.fullscreenElement) {
      container.requestFullscreen().catch(err => console.warn(err));
    } else {
      document.exitFullscreen().catch(err => console.warn(err));
    }
    setTimeout(() => {
      if (leafletMap) leafletMap.invalidateSize();
    }, 200);
  };

  window.toggleWalkingRoute = function () {
    playChime('karma');
    if (!leafletMap) return;

    if (routePolyline) {
      leafletMap.removeLayer(routePolyline);
      routePolyline = null;
      showToast('Walking route overlay cleared');
      return;
    }

    // Walking path from Block 34 to Central Library (380m)
    const routeCoords = [
      [31.2562, 75.7046], // Block 34
      [31.2558, 75.7050],
      [31.2552, 75.7055],
      [31.2550, 75.7058]  // Central Library
    ];

    routePolyline = L.polyline(routeCoords, {
      color: '#f37021',
      weight: 5,
      opacity: 0.85,
      dashArray: '8, 8'
    }).addTo(leafletMap);

    leafletMap.fitBounds(routePolyline.getBounds(), { padding: [50, 50] });
    showToast('📍 Walking Route: Block 34 CSE ➔ Central Library (380m · ~4.5 mins)');
  };

  function setupMapSearchAutocomplete() {
    const input = document.getElementById('mapSearchInput');
    const popover = document.getElementById('mapSuggestionsPopover');
    if (!input || !popover) return;

    input.addEventListener('input', function () {
      const q = this.value.toLowerCase().trim();
      if (!q) {
        popover.classList.remove('show');
        return;
      }

      const matches = buildings.filter(b => 
        b.name.toLowerCase().includes(q) ||
        (b.block && b.block.toLowerCase().includes(q)) ||
        b.category.toLowerCase().includes(q)
      );

      if (matches.length === 0) {
        popover.innerHTML = `<div style="padding:12px; font-size:0.8rem; color:var(--text-muted); text-align:center;">No campus building found</div>`;
      } else {
        popover.innerHTML = matches.map(m => `
          <div class="suggestion-item" onclick="window.selectMapSuggestion('${m.id}')">
            <div>
              <strong>${escapeHtml(m.name)}</strong>
              <div style="font-size:0.72rem; color:var(--text-muted);">${escapeHtml(m.category)} · ${escapeHtml(m.block || '')}</div>
            </div>
            <span style="font-size:0.75rem; color:var(--lpu-orange); font-weight:700;">Fly to ➔</span>
          </div>
        `).join('');
      }
      popover.classList.add('show');
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('.map-search-row')) {
        popover.classList.remove('show');
      }
    });
  }

  window.selectMapSuggestion = function (buildingId) {
    const bld = buildings.find(b => b.id === buildingId);
    const popover = document.getElementById('mapSuggestionsPopover');
    if (popover) popover.classList.remove('show');
    if (!bld || !leafletMap) return;

    playChime('click');
    leafletMap.flyTo([bld.lat, bld.lng], 18, { duration: 1.2 });

    // Open popup
    if (markerGroup) {
      markerGroup.eachLayer(layer => {
        if (layer.getLatLng && layer.getLatLng().lat === bld.lat && layer.getLatLng().lng === bld.lng) {
          layer.openPopup();
        }
      });
    }

    inspectBuilding(buildingId);
    showToast(`📍 Focused on: ${bld.name}`);
  };

  function inspectBuilding(buildingId) {
    const bld = buildings.find(b => b.id === buildingId);
    const inspector = document.getElementById('buildingInspector');
    if (!bld || !inspector) return;

    const bldItems = items.filter(it => it.buildingId === bld.id);

    inspector.innerHTML = `
      <div class="inspector-name">${escapeHtml(bld.name)}</div>
      <div class="inspector-block">${escapeHtml(bld.category)} · ${escapeHtml(bld.block || 'General')}</div>
      <div class="inspector-details">
        <p>${escapeHtml(bld.description)}</p>
        <div style="margin-top:8px; font-size:0.75rem; color:#059669; font-weight:700;">
          ✓ ${escapeHtml(bld.status)}
        </div>
        <div style="margin-top:4px; font-size:0.72rem; color:var(--text-muted);">
          Coordinates: ${bld.lat.toFixed(4)}° N, ${bld.lng.toFixed(4)}° E
        </div>
      </div>
      <div style="margin-top:12px; padding-top:10px; border-top:1px solid var(--border-color);">
        <strong style="font-size:0.8rem; color:var(--navy-heading);">Active Reports at this Desk (${bldItems.length}):</strong>
        ${bldItems.length === 0 ? '<p style="font-size:0.74rem; color:var(--text-muted); margin-top:4px;">No active lost or found items at this desk.</p>' : `
          <ul style="margin-top:6px; padding-left:16px; font-size:0.75rem; color:var(--text-body);">
            ${bldItems.map(it => `<li><strong>${escapeHtml(it.title)}</strong> (${it.status === 'lost' ? 'Lost' : 'Found'})</li>`).join('')}
          </ul>
        `}
      </div>
      <div style="display:flex; gap:8px; margin-top:12px;">
        <button class="popup-action-btn btn-popup-select" onclick="window.selectLocationForReport('${bld.id}')">
          📍 Select for Report
        </button>
        <button class="popup-action-btn btn-popup-items" onclick="window.filterItemsByBuilding('${bld.id}')">
          View Items
        </button>
      </div>
    `;
  }

  function renderMapSidebar() {
    const inspector = document.getElementById('buildingInspector');
    if (inspector && buildings.length > 0) {
      inspectBuilding('bld-04'); // Default to Block 34
    }
  }

  window.selectLocationForReport = function (buildingId) {
    selectedReportLocationId = buildingId;
    playChime('click');
    const bld = buildings.find(b => b.id === buildingId);
    showToast(`📍 Selected ${bld ? bld.name : 'Campus Building'} for Report`);
    window.openFoundModal(buildingId);
  };

  window.filterItemsByBuilding = function (buildingId) {
    playChime('click');
    activeFilters.location = buildingId;
    window.switchTab('board');
    renderItems();
  };

  // Fallback vector map in case Leaflet CDN is offline
  function renderFallbackSvgMap() {
    const container = document.getElementById('leafletCampusMap');
    if (!container) return;
    container.innerHTML = `
      <div class="fallback-svg-map" style="padding: 24px; text-align: center; justify-content: center; align-items: center;">
        <div style="font-size: 2.5rem; margin-bottom: 8px;">🗺️</div>
        <h4 style="font-size: 1.2rem; font-weight: 800; color: var(--navy-heading);">LPU Campus Interactive Directory</h4>
        <span style="display:inline-block; margin:6px 0 16px; padding:3px 10px; background:#ffedd5; color:#c2410c; border-radius:var(--radius-full); font-size:0.75rem; font-weight:700;">
          Offline Vector Mode · OpenStreetMap Ready
        </span>
        <p style="font-size: 0.85rem; color: var(--text-muted); max-width: 480px; margin-bottom: 16px;">
          All 25 official LPU campus blocks and security drop-desks are verified and interactive below. Connect to the internet to stream real-time OpenStreetMap street tiles.
        </p>
        <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center; max-height:280px; overflow-y:auto; width:100%; max-width:680px;">
          ${buildings.map(b => `
            <div style="background:var(--bg-card); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:10px 14px; text-align:left; cursor:pointer; flex: 1 1 200px;" onclick="window.selectMapSuggestion('${b.id}')">
              <strong style="font-size:0.84rem; color:var(--navy-heading); display:block;">${escapeHtml(b.name)}</strong>
              <span style="font-size:0.72rem; color:var(--lpu-orange); font-weight:700;">${escapeHtml(b.category)}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    renderMapSidebar();
  }

  // =========================================================================
  // MATCH CENTER TAB
  // =========================================================================
  function renderMatchCenter() {
    const grid = document.getElementById('matchCenterGrid');
    if (!grid) return;

    const matches = calculatePossibleMatches();

    if (matches.length === 0) {
      grid.innerHTML = `
        <div style="grid-column:1/-1; text-align:center; padding:48px 20px; background:var(--bg-card); border-radius:var(--radius-xl); border:1px dashed var(--border-color);">
          <div style="font-size:2.2rem; margin-bottom:10px;">⚡</div>
          <h4 style="font-weight:700; color:var(--navy-heading);">No Automatic Potential Matches Detected</h4>
          <p style="font-size:0.85rem; color:var(--text-muted); max-width:460px; margin:6px auto 16px;">The platform continuously correlates lost and found reports. New matches will appear automatically as items are reported across campus.</p>
          <button class="btn btn-report-gradient" onclick="window.openLostModal()">Report Missing Item</button>
        </div>
      `;
      return;
    }

    grid.innerHTML = matches.map(match => `
      <div class="match-pair-card">
        <div class="match-score-strip">
          <span class="match-score-badge">⚡ ${match.score}% Correlation Score</span>
          <span style="font-size:0.74rem; color:var(--text-muted);">Algorithmic Prediction</span>
        </div>
        <div class="side-by-side-compare">
          <div class="compare-col">
            <span class="col-tag lost-tag">🔴 Reported Missing</span>
            <div class="col-item-title">${escapeHtml(match.lost.title)}</div>
            <div class="col-meta">📍 ${escapeHtml(match.lost.location)}</div>
            <div class="col-meta">🕒 ${escapeHtml(match.lost.date)}</div>
          </div>
          <div class="compare-col">
            <span class="col-tag found-tag">🟢 Found & Waiting</span>
            <div class="col-item-title">${escapeHtml(match.found.title)}</div>
            <div class="col-meta">📍 ${escapeHtml(match.found.location)}</div>
            <div class="col-meta">🕒 ${escapeHtml(match.found.date)}</div>
          </div>
        </div>
        <div style="font-size:0.75rem; color:var(--text-muted); background:var(--bg-alt); padding:8px 12px; border-radius:var(--radius-sm);">
          <strong>Match Factors:</strong> ${match.reasons.join(' · ')}
        </div>
        <div style="display:flex; gap:10px;">
          <button class="btn-card-action btn-card-claim" onclick="window.openClaimModal('${match.found.id}')">
            <span>Verify & Claim Found Item</span>
          </button>
          <button class="btn-card-action btn-card-view" onclick="window.viewItemDetails('${match.found.id}')">
            <span>Inspect Details</span>
          </button>
        </div>
      </div>
    `).join('');
  }

  // =========================================================================
  // MULTI-STEP REPORTING MODALS (LOST & FOUND WORKFLOWS)
  // =========================================================================
  window.openLostModal = function () {
    playChime('click');
    window.lostFormStep = 1;
    lostUploadedImage = null;
    updateLostStepUI();
    populateLocationDropdown('lostBlockSelect');
    const modal = document.getElementById('reportLostModal');
    if (modal) modal.classList.add('show');
    setTimeout(() => {
      const el = document.getElementById('lostTitle');
      if (el && el.focus) el.focus();
    }, 150);
  };

  window.closeLostModal = function () {
    const modal = document.getElementById('reportLostModal');
    if (modal) modal.classList.remove('show');
  };

  window.goToLostStep = function (step) {
    if (step < 1 || step > 3) return;
    if (step > 1) {
      const title = document.getElementById('lostTitle') ? document.getElementById('lostTitle').value.trim() : '';
      if (!title) {
        showToast('⚠️ Please enter the item name first');
        const el = document.getElementById('lostTitle');
        if (el && el.focus) el.focus();
        return;
      }
    }
    window.lostFormStep = step;
    updateLostStepUI();
    playChime('click');
  };

  window.nextLostStep = function () {
    window.handleLostStepAction();
  };

  window.handleLostStepAction = function () {
    if (window.lostFormStep === 1) {
      const title = document.getElementById('lostTitle') ? document.getElementById('lostTitle').value.trim() : '';
      if (!title) {
        showToast('⚠️ Please enter the item name');
        const el = document.getElementById('lostTitle');
        if (el && el.focus) el.focus();
        return;
      }
      window.lostFormStep = 2;
      updateLostStepUI();
      playChime('click');
    } else if (window.lostFormStep === 2) {
      window.lostFormStep = 3;
      updateLostStepUI();
      playChime('click');
    } else {
      window.submitLostReport();
    }
  };

  window.prevLostStep = function () {
    window.lostFormStep = Math.max(1, window.lostFormStep - 1);
    updateLostStepUI();
    playChime('click');
  };

  function updateLostStepUI() {
    for (let i = 1; i <= 3; i++) {
      const stepContent = document.getElementById(`lostStepContent${i}`);
      const indicator = document.getElementById(`lostStepInd${i}`);
      if (stepContent) {
        stepContent.classList.toggle('active', i === window.lostFormStep);
      }
      if (indicator) {
        indicator.classList.toggle('active', i === window.lostFormStep);
        indicator.classList.toggle('done', i < window.lostFormStep);
      }
    }

    const prevBtn = document.getElementById('lostPrevBtn');
    if (prevBtn) prevBtn.style.display = window.lostFormStep > 1 ? 'inline-flex' : 'none';

    const nextBtnText = document.getElementById('lostNextBtnText');
    if (nextBtnText) {
      if (window.lostFormStep === 1) nextBtnText.textContent = 'Next: Campus Location ➔';
      else if (window.lostFormStep === 2) nextBtnText.textContent = 'Next: Photo & Privacy ➔';
      else nextBtnText.textContent = '🔴 Submit Lost Report Now';
    }
  }

  window.submitLostReport = function () {
    const titleInput = document.getElementById('lostTitle');
    const title = titleInput ? titleInput.value.trim() : '';
    const categoryEl = document.getElementById('lostCategory');
    const category = categoryEl ? categoryEl.value : 'other';
    const descEl = document.getElementById('lostDesc');
    const desc = descEl ? descEl.value.trim() : '';
    const blockEl = document.getElementById('lostBlockSelect');
    const buildingId = blockEl ? blockEl.value : (buildings[0] ? buildings[0].id : 'bld-04');
    const landmarkEl = document.getElementById('lostLandmark');
    const landmark = landmarkEl ? landmarkEl.value.trim() : '';
    const dateEl = document.getElementById('lostDate');
    const date = (dateEl && dateEl.value) ? dateEl.value : 'Today';
    const contactEl = document.getElementById('lostContact');
    const contact = contactEl ? contactEl.value.trim() : '';

    if (!title) {
      showToast('⚠️ Please enter what you lost');
      window.goToLostStep(1);
      if (titleInput && titleInput.focus) titleInput.focus();
      return;
    }

    const bld = buildings.find(b => b.id === buildingId) || buildings[0] || { id: 'bld-04', name: 'Block 34', category: 'Academic' };
    const newId = `LPU-${Math.floor(1000 + Math.random() * 9000)}`;

    const newItem = {
      id: newId,
      title,
      category,
      status: 'lost',
      buildingId: bld.id,
      location: `${bld.name} ${landmark ? `(${landmark})` : ''}`,
      zone: bld.block || bld.category,
      date: `Today, ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
      description: desc || 'Lost on campus. Please contact finder or security desk.',
      finderName: `Reported Missing by ${contact ? contact.split('@')[0] : 'Student'}`,
      finderType: 'student',
      regNoMasked: contact && contact.includes('12') ? '1220****' : null,
      rawRegNo: null,
      binTag: null,
      walkingDist: 'Campus Search Active',
      securityQ: 'N/A (Missing Report)',
      securityAns: null,
      claimStatus: 'open',
      handoverOtp: null,
      image: lostUploadedImage
    };

    items.unshift(newItem);

    if (activeMatchedLostItemId) {
      const lostItem = items.find(it => it.id === activeMatchedLostItemId);
      if (lostItem) {
        lostItem.claimStatus = 'matched';
        lostItem.matchedFoundId = newId;
        logActivity(`🤝 Match confirmed: ${lostItem.title} found by student at ${bld.name}!`);
      }
      activeMatchedLostItemId = null;
    }

    saveItems();

    // Reset form fields
    if (titleInput) titleInput.value = '';
    if (descEl) descEl.value = '';
    if (landmarkEl) landmarkEl.value = '';
    if (contactEl) contactEl.value = '';
    if (dateEl) dateEl.value = '';
    lostUploadedImage = null;
    const preview = document.getElementById('lostImagePreview');
    if (preview) preview.style.display = 'none';

    window.closeLostModal();
    logActivity(`📢 New missing report filed: ${title} at ${bld.name}`);

    // Reset filters to guarantee item appears in feed
    activeFilters.status = 'all';
    activeFilters.category = 'all';
    activeFilters.search = '';
    activeFilters.location = 'all';
    syncFilterUI();

    // Switch to board tab
    window.switchTab('board');
    renderItems();
    renderStudentDashboard();

    playChime('celebrate');
    showSuccessCelebration(
      'Lost Item Successfully Reported!',
      `Tracking Reference: <strong>${newId}</strong><br>Category: <strong>${newItem.category}</strong><br>Location: <strong>${newItem.location}</strong><br><br>Our smart match algorithm is continuously monitoring all security desk deposits across the 600-acre campus.`
    );
    showToast(`✅ Reported "${title}" successfully!`);
  };

  // Report Found Item Modal
  let activeMatchedLostItemId = null;

  window.openFinderForLost = function (lostItemId) {
    playChime('click');
    const lostItem = items.find(it => it.id === lostItemId);
    if (!lostItem) {
      showToast('⚠️ Item not found');
      return;
    }

    activeMatchedLostItemId = lostItemId;
    window.foundFormStep = 1;
    foundUploadedImage = null;

    populateLocationDropdown('foundBlockSelect', lostItem.buildingId);

    // Pre-fill form values with the lost item's details
    const titleInput = document.getElementById('foundTitle');
    if (titleInput) titleInput.value = lostItem.title;

    const catSelect = document.getElementById('foundCategory');
    if (catSelect) catSelect.value = lostItem.category;

    const descInput = document.getElementById('foundDesc');
    if (descInput) descInput.value = `Found item matching missing report ${lostItem.id} (${lostItem.title}).`;

    updateFoundStepUI();

    const modal = document.getElementById('reportFoundModal');
    if (modal) modal.classList.add('show');

    showToast(`🎯 Pre-filled for "${lostItem.title}". Complete custody details to earn +50 Karma!`);
  };

  window.openFoundModal = function (preselectedBuildingId) {
    activeMatchedLostItemId = null;
    playChime('click');
    window.foundFormStep = 1;
    foundUploadedImage = null;
    updateFoundStepUI();
    populateLocationDropdown('foundBlockSelect', preselectedBuildingId);
    const modal = document.getElementById('reportFoundModal');
    if (modal) modal.classList.add('show');
    setTimeout(() => {
      const el = document.getElementById('foundTitle');
      if (el && el.focus) el.focus();
    }, 150);
  };

  window.closeFoundModal = function () {
    activeMatchedLostItemId = null;
    const modal = document.getElementById('reportFoundModal');
    if (modal) modal.classList.remove('show');
  };

  window.goToFoundStep = function (step) {
    if (step < 1 || step > 3) return;
    if (step > 1) {
      const title = document.getElementById('foundTitle') ? document.getElementById('foundTitle').value.trim() : '';
      if (!title) {
        showToast('⚠️ Please enter the item name first');
        const el = document.getElementById('foundTitle');
        if (el && el.focus) el.focus();
        return;
      }
    }
    window.foundFormStep = step;
    updateFoundStepUI();
    playChime('click');
  };

  window.nextFoundStep = function () {
    window.handleFoundStepAction();
  };

  window.handleFoundStepAction = function () {
    if (window.foundFormStep === 1) {
      const title = document.getElementById('foundTitle') ? document.getElementById('foundTitle').value.trim() : '';
      if (!title) {
        showToast('⚠️ Please enter the item name');
        const el = document.getElementById('foundTitle');
        if (el && el.focus) el.focus();
        return;
      }
      window.foundFormStep = 2;
      updateFoundStepUI();
      playChime('click');
    } else if (window.foundFormStep === 2) {
      window.foundFormStep = 3;
      updateFoundStepUI();
      playChime('click');
    } else {
      window.submitFoundReport();
    }
  };

  window.prevFoundStep = function () {
    window.foundFormStep = Math.max(1, window.foundFormStep - 1);
    updateFoundStepUI();
    playChime('click');
  };

  function updateFoundStepUI() {
    for (let i = 1; i <= 3; i++) {
      const stepContent = document.getElementById(`foundStepContent${i}`);
      const indicator = document.getElementById(`foundStepInd${i}`);
      if (stepContent) {
        stepContent.classList.toggle('active', i === window.foundFormStep);
      }
      if (indicator) {
        indicator.classList.toggle('active', i === window.foundFormStep);
        indicator.classList.toggle('done', i < window.foundFormStep);
      }
    }

    const prevBtn = document.getElementById('foundPrevBtn');
    if (prevBtn) prevBtn.style.display = window.foundFormStep > 1 ? 'inline-flex' : 'none';

    const nextBtnText = document.getElementById('foundNextBtnText');
    if (nextBtnText) {
      if (window.foundFormStep === 1) nextBtnText.textContent = 'Next: Campus Location ➔';
      else if (window.foundFormStep === 2) nextBtnText.textContent = 'Next: Custody & Karma ➔';
      else nextBtnText.textContent = '🟢 Submit & Earn +50 Karma ➔';
    }
  }

  window.submitFoundReport = function () {
    const titleInput = document.getElementById('foundTitle');
    const title = titleInput ? titleInput.value.trim() : '';
    const categoryEl = document.getElementById('foundCategory');
    const category = categoryEl ? categoryEl.value : 'other';
    const descEl = document.getElementById('foundDesc');
    const desc = descEl ? descEl.value.trim() : '';
    const blockEl = document.getElementById('foundBlockSelect');
    const buildingId = blockEl ? blockEl.value : (buildings[0] ? buildings[0].id : 'bld-04');
    const custodyEl = document.getElementById('foundCustodySelect');
    const custody = custodyEl ? custodyEl.value : 'desk';
    const secQEl = document.getElementById('foundSecurityQ');
    const securityQ = secQEl ? secQEl.value.trim() : '';
    const secAnsEl = document.getElementById('foundSecurityAns');
    const securityAns = secAnsEl ? secAnsEl.value.trim() : '';
    const regEl = document.getElementById('foundStudentReg');
    const regNo = regEl ? regEl.value.trim() : '';

    if (!title) {
      showToast('⚠️ Please enter what item was found');
      window.goToFoundStep(1);
      if (titleInput && titleInput.focus) titleInput.focus();
      return;
    }

    const bld = buildings.find(b => b.id === buildingId) || buildings[0] || { id: 'bld-04', name: 'Block 34', category: 'Academic' };
    const newId = `LPU-${Math.floor(1000 + Math.random() * 9000)}`;
    const randomBin = `Bin ${['A', 'B', 'C', 'D'][Math.floor(Math.random() * 4)]}-0${Math.floor(1 + Math.random() * 8)}`;
    const randomOtp = `${Math.floor(1000 + Math.random() * 9000)}`;

    let maskedReg = null;
    if (regNo) {
      maskedReg = regNo.length >= 8 ? `${regNo.substring(0, 4)}****` : 'Masked ID';
    }

    const newItem = {
      id: newId,
      title,
      category,
      status: custody === 'desk' ? 'found-desk' : 'found-finder',
      buildingId: bld.id,
      location: custody === 'desk' ? `${bld.name} · Helpdesk` : `Holding with Finder (${bld.block || 'Campus'})`,
      zone: bld.block || bld.category,
      date: `Today, ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
      description: desc || 'Found on campus. Claim via verified security question or desk inspection.',
      finderName: custody === 'desk' ? `${bld.name} Officer` : 'Aman Sharma (Student Finder)',
      finderType: custody === 'desk' ? 'security' : 'student',
      regNoMasked: maskedReg,
      rawRegNo: regNo || null,
      binTag: custody === 'desk' ? randomBin : null,
      walkingDist: 'Available at Desk',
      securityQ: securityQ || 'What color or distinguishing mark does the item have?',
      securityAns: securityAns || null,
      claimStatus: 'open',
      handoverOtp: randomOtp,
      image: foundUploadedImage
    };

    items.unshift(newItem);

    if (activeMatchedLostItemId) {
      const lostItem = items.find(it => it.id === activeMatchedLostItemId);
      if (lostItem) {
        lostItem.claimStatus = 'matched';
        lostItem.matchedFoundId = newId;
        logActivity(`🤝 Match confirmed: ${lostItem.title} found by student at ${bld.name}!`);
      }
      activeMatchedLostItemId = null;
    }

    saveItems();

    // Reset form fields
    if (titleInput) titleInput.value = '';
    if (descEl) descEl.value = '';
    if (secQEl) secQEl.value = '';
    if (secAnsEl) secAnsEl.value = '';
    if (regEl) regEl.value = '';
    foundUploadedImage = null;
    const preview = document.getElementById('foundImagePreview');
    if (preview) preview.style.display = 'none';

    window.closeFoundModal();
    logActivity(`🎁 Found item registered: ${title} at ${bld.name} (+50 Karma Points)`);

    // Reset filters to guarantee item appears in feed
    activeFilters.status = 'all';
    activeFilters.category = 'all';
    activeFilters.search = '';
    activeFilters.location = 'all';
    syncFilterUI();

    // Switch to board tab
    window.switchTab('board');
    renderItems();
    renderStudentDashboard();

    playChime('karma');
    showSuccessCelebration(
      'Found Item Successfully Registered!',
      `Tracking ID: <strong>${newId}</strong><br>Category: <strong>${newItem.category}</strong><br>Storage Tag: <strong>${newItem.binTag || 'Holding with Finder'}</strong><br><br>🎉 <strong>+50 Campus Karma Points</strong> awarded to your student account! Redeemable at UniMall Nescafe.`
    );
    showToast(`🎁 Found item "${title}" recorded! +50 Karma awarded.`);
  };

  function populateLocationDropdown(selectId, selectedId) {
    const sel = document.getElementById(selectId);
    if (!sel) return;
    sel.innerHTML = buildings.map(b => `
      <option value="${b.id}" ${b.id === selectedId ? 'selected' : ''}>
        ${escapeHtml(b.name)} (${escapeHtml(b.category)})
      </option>
    `).join('');
  }

  // File Upload Handlers (Pure Vanilla JS FileReader)
  window.handleImageUpload = function (event, type) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
      if (type === 'lost') {
        lostUploadedImage = e.target.result;
        const preview = document.getElementById('lostImagePreview');
        const img = document.getElementById('lostPreviewImg');
        if (preview && img) {
          img.src = lostUploadedImage;
          preview.style.display = 'block';
        }
      } else if (type === 'found') {
        foundUploadedImage = e.target.result;
        const preview = document.getElementById('foundImagePreview');
        const img = document.getElementById('foundPreviewImg');
        if (preview && img) {
          img.src = foundUploadedImage;
          preview.style.display = 'block';
        }
      }
      playChime('click');
      showToast('📷 Photo attached successfully');
    };
    reader.readAsDataURL(file);
  };

  // =========================================================================
  // ITEM DETAIL MODAL
  // =========================================================================
  window.viewItemDetails = function (itemId) {
    playChime('click');
    const item = items.find(it => it.id === itemId);
    if (!item) return;

    const modal = document.getElementById('itemDetailModal');
    const content = document.getElementById('itemDetailContent');
    if (!modal || !content) return;

    const bld = buildings.find(b => b.id === item.buildingId);

    content.innerHTML = `
      <div style="display:flex; flex-direction:column; gap:16px;">
        <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:12px;">
          <div>
            <span class="status-badge-pill ${item.status === 'lost' ? 'badge-lost' : (item.status === 'returned' ? 'badge-returned' : 'badge-found-desk')}">
              ${item.status === 'lost' ? 'Reported Lost' : (item.status === 'returned' ? 'Returned' : 'Found & In Custody')}
            </span>
            <h3 style="font-size:1.3rem; font-weight:800; color:var(--navy-heading); margin-top:6px;">${escapeHtml(item.title)}</h3>
            <span style="font-size:0.75rem; color:var(--text-muted);">Ref: ${item.id} · Category: ${escapeHtml(item.category)}</span>
          </div>
        </div>

        <div style="background:var(--bg-page); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:16px;">
          <h5 style="font-size:0.85rem; font-weight:700; color:var(--navy-heading); margin-bottom:6px;">Item Description</h5>
          <p style="font-size:0.85rem; color:var(--text-body);">${escapeHtml(item.description || 'No detailed description.')}</p>
        </div>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; font-size:0.8rem;">
          <div style="background:var(--bg-alt); padding:10px 14px; border-radius:var(--radius-md);">
            <strong>📍 Location:</strong><br>${escapeHtml(item.location)}
          </div>
          <div style="background:var(--bg-alt); padding:10px 14px; border-radius:var(--radius-md);">
            <strong>🕒 Date & Time:</strong><br>${escapeHtml(item.date)}
          </div>
          <div style="background:var(--bg-alt); padding:10px 14px; border-radius:var(--radius-md);">
            <strong>🛡️ Custody / Desk:</strong><br>${escapeHtml(item.binTag || item.finderName)}
          </div>
          <div style="background:var(--bg-alt); padding:10px 14px; border-radius:var(--radius-md);">
            <strong>🚶 Walking Distance:</strong><br>${escapeHtml(item.walkingDist || '5 mins walk')}
          </div>
        </div>

        ${item.securityQ ? `
          <div style="background:#fef3c7; border:1px solid #fde68a; border-radius:var(--radius-md); padding:12px 14px; font-size:0.8rem; color:#92400e;">
            <strong>🔒 Anti-Fraud Verification Challenge:</strong><br>
            "${escapeHtml(item.securityQ)}"<br>
            <span style="font-size:0.72rem; color:#b45309;">(Claimants must verify this detail with security staff prior to handover release)</span>
          </div>
        ` : ''}

        <div style="display:flex; gap:10px; margin-top:8px;">
          ${item.status === 'lost' ? `
            <button class="btn btn-success-gradient" style="flex:1;" onclick="window.closeItemDetailModal(); window.openFinderForLost('${item.id}');">
              🎁 I Found This!
            </button>
          ` : (item.status !== 'returned' ? `
            <button class="btn btn-report-gradient" style="flex:1;" onclick="window.closeItemDetailModal(); window.openClaimModal('${item.id}');">
              Claim This Item
            </button>
          ` : '')}
          <button class="btn-card-action btn-card-view" style="flex:1;" onclick="window.closeItemDetailModal()">
            Close
          </button>
        </div>
      </div>
    `;

    modal.classList.add('show');
  };

  window.closeItemDetailModal = function () {
    const modal = document.getElementById('itemDetailModal');
    if (modal) modal.classList.remove('show');
  };

  // =========================================================================
  // SECURE CLAIM WORKFLOW
  // =========================================================================
  let activeClaimItemId = null;

  window.openClaimModal = function (itemId) {
    playChime('click');
    activeClaimItemId = itemId;
    const item = items.find(it => it.id === itemId);
    if (!item) return;

    const modal = document.getElementById('claimItemModal');
    const titleEl = document.getElementById('claimItemTitle');
    const challengeEl = document.getElementById('claimSecurityQPrompt');
    if (titleEl) titleEl.textContent = item.title;
    if (challengeEl) {
      challengeEl.textContent = item.securityQ || 'What private detail or mark identifies this as yours?';
    }

    if (modal) modal.classList.add('show');
  };

  window.closeClaimModal = function () {
    const modal = document.getElementById('claimItemModal');
    if (modal) modal.classList.remove('show');
    activeClaimItemId = null;
  };

  window.submitClaim = function () {
    const item = items.find(it => it.id === activeClaimItemId);
    if (!item) return;

    const name = document.getElementById('claimantName').value.trim();
    const regNo = document.getElementById('claimantReg').value.trim();
    const contact = document.getElementById('claimantContact').value.trim();
    const proof = document.getElementById('claimProofText').value.trim();
    const ans = document.getElementById('claimSecurityAns').value.trim();

    if (!name || !regNo) {
      showToast('⚠️ Please enter your Full Name and LPU Registration Number');
      return;
    }

    const claimId = `CLM-${Math.floor(100 + Math.random() * 900)}`;

    const newClaim = {
      id: claimId,
      itemId: item.id,
      itemTitle: item.title,
      claimantName: name,
      claimantReg: regNo,
      contact: contact || `${regNo}@lpu.in`,
      ownershipExplanation: proof,
      secretDetail: proof,
      securityAnswer: ans,
      status: 'pending', // 'pending' | 'under-review' | 'approved' | 'rejected' | 'returned'
      submittedAt: 'Just now',
      reviewNote: ''
    };

    claims.unshift(newClaim);
    saveClaims();
    window.closeClaimModal();

    logActivity(`📝 New ownership claim submitted: ${claimId} for ${item.title}`);
    playChime('celebrate');
    showSuccessCelebration(
      'Claim Successfully Submitted!',
      `Claim ID: <strong>${claimId}</strong><br>Security Officers at ${item.location} are reviewing your ownership explanation and security response. You can track status on your Student Dashboard.`
    );
  };

  // =========================================================================
  // STUDENT DASHBOARD
  // =========================================================================
  function renderStudentDashboard() {
    const myLostContainer = document.getElementById('studentLostReports');
    const myFoundContainer = document.getElementById('studentFoundReports');
    const myClaimsContainer = document.getElementById('studentClaimsList');

    const myLost = items.filter(it => it.status === 'lost');
    const myFound = items.filter(it => it.finderType === 'student' || it.status === 'found-finder');

    if (myLostContainer) {
      myLostContainer.innerHTML = myLost.length === 0 ? '<p style="font-size:0.85rem; color:var(--text-muted);">No active lost item reports filed by you.</p>' : myLost.map(it => `
        <div style="background:var(--bg-page); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:14px; margin-bottom:10px; display:flex; justify-content:space-between; align-items:center;">
          <div>
            <strong>${escapeHtml(it.title)}</strong>
            <div style="font-size:0.75rem; color:var(--text-muted);">${escapeHtml(it.location)} · ${escapeHtml(it.date)}</div>
          </div>
          <span class="status-badge-pill badge-lost">Searching</span>
        </div>
      `).join('');
    }

    if (myFoundContainer) {
      myFoundContainer.innerHTML = myFound.length === 0 ? '<p style="font-size:0.85rem; color:var(--text-muted);">No found items reported yet.</p>' : myFound.map(it => `
        <div style="background:var(--bg-page); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:14px; margin-bottom:10px; display:flex; justify-content:space-between; align-items:center;">
          <div>
            <strong>${escapeHtml(it.title)}</strong>
            <div style="font-size:0.75rem; color:var(--text-muted);">${escapeHtml(it.location)} · +50 Karma Points</div>
          </div>
          <span class="status-badge-pill badge-found-finder">In Custody</span>
        </div>
      `).join('');
    }

    if (myClaimsContainer) {
      myClaimsContainer.innerHTML = claims.length === 0 ? '<p style="font-size:0.85rem; color:var(--text-muted);">No active claims filed.</p>' : claims.map(cl => `
        <div style="background:var(--bg-page); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:14px; margin-bottom:10px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <div>
            <strong>${escapeHtml(cl.itemTitle)}</strong>
            <div style="font-size:0.75rem; color:var(--text-muted);">Claim: ${cl.id} · Submitted: ${cl.submittedAt}</div>
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            <span class="status-badge-pill ${cl.status === 'approved' ? 'badge-found-desk' : (cl.status === 'rejected' ? 'badge-lost' : 'badge-under-review')}">
              ${cl.status === 'approved' ? '✓ Approved for Pickup' : (cl.status === 'rejected' ? '✗ Rejected' : 'Under Review')}
            </span>
            ${cl.status === 'approved' ? `
              <button class="action-btn-pill btn-approve" onclick="window.viewHandoverPass('${cl.itemId}')">
                Show OTP Pass
              </button>
            ` : ''}
          </div>
        </div>
      `).join('');
    }
  }

  window.switchStudentSubTab = function (subTabId, element) {
    playChime('click');
    document.querySelectorAll('.sub-tab-btn').forEach(btn => btn.classList.remove('active'));
    if (element) element.classList.add('active');

    document.querySelectorAll('.student-sub-content').forEach(c => c.style.display = 'none');
    const target = document.getElementById(`subTab-${subTabId}`);
    if (target) target.style.display = 'block';
  };

  // =========================================================================
  // ADMIN DASHBOARD & SECURITY KIOSK
  // =========================================================================
  function renderAdminDashboard() {
    renderAdminReportsTable();
    renderAdminClaimsTable();
    renderBuildingDirectoryTable();
    renderActivityLog();
  }

  function renderAdminReportsTable() {
    const tbody = document.getElementById('adminReportsTableBody');
    if (!tbody) return;

    tbody.innerHTML = items.map(it => `
      <tr>
        <td><strong>${it.id}</strong></td>
        <td>${escapeHtml(it.title)}</td>
        <td><span style="font-size:0.75rem; color:var(--text-muted);">${escapeHtml(it.category)}</span></td>
        <td>${escapeHtml(it.location)}</td>
        <td><span class="status-badge-pill ${it.status === 'lost' ? 'badge-lost' : (it.status === 'returned' ? 'badge-returned' : 'badge-found-desk')}">${it.status}</span></td>
        <td>${escapeHtml(it.binTag || '—')}</td>
        <td>
          <div style="display:flex; gap:6px;">
            ${it.status !== 'returned' ? `
              <button class="action-btn-pill btn-approve" onclick="window.markItemReturned('${it.id}')" title="Mark Returned">✓ Return</button>
            ` : ''}
            <button class="action-btn-pill btn-delete" onclick="window.confirmDeleteItem('${it.id}')" title="Delete Report">🗑️</button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  function renderAdminClaimsTable() {
    const tbody = document.getElementById('adminClaimsTableBody');
    if (!tbody) return;

    tbody.innerHTML = claims.length === 0 ? `<tr><td colspan="6" style="text-align:center; color:var(--text-muted);">No claims pending review.</td></tr>` : claims.map(cl => `
      <tr>
        <td><strong>${cl.id}</strong></td>
        <td>${escapeHtml(cl.itemTitle)}</td>
        <td><strong>${escapeHtml(cl.claimantName)}</strong><br><span style="font-size:0.72rem; color:var(--text-muted);">${escapeHtml(cl.claimantReg)}</span></td>
        <td><span style="font-size:0.78rem;">${escapeHtml(cl.ownershipExplanation || 'No note')}</span></td>
        <td><span class="status-badge-pill ${cl.status === 'approved' ? 'badge-found-desk' : (cl.status === 'rejected' ? 'badge-lost' : 'badge-under-review')}">${cl.status}</span></td>
        <td>
          ${cl.status === 'pending' || cl.status === 'under-review' ? `
            <div style="display:flex; gap:6px;">
              <button class="action-btn-pill btn-approve" onclick="window.approveClaim('${cl.id}')">Approve</button>
              <button class="action-btn-pill btn-reject" onclick="window.rejectClaim('${cl.id}')">Reject</button>
            </div>
          ` : `
            <span style="font-size:0.75rem; color:var(--text-muted); font-weight:600;">Processed</span>
          `}
        </td>
      </tr>
    `).join('');
  }

  window.approveClaim = function (claimId) {
    const cl = claims.find(c => c.id === claimId);
    if (!cl) return;

    cl.status = 'approved';
    const item = items.find(it => it.id === cl.itemId);
    if (item) {
      item.claimStatus = 'approved';
      if (!item.handoverOtp) {
        item.handoverOtp = `${Math.floor(1000 + Math.random() * 9000)}`;
      }
      saveItems();
    }
    saveClaims();
    logActivity(`🛡️ Claim ${claimId} approved by Chief Security Officer for ${cl.itemTitle}`);
    playChime('success');
    showToast(`✓ Claim ${claimId} Approved! 4-digit Handover OTP generated for student pickup.`);
    renderAdminClaimsTable();
  };

  window.rejectClaim = function (claimId) {
    const cl = claims.find(c => c.id === claimId);
    if (!cl) return;
    cl.status = 'rejected';
    saveClaims();
    logActivity(`⚠️ Claim ${claimId} rejected by Chief Security Officer`);
    playChime('click');
    showToast(`Claim ${claimId} Rejected.`);
    renderAdminClaimsTable();
  };

  window.markItemReturned = function (itemId) {
    const it = items.find(i => i.id === itemId);
    if (!it) return;
    it.status = 'returned';
    it.claimStatus = 'returned';
    saveItems();
    logActivity(`🤝 Item ${itemId} (${it.title}) handed over and marked as Returned.`);
    playChime('karma');
    showToast(`Item ${itemId} marked as successfully Returned.`);
    renderAdminReportsTable();
    updateStatisticsCounters();
  };

  window.confirmDeleteItem = function (itemId) {
    playChime('alert');
    if (confirm(`Are you sure you want to delete report ${itemId}? This action is irreversible.`)) {
      items = items.filter(it => it.id !== itemId);
      saveItems();
      logActivity(`🗑️ Admin deleted report ${itemId}`);
      showToast(`Report ${itemId} deleted.`);
      renderAdminReportsTable();
      renderItems();
    }
  };

  window.verifyKioskOtp = function () {
    const d1 = document.getElementById('otpD1').value;
    const d2 = document.getElementById('otpD2').value;
    const d3 = document.getElementById('otpD3').value;
    const d4 = document.getElementById('otpD4').value;
    const enteredOtp = `${d1}${d2}${d3}${d4}`;

    if (enteredOtp.length < 4) {
      showToast('⚠️ Please enter the complete 4-digit Handover OTP');
      return;
    }

    const matchedItem = items.find(it => it.handoverOtp === enteredOtp && it.status !== 'returned');

    if (matchedItem) {
      matchedItem.status = 'returned';
      matchedItem.claimStatus = 'returned';
      saveItems();
      logActivity(`🛡️ Security Officer verified OTP (${enteredOtp}) and released ${matchedItem.title} to student.`);
      playChime('celebrate');
      showSuccessCelebration(
        'Handover Verification Confirmed!',
        `OTP Verified: <strong>${enteredOtp}</strong><br>Item: <strong>${matchedItem.title}</strong><br>Handover logged in university security archives. Thank you for securing our campus!`
      );
      // Clear inputs
      document.getElementById('otpD1').value = '';
      document.getElementById('otpD2').value = '';
      document.getElementById('otpD3').value = '';
      document.getElementById('otpD4').value = '';
      renderAdminReportsTable();
    } else {
      playChime('alert');
      showToast('❌ Invalid Handover OTP or item already collected. Please verify student pass.');
    }
  };

  // =========================================================================
  // CAMPUS DIRECTORY MANAGEMENT (ADMIN PANEL)
  // =========================================================================
  function renderBuildingDirectoryTable() {
    const tbody = document.getElementById('adminBuildingsTableBody');
    if (!tbody) return;

    tbody.innerHTML = buildings.map(b => `
      <tr>
        <td><strong>${b.id}</strong></td>
        <td><strong>${escapeHtml(b.name)}</strong><br><span style="font-size:0.72rem; color:var(--text-muted);">${escapeHtml(b.description || '')}</span></td>
        <td><span style="font-size:0.75rem; color:var(--lpu-orange); font-weight:700;">${escapeHtml(b.category)}</span></td>
        <td><code>${b.lat.toFixed(4)}, ${b.lng.toFixed(4)}</code></td>
        <td>
          <span class="popup-verified-tag" style="background:${b.verified ? '#d1fae5' : '#fee2e2'}; color:${b.verified ? '#065f46' : '#991b1b'};">
            ${b.verified ? '✓ Verified' : '⚠️ Needs Survey'}
          </span>
        </td>
        <td>
          <div style="display:flex; gap:6px;">
            <button class="action-btn-pill btn-edit" onclick="window.toggleBuildingVerification('${b.id}')">
              ${b.verified ? 'Unverify' : 'Verify'}
            </button>
            <button class="action-btn-pill btn-delete" onclick="window.deleteBuilding('${b.id}')">🗑️</button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  window.toggleBuildingVerification = function (bldId) {
    const bld = buildings.find(b => b.id === bldId);
    if (!bld) return;
    bld.verified = !bld.verified;
    bld.status = bld.verified ? 'Verified Campus Landmark' : 'Location Needs Verification';
    saveBuildings();
    playChime('click');
    showToast(`Building ${bld.name} verification status updated.`);
    renderBuildingDirectoryTable();
    renderMapMarkers();
  };

  window.deleteBuilding = function (bldId) {
    playChime('alert');
    if (confirm(`Remove campus building ${bldId} from map directory?`)) {
      buildings = buildings.filter(b => b.id !== bldId);
      saveBuildings();
      showToast(`Building ${bldId} removed.`);
      renderBuildingDirectoryTable();
      renderMapMarkers();
    }
  };

  window.openAddBuildingModal = function () {
    playChime('click');
    const modal = document.getElementById('addBuildingModal');
    if (modal) modal.classList.add('show');
  };

  window.closeAddBuildingModal = function () {
    const modal = document.getElementById('addBuildingModal');
    if (modal) modal.classList.remove('show');
  };

  window.submitNewBuilding = function () {
    const name = document.getElementById('newBldName').value.trim();
    const block = document.getElementById('newBldBlock').value.trim();
    const cat = document.getElementById('newBldCategory').value;
    const lat = parseFloat(document.getElementById('newBldLat').value);
    const lng = parseFloat(document.getElementById('newBldLng').value);
    const desc = document.getElementById('newBldDesc').value.trim();

    if (!name || isNaN(lat) || isNaN(lng)) {
      showToast('⚠️ Please enter Building Name and valid Latitude/Longitude coordinates.');
      return;
    }

    // Duplicate coordinate check!
    const duplicate = buildings.find(b => Math.abs(b.lat - lat) < 0.0001 && Math.abs(b.lng - lng) < 0.0001);
    if (duplicate) {
      playChime('alert');
      alert(`⚠️ Coordinate Conflict Detected: Coordinates (${lat}, ${lng}) are nearly identical to existing building: "${duplicate.name}". Please provide distinct campus coordinates.`);
      return;
    }

    const newBld = {
      id: `bld-${buildings.length + 1 < 10 ? '0' : ''}${buildings.length + 1}`,
      name,
      block: block || name,
      lat,
      lng,
      category: cat,
      verified: true,
      status: 'Verified Campus Landmark',
      description: desc || 'Newly mapped LPU campus facility.',
      source: 'Admin Geo-Survey'
    };

    buildings.push(newBld);
    saveBuildings();
    window.closeAddBuildingModal();
    logActivity(`🗺️ Admin added new campus landmark: ${name} (${cat})`);
    playChime('success');
    showToast(`✓ Campus Landmark "${name}" added to map directory!`);
    renderBuildingDirectoryTable();
    renderMapMarkers();
  };

  // Export & Import Directory as JSON / GeoJSON
  window.exportCampusDirectoryJson = function () {
    playChime('click');
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(buildings, null, 2));
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute('href', dataStr);
    dlAnchor.setAttribute('download', 'lpu-campus-directory.json');
    dlAnchor.click();
    showToast('💾 Campus Building Directory JSON exported');
  };

  window.exportCampusDirectoryGeoJson = function () {
    playChime('click');
    const geoJson = {
      type: 'FeatureCollection',
      features: buildings.map(b => ({
        type: 'Feature',
        properties: {
          id: b.id,
          name: b.name,
          block: b.block,
          category: b.category,
          status: b.status,
          description: b.description
        },
        geometry: {
          type: 'Point',
          coordinates: [b.lng, b.lat]
        }
      }))
    };
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(geoJson, null, 2));
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute('href', dataStr);
    dlAnchor.setAttribute('download', 'lpu-campus-map.geojson');
    dlAnchor.click();
    showToast('🗺️ Campus Map GeoJSON exported');
  };

  // =========================================================================
  // HANDOVER DIGITAL PASS & QR CODE MODAL
  // =========================================================================
  window.viewHandoverPass = function (itemId) {
    playChime('click');
    const item = items.find(it => it.id === itemId);
    if (!item) return;

    const modal = document.getElementById('handoverPassModal');
    const titleEl = document.getElementById('passItemTitle');
    const otpEl = document.getElementById('passOtpValue');
    const deskEl = document.getElementById('passDeskLocation');
    const binEl = document.getElementById('passDeskBin');

    if (titleEl) titleEl.textContent = item.title;
    if (otpEl) otpEl.textContent = item.handoverOtp || '8492';
    if (deskEl) deskEl.textContent = item.location;
    if (binEl) binEl.textContent = item.binTag || 'Security Safe Box';

    generateQrOnCanvas('handoverPassQrCanvas', `LPU-PASS:${item.id}:${item.handoverOtp || '8492'}`);

    if (modal) modal.classList.add('show');
  };

  window.closeHandoverPassModal = function () {
    const modal = document.getElementById('handoverPassModal');
    if (modal) modal.classList.remove('show');
  };

  window.printHandoverPass = function () {
    window.print();
  };

  // =========================================================================
  // SUCCESS CELEBRATION MODAL
  // =========================================================================
  function showSuccessCelebration(title, messageHtml) {
    const modal = document.getElementById('successCelebrationModal');
    const titleEl = document.getElementById('successModalTitle');
    const msgEl = document.getElementById('successModalMessage');
    if (titleEl) titleEl.textContent = title;
    if (msgEl) msgEl.innerHTML = messageHtml;
    if (modal) modal.classList.add('show');
  }

  window.closeSuccessModal = function () {
    const modal = document.getElementById('successCelebrationModal');
    if (modal) modal.classList.remove('show');
  };

  // =========================================================================
  // NOTIFICATIONS, LIVE TICKER & TOAST SYSTEM
  // =========================================================================
  window.toggleNotifications = function () {
    playChime('click');
    const drop = document.getElementById('notifDropdown');
    if (drop) {
      drop.classList.toggle('show');
      renderNotifications();
    }
  };

  function renderNotifications() {
    const list = document.getElementById('notifList');
    const countEl = document.getElementById('notifCount');
    if (!list) return;

    const unread = notifications.filter(n => n.unread).length;
    if (countEl) countEl.textContent = unread;

    list.innerHTML = notifications.map(n => `
      <div class="notif-item ${n.unread ? 'unread' : ''}" onclick="window.markNotifRead(${n.id})">
        <div class="notif-icon">🔔</div>
        <div class="notif-body">
          <div class="notif-title">${escapeHtml(n.title)}</div>
          <div style="font-size:0.75rem; color:var(--text-body);">${escapeHtml(n.desc)}</div>
          <div class="notif-time">${escapeHtml(n.time)}</div>
        </div>
      </div>
    `).join('');
  }

  window.markNotifRead = function (id) {
    const n = notifications.find(notif => notif.id === id);
    if (n) n.unread = false;
    renderNotifications();
  };

  window.clearNotifications = function () {
    notifications.forEach(n => n.unread = false);
    renderNotifications();
    showToast('All notifications marked as read.');
  };

  function renderActivityLog() {
    const container = document.getElementById('adminActivityLog');
    if (!container) return;

    container.innerHTML = activityLog.map(act => `
      <div style="padding:10px 14px; border-bottom:1px solid var(--border-color); font-size:0.82rem; display:flex; gap:12px;">
        <span style="color:var(--lpu-orange); font-weight:700; white-space:nowrap;">${escapeHtml(act.time)}</span>
        <span style="color:var(--text-main);">${escapeHtml(act.text)}</span>
      </div>
    `).join('');
  }

  function updateLiveTicker() {
    const ticker = document.getElementById('liveTickerText');
    if (!ticker || activityLog.length === 0) return;
    const latestItems = activityLog.slice(0, 3).map(a => `<span>${escapeHtml(a.text)}</span>`).join(' · ');
    ticker.innerHTML = latestItems;
  }

  // Toast System
  function showToast(message) {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'lpu-toast';
    toast.innerHTML = `<span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      toast.style.transition = 'all 0.3s ease-out';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }
  window.showToast = showToast;

  // Mobile Drawer Navigation
  window.openMobileDrawer = function () {
    playChime('click');
    const drawer = document.getElementById('mobileNavDrawer');
    const backdrop = document.getElementById('drawerBackdrop');
    if (drawer) drawer.classList.add('open');
    if (backdrop) backdrop.classList.add('show');
  };

  window.closeMobileDrawer = function () {
    const drawer = document.getElementById('mobileNavDrawer');
    const backdrop = document.getElementById('drawerBackdrop');
    if (drawer) drawer.classList.remove('open');
    if (backdrop) backdrop.classList.remove('show');
  };

  // Header Report Dropdown Popover
  window.toggleReportDropdown = function () {
    playChime('click');
    const pop = document.getElementById('reportMenuPopover');
    if (pop) pop.classList.toggle('show');
  };

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.report-item-dropdown')) {
      const pop = document.getElementById('reportMenuPopover');
      if (pop) pop.classList.remove('show');
    }
    if (!e.target.closest('#notifBtn') && !e.target.closest('#notifDropdown')) {
      const drop = document.getElementById('notifDropdown');
      if (drop) drop.classList.remove('show');
    }
  });

  // Switch Active User Persona / Role
  window.switchRole = function (role) {
    playChime('click');
    if (role === 'security' || role === 'admin' || role === 'faculty') {
      window.quickFillLogin('admin');
    } else {
      window.quickFillLogin('student');
    }
  };

  // =========================================================================
  // REAL AUTHENTICATION & ROLE-BASED ACCESS CONTROL (STUDENT VS ADMIN)
  // =========================================================================
  window.handleAuthTriggerClick = function () {
    playChime('click');
    if (currentUser) {
      const pop = document.getElementById('userProfileMenuPopover');
      if (pop) pop.classList.toggle('show');
    } else {
      window.openAuthModal('signin');
    }
  };

  window.closeUserMenuPopover = function () {
    const pop = document.getElementById('userProfileMenuPopover');
    if (pop) pop.classList.remove('show');
  };

  window.openAuthModal = function (tab = 'signin') {
    playChime('click');
    window.switchAuthTab(tab);
    const modal = document.getElementById('authModal');
    if (modal) modal.classList.add('show');
  };

  window.closeAuthModal = function () {
    const modal = document.getElementById('authModal');
    if (modal) modal.classList.remove('show');
  };

  window.switchAuthTab = function (tab) {
    const btnIn = document.getElementById('tabSignInBtn');
    const btnUp = document.getElementById('tabSignUpBtn');
    const pnlIn = document.getElementById('authSignInPanel');
    const pnlUp = document.getElementById('authSignUpPanel');
    const heading = document.getElementById('authModalHeading');

    if (tab === 'signin') {
      if (btnIn) btnIn.classList.add('active');
      if (btnUp) btnUp.classList.remove('active');
      if (pnlIn) pnlIn.style.display = 'block';
      if (pnlUp) pnlUp.style.display = 'none';
      if (heading) heading.textContent = '🔐 Campus Account Sign In';
    } else {
      if (btnIn) btnIn.classList.remove('active');
      if (btnUp) btnUp.classList.add('active');
      if (pnlIn) pnlIn.style.display = 'none';
      if (pnlUp) pnlUp.style.display = 'block';
      if (heading) heading.textContent = '📝 Create Campus Connect Account';
    }
  };

  window.handleRoleRadioChange = function (role) {
    const cardStudent = document.getElementById('roleCardStudent');
    const cardAdmin = document.getElementById('roleCardAdmin');
    const keyGroup = document.getElementById('adminSecretKeyGroup');

    if (role === 'admin') {
      if (cardStudent) cardStudent.classList.remove('active');
      if (cardAdmin) cardAdmin.classList.add('active');
      if (keyGroup) keyGroup.style.display = 'block';
    } else {
      if (cardStudent) cardStudent.classList.add('active');
      if (cardAdmin) cardAdmin.classList.remove('active');
      if (keyGroup) keyGroup.style.display = 'none';
    }
  };

  window.handleGoogleLogin = function () {
    playChime('celebrate');
    // Authentic Google account connected in user profile: piyushyadavas123@gmail.com
    let user = users.find(u => u.email === 'piyushyadavas123@gmail.com');
    if (!user) {
      user = {
        id: `USR-${Math.floor(1000 + Math.random() * 9000)}`,
        name: 'Piyush Kumar',
        email: 'piyushyadavas123@gmail.com',
        phone: '9876543210',
        regNo: '12204918',
        role: 'student',
        karma: 150,
        avatar: '👨‍🎓',
        createdAt: new Date().toISOString().split('T')[0]
      };
      users.push(user);
      saveUsers();
    }

    currentUser = user;
    currentRole = user.role;
    saveCurrentUser();
    window.closeAuthModal();
    updateAuthUI();

    showSuccessCelebration(
      'Signed In with Google!',
      `Welcome, <strong>${user.name}</strong>!<br>Signed in via <strong>${user.email}</strong>.<br>Account Role: <strong>🎓 Student / Campus Resident</strong>.`
    );
    showToast(`✅ Welcome back, ${user.name}!`);
  };

  window.handleUserSignIn = function () {
    const idEl = document.getElementById('loginIdentifier');
    const passEl = document.getElementById('loginPassword');
    const identifier = idEl ? idEl.value.trim() : '';
    const password = passEl ? passEl.value : '';

    if (!identifier) {
      showToast('⚠️ Please enter your Gmail, LPU Email or Mobile Number');
      if (idEl) idEl.focus();
      return;
    }

    const user = users.find(u => 
      (u.email.toLowerCase() === identifier.toLowerCase() || u.phone === identifier || u.regNo === identifier)
    );

    if (!user || (user.password && password && user.password !== password)) {
      showToast('⚠️ Invalid credentials. Use demo evaluation logins or check password.');
      return;
    }

    playChime('celebrate');
    currentUser = user;
    currentRole = user.role;
    saveCurrentUser();
    window.closeAuthModal();
    updateAuthUI();

    if (idEl) idEl.value = '';
    if (passEl) passEl.value = '';

    showToast(`✅ Signed in as ${user.name} (${user.role === 'admin' ? '🛡️ Campus Admin' : '🎓 Student'})`);

    if (user.role === 'admin') {
      window.switchTab('admin-dashboard');
    } else {
      window.switchTab('student-dashboard');
    }
  };

  window.handleUserSignUp = function () {
    const nameEl = document.getElementById('regFullName');
    const idEl = document.getElementById('regIdentifier');
    const regNoEl = document.getElementById('regStudentReg');
    const passEl = document.getElementById('regPassword');
    const adminKeyEl = document.getElementById('regAdminKey');

    const name = nameEl ? nameEl.value.trim() : '';
    const identifier = idEl ? idEl.value.trim() : '';
    const regNo = regNoEl ? regNoEl.value.trim() : '';
    const password = passEl ? passEl.value : '';
    const roleRadio = document.querySelector('input[name="accountRoleType"]:checked');
    const role = roleRadio ? roleRadio.value : 'student';

    if (!name || !identifier) {
      showToast('⚠️ Full Name and Email/Mobile are required');
      return;
    }

    if (role === 'admin') {
      const adminKey = adminKeyEl ? adminKeyEl.value.trim() : '';
      if (adminKey !== 'LPUADMIN2026') {
        showToast('⚠️ Incorrect Admin Key! Evaluation key is: LPUADMIN2026');
        return;
      }
    }

    const isEmail = identifier.includes('@');
    const newUser = {
      id: `USR-${Math.floor(1000 + Math.random() * 9000)}`,
      name,
      email: isEmail ? identifier : `${identifier}@lpu-sms.in`,
      phone: !isEmail ? identifier : '9876543210',
      regNo: regNo || (role === 'admin' ? 'STAFF-SEC' : '12204918'),
      role,
      password: password || 'password123',
      karma: role === 'admin' ? 500 : 50,
      avatar: role === 'admin' ? '🛡️' : '👨‍🎓',
      createdAt: new Date().toISOString().split('T')[0]
    };

    users.push(newUser);
    saveUsers();

    currentUser = newUser;
    currentRole = newUser.role;
    saveCurrentUser();
    window.closeAuthModal();
    updateAuthUI();

    playChime('celebrate');
    showSuccessCelebration(
      'Account Created Successfully!',
      `Welcome to LPU Campus Connect, <strong>${newUser.name}</strong>!<br>Account ID: <strong>${newUser.id}</strong><br>Role: <strong>${role === 'admin' ? '🛡️ Campus Security Admin' : '🎓 Student'}</strong>.`
    );
    showToast(`🎉 Account created! Welcome, ${newUser.name}.`);

    if (role === 'admin') {
      window.switchTab('admin-dashboard');
    } else {
      window.switchTab('student-dashboard');
    }
  };

  window.quickFillLogin = function (role) {
    playChime('click');
    let user = users.find(u => u.role === role);
    if (!user) {
      user = role === 'admin' ? INITIAL_USERS[1] : INITIAL_USERS[0];
    }
    currentUser = user;
    currentRole = user.role;
    saveCurrentUser();
    window.closeAuthModal();
    updateAuthUI();

    showToast(`⚡ Switched to ${user.name} (${user.role === 'admin' ? '🛡️ Security Officer' : '🎓 Student'})`);

    if (role === 'admin') {
      window.switchTab('admin-dashboard');
    } else {
      window.switchTab('student-dashboard');
    }
  };

  window.logoutUser = function () {
    playChime('click');
    const oldName = currentUser ? currentUser.name : 'User';
    currentUser = null;
    currentRole = 'student';
    saveCurrentUser();
    window.closeUserMenuPopover();
    updateAuthUI();
    window.switchTab('board');
    showToast(`👋 Signed out successfully. See you soon, ${oldName}!`);
  };

  window.handleForgotPassword = function () {
    showToast('📩 Password reset instructions sent to your registered Gmail / Phone number.');
  };

  function updateAuthUI() {
    const displayNameEl = document.getElementById('userDisplayName');
    const avatarEl = document.getElementById('userAvatarIcon');
    const badgeEl = document.getElementById('userRoleBadge');
    const popoverName = document.getElementById('popoverUserName');
    const popoverMeta = document.getElementById('popoverUserMeta');
    const popoverAdminBtn = document.getElementById('popoverAdminBtn');
    const adminGatekeeper = document.getElementById('adminGatekeeperNotice');
    const adminWrap = document.getElementById('adminDashboardWrap');

    if (currentUser) {
      if (displayNameEl) displayNameEl.textContent = currentUser.name.split(' ')[0];
      if (avatarEl) avatarEl.textContent = currentUser.avatar || (currentUser.role === 'admin' ? '🛡️' : '👨‍🎓');
      if (badgeEl) {
        badgeEl.style.display = 'inline-block';
        badgeEl.textContent = currentUser.role === 'admin' ? 'Admin' : 'Student';
        badgeEl.className = `user-badge-role ${currentUser.role}`;
      }
      if (popoverName) popoverName.textContent = currentUser.name;
      if (popoverMeta) popoverMeta.textContent = `${currentUser.email} · ${currentUser.regNo || ''}`;
      if (popoverAdminBtn) popoverAdminBtn.style.display = currentUser.role === 'admin' ? 'flex' : 'none';

      // Update Student Dashboard Banner if present
      renderStudentDashboard();

      // Update Admin tab visibility based on role
      if (currentUser.role === 'admin') {
        if (adminGatekeeper) adminGatekeeper.style.display = 'none';
        if (adminWrap) adminWrap.style.display = 'block';
      } else {
        if (adminGatekeeper) adminGatekeeper.style.display = 'block';
        if (adminWrap) adminWrap.style.display = 'none';
      }
    } else {
      if (displayNameEl) displayNameEl.textContent = 'Sign In';
      if (avatarEl) avatarEl.textContent = '👤';
      if (badgeEl) badgeEl.style.display = 'none';
      if (adminGatekeeper) adminGatekeeper.style.display = 'block';
      if (adminWrap) adminWrap.style.display = 'none';
    }
  }

  // Close profile menu popover when clicking outside
  document.addEventListener('click', function (e) {
    if (!e.target.closest('#userProfileWidget')) {
      window.closeUserMenuPopover();
    }
  });

  // =========================================================================
  // AI CAMPUS RECOVERY CHATBOT ASSISTANT
  // =========================================================================
  window.toggleAiChat = function () {
    playChime('click');
    const win = document.getElementById('aiChatWindow');
    if (win) {
      win.classList.toggle('open');
      if (win.classList.contains('open')) {
        setTimeout(() => {
          const input = document.getElementById('aiChatInput');
          if (input && input.focus) input.focus();
        }, 150);
      }
    }
  };

  window.handleQuickChip = function (chipText) {
    const input = document.getElementById('aiChatInput');
    if (input) input.value = chipText;
    window.sendAiChatMessage();
  };

  window.sendAiChatMessage = function () {
    const input = document.getElementById('aiChatInput');
    if (!input) return;
    const text = input.value.trim();
    if (!text) return;

    input.value = '';
    appendChatMessage('user', escapeHtml(text));
    playChime('click');

    // Simulate AI thinking and reply
    setTimeout(() => {
      const reply = generateAiCampusResponse(text);
      appendChatMessage('bot', reply.html);
      playChime('karma');
    }, 450);
  };

  function appendChatMessage(sender, htmlContent) {
    const container = document.getElementById('aiChatMessages');
    if (!container) return;

    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-msg ${sender}`;
    msgDiv.innerHTML = `
      <div class="chat-bubble">${htmlContent}</div>
      <span class="chat-msg-time">${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
    `;

    container.appendChild(msgDiv);
    container.scrollTop = container.scrollHeight;
  }

  function generateAiCampusResponse(query) {
    const q = query.toLowerCase();

    // 1. ID Cards
    if (q.includes('id card') || q.includes('identity card') || q.includes('id')) {
      const foundCards = items.filter(it => it.category === 'id-card' && it.status !== 'returned');
      return {
        html: `
          🆔 <strong>Student ID Card Inquiries:</strong><br><br>
          Student ID cards found across LPU are routed immediately to the <strong>Block 34 CSE Helpdesk</strong> or <strong>Central Library Level 1 Desk</strong>.
          <br><br>
          ${foundCards.length > 0 ? `Currently, <strong>${foundCards.length} ID Card(s)</strong> are waiting in campus safe bins.` : 'No uncollected ID cards in this moment.'}
          <div class="chat-action-btn-row">
            <button class="btn-chat-action" onclick="window.setFilter('category','id-card'); window.switchTab('board'); window.toggleAiChat();">🔍 View ID Cards on Board</button>
            <button class="btn-chat-action" onclick="window.openLostModal(); window.toggleAiChat();">🔴 Report Lost ID</button>
          </div>
        `
      };
    }

    // 2. Calculator / Casio / Books
    if (q.includes('calculator') || q.includes('casio') || q.includes('book') || q.includes('classwiz')) {
      const matches = items.filter(it => it.category === 'books' || it.title.toLowerCase().includes('calculator'));
      return {
        html: `
          📚 <strong>Calculators & Academic Supplies:</strong><br><br>
          Scientific calculators (like the Casio fx-991CW) are frequently deposited by students near <strong>Block 34</strong>, <strong>Block 36 lecture rooms</strong>, or <strong>BH Hostels</strong>.
          <br><br>
          ${matches.length > 0 ? `We currently have <strong>${matches[0].title}</strong> recorded at <em>${matches[0].location}</em>!` : 'Search our real-time database.'}
          <div class="chat-action-btn-row">
            <button class="btn-chat-action" onclick="window.handleSearchInput('calculator'); window.switchTab('board'); window.toggleAiChat();">🔍 Search Calculators</button>
            <button class="btn-chat-action" onclick="window.openLostModal(); window.toggleAiChat();">🔴 File Missing Report</button>
          </div>
        `
      };
    }

    // 3. Laptop, Charger, Earbuds
    if (q.includes('laptop') || q.includes('charger') || q.includes('dell') || q.includes('earbuds') || q.includes('phone') || q.includes('mobile')) {
      return {
        html: `
          💻 <strong>Electronics & Accessories:</strong><br><br>
          High-value electronics are secured inside locked physical Safe Bins at official security desks. Claimants must answer the <strong>Anti-Fraud Security Challenge</strong> (e.g. wallpaper description, serial mark, or stickers) to receive their 4-digit Handover OTP gatepass.
          <div class="chat-action-btn-row">
            <button class="btn-chat-action" onclick="window.switchTab('board'); window.toggleAiChat();">📦 Browse Recovery Board</button>
            <button class="btn-chat-action" onclick="window.openLostModal(); window.toggleAiChat();">🔴 Report Lost Device</button>
          </div>
        `
      };
    }

    // 4. Campus Desks, Locations & Navigation
    if (q.includes('block') || q.includes('desk') || q.includes('helpdesk') || q.includes('security') || q.includes('library') || q.includes('location') || q.includes('map') || q.includes('unimall')) {
      return {
        html: `
          📍 <strong>24/7 Verified Campus Drop Stations:</strong><br><br>
          • <strong>Block 34 CSE Helpdesk:</strong> Ground floor entrance under Officer Subhash Kumar.<br>
          • <strong>Central Library Helpdesk:</strong> Dr. APJ Abdul Kalam Library Level 1 silent study desk.<br>
          • <strong>UniMall Central Helpdesk:</strong> Opposite food court entrance.<br>
          • <strong>Main Gate 1 Kiosk:</strong> GT Road entrance checkpoint.
          <div class="chat-action-btn-row">
            <button class="btn-chat-action" onclick="window.switchTab('map'); window.toggleAiChat();">🗺️ Open 600-Acre Map</button>
          </div>
        `
      };
    }

    // 5. Campus Karma & Rewards
    if (q.includes('karma') || q.includes('reward') || q.includes('points') || q.includes('nescafe')) {
      return {
        html: `
          🎁 <strong>Campus Karma Reward Program:</strong><br><br>
          Students who discover missing items and report them receive <strong>+50 Campus Karma Points</strong> credited to their student profile instantly upon submission.
          <br><br>
          Karma points can be redeemed at campus food partners including <strong>UniMall Nescafe</strong> and university tuck shops!
          <div class="chat-action-btn-row">
            <button class="btn-chat-action" onclick="window.openFoundModal(); window.toggleAiChat();">🟢 Report Found Item (+50 Karma)</button>
          </div>
        `
      };
    }

    // 6. INT335 Course & Design Thinking
    if (q.includes('int335') || q.includes('design thinking') || q.includes('checkpoint') || q.includes('marks') || q.includes('stage')) {
      return {
        html: `
          📘 <strong>INT335 Design Thinking Project Guide:</strong><br><br>
          This project implements <strong>Problem P04: Smart Lost & Found Recovery</strong> across 5 human-centred stages:
          <br>
          1️⃣ <strong>Empathize:</strong> 12 student & guard interviews at Block 34.<br>
          2️⃣ <strong>Define:</strong> Problem statement on lost belongings.<br>
          3️⃣ <strong>Ideate:</strong> Digital Safe Bins + OTP Gatepass.<br>
          4️⃣ <strong>Prototype:</strong> Full Leaflet map & match algorithms.<br>
          5️⃣ <strong>Test:</strong> Checkpoint 6 live campus testing.
          <div class="chat-action-btn-row">
            <button class="btn-chat-action" onclick="window.switchTab('case-study'); window.toggleAiChat();">📑 View Design Thinking Dossier</button>
          </div>
        `
      };
    }

    // 7. Dynamic Database Search Check
    const matchedItems = items.filter(it => 
      it.title.toLowerCase().includes(q) || 
      it.location.toLowerCase().includes(q) || 
      it.category.toLowerCase().includes(q)
    );

    if (matchedItems.length > 0) {
      const topMatch = matchedItems[0];
      return {
        html: `
          🔎 <strong>Match Found in Campus Database:</strong><br><br>
          Found item matching "<strong>${escapeHtml(query)}</strong>":<br>
          📦 <strong>${escapeHtml(topMatch.title)}</strong><br>
          📍 ${escapeHtml(topMatch.location)} (${escapeHtml(topMatch.status === 'lost' ? 'Reported Lost' : 'In Custody')})
          <div class="chat-action-btn-row">
            <button class="btn-chat-action" onclick="window.viewItemDetails('${topMatch.id}'); window.toggleAiChat();">🔍 View Dossier</button>
            <button class="btn-chat-action" onclick="window.handleSearchInput('${escapeHtml(query)}'); window.switchTab('board'); window.toggleAiChat();">Browse All Matches</button>
          </div>
        `
      };
    }

    // Default Fallback
    return {
      html: `
        🤖 I'm here to assist you with anything related to <strong>LPU Campus Connect</strong>!
        <br><br>
        You can ask me to search for lost items, find campus security desk locations, explain how to claim belongings with your 4-digit OTP, or view INT335 Design Thinking rubrics.
        <div class="chat-action-btn-row">
          <button class="btn-chat-action" onclick="window.openLostModal(); window.toggleAiChat();">🔴 Report Lost Item</button>
          <button class="btn-chat-action" onclick="window.openFoundModal(); window.toggleAiChat();">🟢 Report Found Item</button>
          <button class="btn-chat-action" onclick="window.switchTab('map'); window.toggleAiChat();">🗺️ Campus Map</button>
        </div>
      `
    };
  }

  // Print INT335 Project Academic Dossier
  window.printAcademicReport = function () {
    playChime('click');
    window.print();
  };

  // =========================================================================
  // INITIALIZATION ON DOM READY
  // =========================================================================
  document.addEventListener('DOMContentLoaded', function () {
    loadState();
    updateAuthUI();
    applyTheme();
    updateAudioButtonUI();
    updateStatisticsCounters();
    renderItems();
    renderNotifications();
    updateLiveTicker();

    // Setup periodic pulse on ticker
    setInterval(() => {
      const ticker = document.getElementById('liveTickerText');
      if (ticker && activityLog.length > 0) {
        const randomAct = activityLog[Math.floor(Math.random() * activityLog.length)];
        ticker.innerHTML = `<span>${escapeHtml(randomAct.text)}</span>`;
      }
    }, 8000);
  });

})();
