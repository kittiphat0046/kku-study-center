if (localStorage.getItem('kku_theme') === 'dark') {
  document.documentElement.classList.add('dark');
}

// ชุด SVG Icons แบบเส้นมินิมอลสีเดียว (Monochrome)
const ICONS = {
  dashboard: `<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>`,
  calendar: `<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
  tasks: `<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
  exams: `<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  terminal: `<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/></svg>`,
  profile: `<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><rect width="18" height="14" x="3" y="5" rx="2"/><circle cx="9" cy="12" r="2"/><path d="M15 10h2"/><path d="M15 14h2"/></svg>`,
  sun: `<svg class="w-3.5 h-3.5 inline-block mr-1.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
  moon: `<svg class="w-3.5 h-3.5 inline-block mr-1.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  clock: `<svg class="w-3.5 h-3.5 inline-block mr-1 opacity-75" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  pin: `<svg class="w-3.5 h-3.5 inline-block mr-1 opacity-75" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`
};

function toggleDarkMode() {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('kku_theme', isDark ? 'dark' : 'light');
  const btn = document.getElementById('theme-toggle-btn');
  if (btn) btn.innerHTML = isDark ? `${ICONS.sun} โหมดสว่าง (Light)` : `${ICONS.moon} โหมดมืด (Dark)`;
}

function loadStore(key, fallback) {
  const raw = localStorage.getItem(key);
  return raw ? JSON.parse(raw) : fallback;
}

function saveStore(key, val) {
  localStorage.setItem(key, JSON.stringify(val));
}

function changeAbsent(code, delta) {
  const courses = loadStore('kku_courses_v2', DEFAULT_COURSES);
  const target = courses.find(c => c.code === code);
  if (target) {
    target.absent = Math.max(0, Math.min(target.maxAbsent, target.absent + delta));
    saveStore('kku_courses_v2', courses);
    location.reload();
  }
}

function renderLayout(activeFile) {
  const isDark = document.documentElement.classList.contains('dark');
  const navItems = [
    { file: 'index.html', icon: ICONS.dashboard, label: 'ภาพรวมวันนี้' },
    { file: 'timetable.html', icon: ICONS.calendar, label: 'ตารางเรียน & โควตา' },
    { file: 'tasks.html', icon: ICONS.tasks, label: 'งาน & เชื่อม Classroom' },
    { file: 'exams.html', icon: ICONS.exams, label: 'เรดาร์ตารางสอบ' },
    { file: 'notes.html', icon: ICONS.terminal, label: 'คลังโน้ต & คำสั่ง' },
    { file: 'profile.html', icon: ICONS.profile, label: 'บัตรเสมือน & ข้อมูล' }
  ];

  const desktopLinks = navItems.map(item => `
    <a href="${item.file}" class="flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition ${activeFile === item.file ? 'nav-item-active shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
      ${item.icon}
      <span>${item.label}</span>
    </a>
  `).join('');

  const mobileLinks = navItems.map(item => `
    <a href="${item.file}" class="flex flex-col items-center justify-center py-2 text-[10px] gap-1 ${activeFile === item.file ? 'text-[#A73B24] font-bold' : 'text-slate-500'}">
      ${item.icon}
      <span>${item.label.split(' ')[0]}</span>
    </a>
  `).join('');

  const sidebarEl = document.getElementById('app-sidebar');
  if (sidebarEl) {
    sidebarEl.innerHTML = `
      <aside class="hidden md:flex w-64 bg-white border-r border-slate-200 flex-col justify-between p-5 min-h-screen sticky top-0">
        <div>
          <div class="flex items-center gap-3 pb-6 mb-6 border-b border-slate-100">
            <div class="w-10 h-10 rounded-xl bg-[#A73B24] text-white flex items-center justify-center font-bold text-sm tracking-wider">KKU</div>
            <div>
              <div class="text-[11px] font-bold text-[#A73B24] tracking-wider">CYBERSECURITY</div>
              <div class="text-sm font-bold text-slate-900">${STUDENT.id}</div>
            </div>
          </div>
          <nav class="space-y-1.5">${desktopLinks}</nav>
        </div>
        <div class="space-y-3">
          <button id="theme-toggle-btn" onclick="toggleDarkMode()" class="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs font-semibold hover:bg-slate-50 transition flex items-center justify-center">
            ${isDark ? `${ICONS.sun} โหมดสว่าง (Light)` : `${ICONS.moon} โหมดมืด (Dark)`}
          </button>
          <div class="bg-slate-50 p-3.5 rounded-xl border border-slate-200/70 text-xs">
            <div class="font-semibold text-slate-800">${STUDENT.name}</div>
            <div class="text-slate-500 mt-0.5">ปีการศึกษา ${STUDENT.year} ภาคที่ ${STUDENT.semester}</div>
          </div>
        </div>
      </aside>
      <nav class="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 grid grid-cols-6 z-50 shadow-lg">
        ${mobileLinks}
      </nav>
    `;
  }
}

// ตัวจับเวลาอ่านหนังสือ Pomodoro + เสียงฝนตกจำลอง
let timerSec = 25 * 60;
let timerInterval = null;
let audioCtx = null;
let rainNode = null;

function togglePomodoro(btn) {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    btn.textContent = "เริ่มจับเวลา";
  } else {
    btn.textContent = "พักชั่วคราว";
    timerInterval = setInterval(() => {
      if (timerSec > 0) {
        timerSec--;
        const m = String(Math.floor(timerSec / 60)).padStart(2, '0');
        const s = String(timerSec % 60).padStart(2, '0');
        document.getElementById('pomo-display').textContent = `${m}:${s}`;
      }
    }, 1000);
  }
}

function toggleRainSound(btn) {
  if (rainNode) {
    rainNode.disconnect();
    rainNode = null;
    btn.classList.remove('bg-[#0F766E]', 'text-white');
    btn.textContent = "เปิดเสียงฝนตก";
    return;
  }
  audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
  const bufferSize = 2 * audioCtx.sampleRate;
  const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const output = noiseBuffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) output[i] = Math.random() * 2 - 1;
  const whiteNoise = audioCtx.createBufferSource();
  whiteNoise.buffer = noiseBuffer;
  whiteNoise.loop = true;
  const filter = audioCtx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 450;
  const gain = audioCtx.createGain();
  gain.gain.value = 0.08;
  whiteNoise.connect(filter);
  filter.connect(gain);
  gain.connect(audioCtx.destination);
  whiteNoise.start(0);
  rainNode = gain;
  btn.classList.add('bg-[#0F766E]', 'text-white');
  btn.textContent = "กำลังเล่นเสียงฝน";
}

// ซิงค์ข้อมูลจาก Classroom อัตโนมัติเมื่อเปิดหน้าเว็บ และทุกๆ 5 นาที
async function autoSyncClassroom() {
  const savedUrl = localStorage.getItem('kku_gas_url') || "https://script.google.com/macros/s/AKfycby4XZebcDStgENrl9YaraReGlUqgLXIAzpP7O0uDjsjPbOnWUMlX2b4u2yVNtgSPY7a/exec";
  if (!savedUrl) return;

  try {
    const res = await fetch(savedUrl, { redirect: 'follow' });
    const data = await res.json();
    if (Array.isArray(data)) {
      const currentTasks = JSON.parse(localStorage.getItem('kku_tasks_v2') || '[]');
      const manualTasks = currentTasks.filter(t => t.source !== 'Google Classroom');
      const merged = [...data, ...manualTasks];
      localStorage.setItem('kku_tasks_v2', JSON.stringify(merged));
      
      // รีเฟรชการแสดงผลถ้าอยู่ในหน้าหลักหรือหน้างาน
      if (typeof renderOverview === 'function') renderOverview();
      if (typeof renderTasks === 'function') renderTasks();
    }
  } catch (e) {
    console.log("Auto-sync skipped:", e);
  }
}

// สั่งทำงานทันทีที่โหลดหน้าเว็บเสร็จ และตั้งเวลาซิงค์ซ้ำทุก 5 นาที (300,000 ms)
window.addEventListener('DOMContentLoaded', () => {
  autoSyncClassroom();
  setInterval(autoSyncClassroom, 300000);
});
