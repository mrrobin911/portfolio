// =========================================================================
// AbhayVerse — Portfolio Interactive Controller
// =========================================================================

document.addEventListener('DOMContentLoaded', () => {
  const data = window.PORTFOLIO_DATA || {};

  // =========================================================================
  // 1. DARK MODE (DEFAULT) / WHITE MODE TOGGLE
  // =========================================================================
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const themeToggleIcon = document.getElementById('theme-toggle-icon');
  const THEME_KEY = 'abhayverse_theme';

  function applyTheme(mode) {
    if (mode === 'light') {
      document.body.classList.add('light-mode');
      if (themeToggleIcon) themeToggleIcon.className = 'fa-solid fa-moon text-sm';
      if (themeToggleBtn) themeToggleBtn.title = 'Switch to Dark Mode';
    } else {
      document.body.classList.remove('light-mode');
      if (themeToggleIcon) themeToggleIcon.className = 'fa-solid fa-sun text-sm';
      if (themeToggleBtn) themeToggleBtn.title = 'Switch to White Mode';
    }
  }

  // Default is dark mode unless user explicitly saved 'light'
  const savedTheme = localStorage.getItem(THEME_KEY) || 'dark';
  applyTheme(savedTheme);

  // =========================================================================
  // 0. 1.5-SECOND PAGE LOADER
  // =========================================================================
  const pageLoader = document.getElementById('page-loader');
  const loaderBar = document.getElementById('loader-progress-bar');
  const loaderPercent = document.getElementById('loader-percent');

  if (pageLoader) {
    const LOADER_DURATION = 1500;
    const startTime = performance.now();
    document.body.style.overflow = 'hidden';

    function updateLoader(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / LOADER_DURATION, 1);
      const pct = Math.round(progress * 100);

      if (loaderBar) loaderBar.style.width = `${pct}%`;
      if (loaderPercent) loaderPercent.textContent = `${pct}%`;

      if (progress < 1) {
        requestAnimationFrame(updateLoader);
      } else {
        pageLoader.classList.add('loader-hidden');
        document.body.style.overflow = '';
        setTimeout(() => {
          pageLoader.style.display = 'none';
        }, 550);
      }
    }

    requestAnimationFrame(updateLoader);
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const isLight = document.body.classList.contains('light-mode');
      const nextTheme = isLight ? 'dark' : 'light';
      localStorage.setItem(THEME_KEY, nextTheme);
      applyTheme(nextTheme);
    });
  }

  // =========================================================================
  // 2. HEADER SCROLL EFFECT & ACTIVE PILL HIGHLIGHTING
  // =========================================================================
  const header = document.getElementById('main-header');
  const navLinks = document.querySelectorAll('.nav-pill-link');
  const sections = document.querySelectorAll('section[id]');
  const backToTopBtn = document.getElementById('back-to-top-btn');

  function handleScroll() {
    if (header) {
      if (window.scrollY > 20) {
        header.classList.remove('bg-transparent', 'pt-2');
        header.classList.add('header-scrolled', 'bg-[#050505]/85', 'backdrop-blur-lg', 'border-b', 'border-white/10');
      } else {
        header.classList.add('bg-transparent', 'pt-2');
        header.classList.remove('header-scrolled', 'bg-[#050505]/85', 'backdrop-blur-lg', 'border-b', 'border-white/10');
      }
    }

    if (backToTopBtn) {
      if (window.scrollY > 350) {
        backToTopBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
        backToTopBtn.classList.add('opacity-100', 'pointer-events-auto', 'translate-y-0');
      } else {
        backToTopBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
        backToTopBtn.classList.remove('opacity-100', 'pointer-events-auto', 'translate-y-0');
      }
    }

    let currentId = 'home';
    sections.forEach(sec => {
      const top = sec.offsetTop - 160;
      if (window.scrollY >= top) {
        currentId = sec.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === `#${currentId}`) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
    document.querySelectorAll('.mobile-link').forEach(link => {
      link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
    });
  }

  // =========================================================================
  // 3. HERO WATERMARK CYCLING ("ABHAY" <-> "SINGH")
  // =========================================================================
  const watermarkEl = document.getElementById('hero-watermark');
  if (watermarkEl) {
    const words = ['ABHAY', 'SINGH'];
    let idx = 0;
    setInterval(() => {
      watermarkEl.style.opacity = '0';
      watermarkEl.style.filter = 'blur(12px)';
      setTimeout(() => {
        idx = idx === 0 ? 1 : 0;
        watermarkEl.textContent = words[idx];
        watermarkEl.style.opacity = '0.07';
        watermarkEl.style.filter = 'blur(0px)';
      }, 450);
    }, 3200);
  }

  // =========================================================================
  // 4. SCROLL REVEAL OBSERVER
  // =========================================================================
  const revealEls = document.querySelectorAll('.reveal-on-scroll');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  // =========================================================================
  // 5. SELECTED PROJECTS RENDERING, FILTERING & OWNER MANAGER
  // =========================================================================
  const projectsGrid = document.getElementById('projects-grid');
  const filterBtns = document.querySelectorAll('.project-filter-btn');
  const filterAllBtn = document.getElementById('filter-all-btn');
  const CUSTOM_PROJECTS_KEY = 'abhayverse_custom_projects';
  const PROJECTS_SESSION_KEY = 'abhayverse_projects_auth';
  const CERTS_SESSION_KEY = 'abhayverse_certs_auth';
  const OWNER_HASH_KEY = 'abhayverse_owner_hash';
  // SHA-256 of default owner password
  const DEFAULT_OWNER_HASH = '11387b26db72562aa505982fd304ff3b59ef041258c83226535a5e09d67900d9';

  let currentFilter = 'All';
  let failedAttempts = 0;
  let lockoutUntil = 0;

  // Toast Notification
  const toastEl = document.getElementById('toast');
  const toastMsgEl = document.getElementById('toast-message');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl || !toastMsgEl) return;
    toastMsgEl.textContent = msg;
    toastEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3200);
  }

  function isProjectsLoggedIn() {
    return sessionStorage.getItem(PROJECTS_SESSION_KEY) === '1';
  }

  function isCertsLoggedIn() {
    return sessionStorage.getItem(CERTS_SESSION_KEY) === '1';
  }

  function isOwnerLoggedIn() {
    return isProjectsLoggedIn() || isCertsLoggedIn();
  }

  function getCustomProjects() {
    try {
      const raw = localStorage.getItem(CUSTOM_PROJECTS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCustomProjects(list) {
    localStorage.setItem(CUSTOM_PROJECTS_KEY, JSON.stringify(list));
  }

  const PROJECTS_STORE_KEY = 'abhayverse_projects_store';

  function getAllProjects() {
    try {
      const raw = localStorage.getItem(PROJECTS_STORE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore parse errors
    }
    const base = Array.isArray(data.projects) ? data.projects : [];
    const legacyCustom = getCustomProjects();
    return [...legacyCustom, ...base];
  }

  function saveAllProjects(list) {
    localStorage.setItem(PROJECTS_STORE_KEY, JSON.stringify(list));
  }

  function updateProjectCountLabel() {
    if (filterAllBtn) {
      filterAllBtn.textContent = `All (${getAllProjects().length})`;
    }
  }

  function renderProjects(filter = currentFilter) {
    if (!projectsGrid) return;
    currentFilter = filter;
    const allProjects = getAllProjects();
    updateProjectCountLabel();

    const filtered = filter === 'All'
      ? allProjects
      : allProjects.filter(p => p.category.toLowerCase().includes(filter.toLowerCase()));

    if (filtered.length === 0) {
      projectsGrid.innerHTML = `
        <div class="col-span-full p-12 text-center bg-[#0a0a0a] border border-white/10 rounded-[2.5rem]">
          <p class="text-sm text-gray-400 font-mono uppercase tracking-widest">No projects found in this category.</p>
        </div>
      `;
      return;
    }

    const ownerActive = isProjectsLoggedIn();

    projectsGrid.innerHTML = filtered.map(p => `
      <div class="group relative bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] overflow-hidden hover:border-[#24875b]/50 transition-all duration-500 shadow-2xl flex flex-col h-full">
        <div class="absolute -right-20 -top-20 w-64 h-64 bg-[#24875b]/5 blur-[100px] group-hover:bg-[#24875b]/15 transition-colors pointer-events-none"></div>

        <!-- Thumbnail -->
        <div class="relative aspect-video overflow-hidden bg-black border-b border-white/5">
          <img src="${p.image}" alt="${p.title}" loading="lazy"
               class="w-full h-full object-cover grayscale-[35%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
          <div class="project-card-fade absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-70"></div>
          <span class="absolute top-4 left-4 text-[9px] font-black text-[#24875b] bg-black/80 backdrop-blur-md border border-[#24875b]/30 px-3 py-1 rounded-full uppercase tracking-widest">
            ${p.badge || p.category}
          </span>
          ${ownerActive ? `
            <div class="absolute top-4 right-4 flex items-center gap-2 z-20">
              <button type="button" data-id="${p.id}" title="Edit Project"
                      class="edit-project-btn px-3 py-1 rounded-full bg-black/85 border border-white/20 text-white text-[9px] font-black uppercase tracking-widest hover:bg-[#24875b] hover:border-[#24875b] transition-all cursor-pointer shadow-lg">
                <i class="fa-solid fa-pen mr-1"></i> Edit
              </button>
              <button type="button" data-id="${p.id}" title="Delete Project"
                      class="delete-custom-project-btn px-3 py-1 rounded-full bg-red-600/90 text-white text-[9px] font-black uppercase tracking-widest hover:bg-red-600 transition-all cursor-pointer shadow-lg">
                <i class="fa-solid fa-trash mr-1"></i> Delete
              </button>
            </div>
          ` : ''}
        </div>

        <!-- Card Content -->
        <div class="p-8 sm:p-10 relative z-10 flex flex-col flex-grow">
          <div class="flex justify-between items-start gap-4 mb-4">
            <h3 class="text-white text-xl sm:text-2xl font-black uppercase group-hover:text-[#24875b] transition-colors leading-none tracking-tighter">
              ${p.title}
            </h3>
            <span class="text-[8px] font-black text-[#24875b] border border-[#24875b]/30 px-2.5 py-1 rounded-full uppercase shrink-0">
              ${p.category}
            </span>
          </div>

          <p class="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6 italic">
            ${p.description}
          </p>

          <!-- Key Features -->
          <div class="space-y-2 mb-8 flex-grow">
            ${(p.features || []).slice(0, 4).map(f => `
              <div class="flex items-start gap-2.5 text-xs text-gray-300">
                <span class="text-[#24875b] font-bold">▹</span>
                <span>${f}</span>
              </div>
            `).join('')}
          </div>

          <!-- Tech Tags & Actions -->
          <div class="pt-5 border-t border-white/5 space-y-5">
            <div class="flex flex-wrap gap-2">
              ${(p.technologies || []).map(t => `
                <span class="px-2.5 py-1 bg-white/5 border border-white/10 rounded text-[9px] text-gray-400 font-bold uppercase group-hover:text-[#24875b] transition-colors">
                  ${t}
                </span>
              `).join('')}
            </div>

            <div class="flex items-center justify-between gap-3">
              <button type="button" data-id="${p.id}"
                      class="view-project-btn px-4 py-2 rounded-full bg-[#24875b]/15 border border-[#24875b]/30 text-[#24875b] hover:bg-[#24875b] hover:text-white text-[10px] font-black uppercase tracking-widest transition-all cursor-pointer">
                View Details
              </button>
              <div class="flex items-center gap-2">
                <a href="${p.githubUrl}" target="_blank" rel="noopener"
                   class="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-[#24875b] hover:border-[#24875b] text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-1.5">
                  <i class="fa-brands fa-github"></i> Code
                </a>
                <a href="${p.liveUrl}" target="_blank" rel="noopener"
                   class="px-4 py-2 rounded-full bg-[#24875b] text-white hover:opacity-90 text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-1.5 shadow-lg">
                  Live <i class="fa-solid fa-arrow-up-right-from-square text-[9px]"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    `).join('');

    attachModalHandlers();
    attachEditProjectHandlers();
    attachDeleteHandlers();
  }

  function attachEditProjectHandlers() {
    document.querySelectorAll('.edit-project-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!isProjectsLoggedIn()) return;
        const proj = getAllProjects().find(x => String(x.id) === String(btn.dataset.id));
        if (!proj) return;
        const titleEl = document.getElementById('project-modal-title');
        if (titleEl) titleEl.textContent = 'Edit Project';
        document.getElementById('proj-edit-id').value = String(proj.id);
        document.getElementById('proj-title').value = proj.title || '';
        document.getElementById('proj-category').value = proj.category || 'PHP & Laravel';
        document.getElementById('proj-badge').value = proj.badge || '';
        document.getElementById('proj-subtitle').value = proj.subtitle || '';
        document.getElementById('proj-description').value = proj.description || '';
        document.getElementById('proj-features').value = Array.isArray(proj.features) ? proj.features.join(', ') : '';
        document.getElementById('proj-tech').value = Array.isArray(proj.technologies) ? proj.technologies.join(', ') : '';
        document.getElementById('proj-image').value = proj.image || '';
        document.getElementById('proj-github').value = proj.githubUrl || '';
        document.getElementById('proj-live').value = proj.liveUrl || '';
        openAddProjectModal();
      });
    });
  }

  function attachDeleteHandlers() {
    document.querySelectorAll('.delete-custom-project-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!isProjectsLoggedIn()) return;
        const id = btn.dataset.id;
        if (confirm('Delete this project from your portfolio?')) {
          const updated = getAllProjects().filter(x => String(x.id) !== String(id));
          saveAllProjects(updated);
          renderProjects(currentFilter);
          showToast('Project deleted.');
        }
      });
    });
  }

  // Filter Click Handlers
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('is-active', 'bg-[#24875b]', 'border-[#24875b]', 'text-white');
        b.classList.add('bg-white/5', 'border-white/10', 'text-gray-400');
      });
      btn.classList.add('is-active', 'bg-[#24875b]', 'border-[#24875b]', 'text-white');
      btn.classList.remove('bg-white/5', 'border-white/10', 'text-gray-400');
      renderProjects(btn.dataset.filter);
    });
  });

  // =========================================================================
  // 5B. OWNER AUTHENTICATION & ADD PROJECT MODAL
  // =========================================================================
  const ownerLoginOpenBtn = document.getElementById('owner-login-open-btn');
  const certOwnerLoginBtn = document.getElementById('cert-owner-login-btn');
  const addProjectOpenBtn = document.getElementById('add-project-open-btn');
  const addCertOpenBtn = document.getElementById('add-cert-open-btn');
  const visitorLogOpenBtn = document.getElementById('visitor-log-open-btn');
  const ownerLogoutBtn = document.getElementById('owner-logout-btn');
  const ownerModeBanner = document.getElementById('owner-mode-banner');
  const ownerCertsBanner = document.getElementById('owner-certs-banner');
  const bannerAddProjectBtn = document.getElementById('banner-add-project-btn');
  const bannerAddCertBtn = document.getElementById('banner-add-cert-btn');
  const certBannerAddBtn = document.getElementById('cert-banner-add-btn');
  const certBannerLogoutBtn = document.getElementById('cert-banner-logout-btn');
  let pendingOwnerAction = 'project';

  const ownerLoginModal = document.getElementById('owner-login-modal');
  const ownerLoginCard = document.getElementById('owner-login-card');
  const loginModalCloseBtn = document.getElementById('login-modal-close-btn');
  const ownerLoginForm = document.getElementById('owner-login-form');
  const ownerPassInput = document.getElementById('owner-password-input');
  const ownerLoginError = document.getElementById('owner-login-error');
  const togglePassVisBtn = document.getElementById('toggle-password-visibility');
  const passEyeIcon = document.getElementById('password-eye-icon');

  const addProjectModal = document.getElementById('add-project-modal');
  const addModalCloseBtn = document.getElementById('add-modal-close-btn');
  const addProjectForm = document.getElementById('add-project-form');
  const toggleChangePassBtn = document.getElementById('toggle-change-pass-btn');
  const changePasswordForm = document.getElementById('change-password-form');
  const newOwnerPassInput = document.getElementById('new-owner-password');

  async function sha256Hex(text) {
    if (window.crypto && window.crypto.subtle) {
      const buf = new TextEncoder().encode(text);
      const hash = await window.crypto.subtle.digest('SHA-256', buf);
      return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
    // Pure-JS SHA-256 fallback for file:// contexts
    const K = [
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
    ];
    const b = unescape(encodeURIComponent(text));
    const words = [];
    for (let i = 0; i < b.length; i++) words[i >> 2] |= b.charCodeAt(i) << (24 - (i % 4) * 8);
    words[b.length >> 2] |= 0x80 << (24 - (b.length % 4) * 8);
    words[((b.length + 8 >> 6) + 1) * 16 - 1] = b.length * 8;
    let H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    const r = (n, x) => (x >>> n) | (x << (32 - n));
    for (let i = 0; i < words.length; i += 16) {
      const W = words.slice(i, i + 16);
      for (let t = 16; t < 64; t++) {
        const s0 = r(7, W[t-15]) ^ r(18, W[t-15]) ^ (W[t-15] >>> 3);
        const s1 = r(17, W[t-2]) ^ r(19, W[t-2]) ^ (W[t-2] >>> 10);
        W[t] = (W[t-16] + s0 + W[t-7] + s1) | 0;
      }
      let [a,bb,c,d,e,f,g,h] = H;
      for (let t = 0; t < 64; t++) {
        const S1 = r(6,e)^r(11,e)^r(25,e), ch = (e&f)^((~e)&g), t1 = (h+S1+ch+K[t]+(W[t]|0))|0;
        const S0 = r(2,a)^r(13,a)^r(22,a), maj = (a&bb)^(a&c)^(bb&c), t2 = (S0+maj)|0;
        h=g; g=f; f=e; e=(d+t1)|0; d=c; c=bb; bb=a; a=(t1+t2)|0;
      }
      H = H.map((v, idx) => (v + [a,bb,c,d,e,f,g,h][idx]) | 0);
    }
    return H.map(v => (v >>> 0).toString(16).padStart(8, '0')).join('');
  }

  function syncOwnerUI() {
    const projLoggedIn = isProjectsLoggedIn();
    const certLoggedIn = isCertsLoggedIn();

    if (ownerLoginOpenBtn) ownerLoginOpenBtn.style.display = projLoggedIn ? 'none' : 'flex';
    if (addProjectOpenBtn) {
      addProjectOpenBtn.classList.toggle('hidden', !projLoggedIn);
      addProjectOpenBtn.style.display = projLoggedIn ? 'flex' : 'none';
    }
    if (visitorLogOpenBtn) {
      visitorLogOpenBtn.classList.toggle('hidden', !projLoggedIn);
      visitorLogOpenBtn.style.display = projLoggedIn ? 'flex' : 'none';
    }
    if (ownerLogoutBtn) {
      ownerLogoutBtn.classList.toggle('hidden', !projLoggedIn);
      ownerLogoutBtn.style.display = projLoggedIn ? 'flex' : 'none';
    }
    if (ownerModeBanner) {
      ownerModeBanner.style.display = projLoggedIn ? 'flex' : 'none';
    }

    if (certOwnerLoginBtn) certOwnerLoginBtn.style.display = certLoggedIn ? 'none' : 'flex';
    if (addCertOpenBtn) {
      addCertOpenBtn.classList.toggle('hidden', !certLoggedIn);
      addCertOpenBtn.style.display = certLoggedIn ? 'flex' : 'none';
    }
    if (ownerCertsBanner) {
      ownerCertsBanner.style.display = certLoggedIn ? 'flex' : 'none';
    }
  }

  function openOwnerLogin() {
    if (!ownerLoginModal) return;
    const subtitleEl = document.getElementById('owner-login-subtitle');
    if (subtitleEl) {
      subtitleEl.textContent = pendingOwnerAction === 'cert'
        ? 'Enter your password to manage Certificates'
        : 'Enter your password to manage Projects';
    }
    if (ownerLoginError) ownerLoginError.classList.add('hidden');
    if (ownerPassInput) ownerPassInput.value = '';
    ownerLoginModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    setTimeout(() => ownerPassInput && ownerPassInput.focus(), 100);
  }

  function closeOwnerLogin() {
    if (!ownerLoginModal) return;
    ownerLoginModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  function openAddProjectModal() {
    if (!isProjectsLoggedIn()) {
      pendingOwnerAction = 'project';
      openOwnerLogin();
      return;
    }
    if (!addProjectModal) return;
    addProjectModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeAddProjectModal() {
    if (!addProjectModal) return;
    addProjectModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (ownerLoginOpenBtn) {
    ownerLoginOpenBtn.addEventListener('click', () => {
      pendingOwnerAction = 'project';
      openOwnerLogin();
    });
  }
  if (certOwnerLoginBtn) {
    certOwnerLoginBtn.addEventListener('click', () => {
      pendingOwnerAction = 'cert';
      openOwnerLogin();
    });
  }
  if (loginModalCloseBtn) loginModalCloseBtn.addEventListener('click', closeOwnerLogin);
  if (ownerLoginModal) {
    ownerLoginModal.addEventListener('click', (e) => {
      if (e.target === ownerLoginModal) closeOwnerLogin();
    });
  }

  if (togglePassVisBtn && ownerPassInput && passEyeIcon) {
    togglePassVisBtn.addEventListener('click', () => {
      const isPass = ownerPassInput.type === 'password';
      ownerPassInput.type = isPass ? 'text' : 'password';
      passEyeIcon.className = isPass ? 'fa-regular fa-eye-slash text-sm' : 'fa-regular fa-eye text-sm';
    });
  }

  if (ownerLoginForm) {
    ownerLoginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const now = Date.now();
      if (now < lockoutUntil) {
        const secs = Math.ceil((lockoutUntil - now) / 1000);
        if (ownerLoginError) {
          ownerLoginError.textContent = `Too many wrong attempts. Try again in ${secs}s.`;
          ownerLoginError.classList.remove('hidden');
        }
        return;
      }

      const entered = ownerPassInput ? ownerPassInput.value : '';
      const enteredHash = await sha256Hex(entered);
      const expectedHash = localStorage.getItem(OWNER_HASH_KEY) || DEFAULT_OWNER_HASH;

      if (enteredHash === expectedHash) {
        failedAttempts = 0;
        if (pendingOwnerAction === 'cert') {
          sessionStorage.setItem(CERTS_SESSION_KEY, '1');
          closeOwnerLogin();
          syncOwnerUI();
          renderCertificates();
          showToast('Certificates Manager Unlocked!');
        } else {
          sessionStorage.setItem(PROJECTS_SESSION_KEY, '1');
          closeOwnerLogin();
          syncOwnerUI();
          renderProjects(currentFilter);
          showToast('Projects Manager Unlocked!');
        }
      } else {
        failedAttempts += 1;
        if (failedAttempts >= 5) {
          lockoutUntil = Date.now() + 30000;
          failedAttempts = 0;
        }
        if (ownerLoginError) {
          ownerLoginError.textContent = 'Incorrect password. Access denied.';
          ownerLoginError.classList.remove('hidden');
        }
        if (ownerLoginCard) {
          ownerLoginCard.classList.remove('pin-shake');
          void ownerLoginCard.offsetWidth;
          ownerLoginCard.classList.add('pin-shake');
        }
      }
    });
  }

  if (addProjectOpenBtn) {
    addProjectOpenBtn.addEventListener('click', () => {
      const titleEl = document.getElementById('project-modal-title');
      if (titleEl) titleEl.textContent = 'Add New Project';
      const editIdEl = document.getElementById('proj-edit-id');
      if (editIdEl) editIdEl.value = '';
      if (addProjectForm) addProjectForm.reset();
      openAddProjectModal();
    });
  }
  if (bannerAddProjectBtn) {
    bannerAddProjectBtn.addEventListener('click', () => {
      if (addProjectOpenBtn) addProjectOpenBtn.click();
    });
  }
  if (bannerAddCertBtn) {
    bannerAddCertBtn.addEventListener('click', () => {
      if (addCertOpenBtn) addCertOpenBtn.click();
    });
  }
  if (certBannerAddBtn) {
    certBannerAddBtn.addEventListener('click', () => {
      if (addCertOpenBtn) addCertOpenBtn.click();
    });
  }
  if (certBannerLogoutBtn) {
    certBannerLogoutBtn.addEventListener('click', () => {
      sessionStorage.removeItem(CERTS_SESSION_KEY);
      syncOwnerUI();
      renderCertificates();
      showToast('Logged out of Certificates Manager.');
    });
  }
  if (addModalCloseBtn) addModalCloseBtn.addEventListener('click', closeAddProjectModal);
  if (addProjectModal) {
    addProjectModal.addEventListener('click', (e) => {
      if (e.target === addProjectModal) closeAddProjectModal();
    });
  }

  if (ownerLogoutBtn) {
    ownerLogoutBtn.addEventListener('click', () => {
      sessionStorage.removeItem(PROJECTS_SESSION_KEY);
      syncOwnerUI();
      renderProjects(currentFilter);
      showToast('Logged out of Projects Manager.');
    });
  }

  if (addProjectForm) {
    addProjectForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!isProjectsLoggedIn()) return;

      const editId = document.getElementById('proj-edit-id').value.trim();
      const title = document.getElementById('proj-title').value.trim();
      const category = document.getElementById('proj-category').value;
      const badge = document.getElementById('proj-badge').value.trim() || 'Featured';
      const subtitle = document.getElementById('proj-subtitle').value.trim() || category;
      const description = document.getElementById('proj-description').value.trim();
      const featuresRaw = document.getElementById('proj-features').value.trim();
      const techRaw = document.getElementById('proj-tech').value.trim();
      const image = document.getElementById('proj-image').value.trim() ||
        'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=900&auto=format&fit=crop&q=80';
      const githubUrl = document.getElementById('proj-github').value.trim() || 'https://github.com/mrrobin911';
      const liveUrl = document.getElementById('proj-live').value.trim() || githubUrl;

      const projectObj = {
        id: editId || ('custom-' + Date.now()),
        isCustom: true,
        title,
        category,
        badge,
        subtitle,
        description,
        features: featuresRaw ? featuresRaw.split(',').map(s => s.trim()).filter(Boolean) : ['Clean responsive design', 'Fast performance'],
        technologies: techRaw ? techRaw.split(',').map(s => s.trim()).filter(Boolean) : ['Web'],
        image,
        githubUrl,
        liveUrl
      };

      const existing = getAllProjects();
      if (editId) {
        const idx = existing.findIndex(x => String(x.id) === String(editId));
        if (idx !== -1) existing[idx] = projectObj;
        else existing.unshift(projectObj);
      } else {
        existing.unshift(projectObj);
      }
      saveAllProjects(existing);

      addProjectForm.reset();
      document.getElementById('proj-edit-id').value = '';
      closeAddProjectModal();
      renderProjects('All');
      showToast(editId ? `"${title}" updated!` : `"${title}" added to your portfolio!`);
    });
  }

  if (toggleChangePassBtn && changePasswordForm) {
    toggleChangePassBtn.addEventListener('click', () => {
      changePasswordForm.classList.toggle('hidden');
    });
  }

  if (changePasswordForm) {
    changePasswordForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!isOwnerLoggedIn() || !newOwnerPassInput) return;
      const nextPass = newOwnerPassInput.value.trim();
      if (nextPass.length < 6) return;
      const nextHash = await sha256Hex(nextPass);
      localStorage.setItem(OWNER_HASH_KEY, nextHash);
      changePasswordForm.reset();
      changePasswordForm.classList.add('hidden');
      showToast('Owner password updated!');
    });
  }

  syncOwnerUI();

  // =========================================================================
  // 6. PROJECT DETAILS MODAL
  // =========================================================================
  const projectModal = document.getElementById('project-modal');
  const modalContent = document.getElementById('project-modal-content');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  function openProjectModal(p) {
    if (!projectModal || !modalContent) return;
    modalContent.innerHTML = `
      <div class="relative aspect-video rounded-2xl overflow-hidden mb-6 border border-white/10 bg-black">
        <img src="${p.image}" alt="${p.title}" class="w-full h-full object-cover" />
      </div>
      <span class="text-[#24875b] font-black text-[10px] uppercase tracking-[0.3em]">${p.category} • ${p.badge || 'Featured'}</span>
      <h2 class="text-2xl sm:text-4xl font-black text-white uppercase tracking-tighter mt-2">${p.title}</h2>
      <p class="text-xs sm:text-sm text-gray-400 italic mt-2 mb-6">${p.subtitle}</p>
      <p class="text-sm text-gray-300 leading-relaxed mb-6">${p.description}</p>

      <h4 class="text-[#24875b] font-mono text-[10px] font-black uppercase tracking-widest mb-3">Main Features</h4>
      <ul class="space-y-2 mb-8">
        ${(p.features || []).map(f => `
          <li class="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300">
            <span class="text-[#24875b] font-bold">▹</span>
            <span>${f}</span>
          </li>
        `).join('')}
      </ul>

      <div class="flex flex-wrap gap-2 mb-8">
        ${(p.technologies || []).map(t => `
          <span class="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] text-gray-300 font-bold uppercase">${t}</span>
        `).join('')}
      </div>

      <div class="flex flex-wrap gap-4 pt-6 border-t border-white/10">
        <a href="${p.githubUrl}" target="_blank" rel="noopener"
           class="flex-1 text-center py-3.5 px-6 rounded-full bg-white/5 border border-white/10 text-white text-xs font-black uppercase tracking-widest hover:border-[#24875b] transition-all">
          <i class="fa-brands fa-github mr-2"></i> View Code
        </a>
        <a href="${p.liveUrl}" target="_blank" rel="noopener"
           class="flex-1 text-center py-3.5 px-6 rounded-full bg-[#24875b] text-white text-xs font-black uppercase tracking-widest hover:opacity-90 transition-all shadow-lg">
          Open Live <i class="fa-solid fa-arrow-up-right-from-square ml-2"></i>
        </a>
      </div>
    `;
    projectModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  function attachModalHandlers() {
    document.querySelectorAll('.view-project-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const proj = getAllProjects().find(x => String(x.id) === String(btn.dataset.id));
        if (proj) openProjectModal(proj);
      });
    });
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeProjectModal();
    });
  }

  renderProjects();

  // =========================================================================
  // 7. FLOATING AI ASSISTANT WIDGET (A-ASSISTANT)
  // =========================================================================
  const toggleBtn = document.getElementById('assistant-toggle-btn');
  const toggleIcon = document.getElementById('assistant-toggle-icon');
  const panel = document.getElementById('assistant-panel');
  const closeBtn = document.getElementById('assistant-close-btn');
  const messagesBox = document.getElementById('assistant-messages');
  const inputEl = document.getElementById('assistant-input');
  const sendBtn = document.getElementById('assistant-send-btn');

  let initialized = false;

  function appendMessage(sender, text, includeWhatsApp = false) {
    if (!messagesBox) return;
    const wrapper = document.createElement('div');
    wrapper.className = `flex ${sender === 'user' ? 'justify-end' : 'justify-start'}`;
    const bubbleClass = sender === 'user'
      ? 'bg-[#24875b] text-white rounded-tr-none'
      : 'bg-white/5 text-gray-300 border border-white/10 rounded-tl-none';

    let html = `<p class="text-sm leading-relaxed">${text}</p>`;
    if (includeWhatsApp) {
      html += `
        <a href="https://wa.me/918423650158?text=Hi%20Abhay%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect." target="_blank" rel="noopener"
           class="inline-flex items-center gap-2 mt-3 bg-[#24875b]/20 text-[#24875b] font-bold py-2 px-4 rounded-xl border border-[#24875b]/30 hover:bg-[#24875b] hover:text-white transition-all w-full justify-center text-xs">
          <i class="fa-brands fa-whatsapp"></i> Chat on WhatsApp
        </a>
      `;
    }

    wrapper.innerHTML = `<div class="p-4 rounded-[1.5rem] max-w-[85%] ${bubbleClass}">${html}</div>`;
    messagesBox.appendChild(wrapper);
    messagesBox.scrollTop = messagesBox.scrollHeight;
  }

  function getAssistantReply(query) {
    const q = query.toLowerCase();
    if (['hi', 'hello', 'hey', 'namaste'].some(k => q.includes(k))) {
      return { text: "Hello! I am Abhay's helper. You can ask me about his Food Delivery & DesiKart projects, PHP/Laravel skills, or his work at DigiCoders.", wa: false };
    }
    if (q.includes('project') || q.includes('food') || q.includes('desikart') || q.includes('work')) {
      return { text: "Abhay built two main projects: a Food Delivery Web Application (PHP, MySQL, Admin Panel) and DesiKart (an online shopping website with a saved cart). Scroll to Selected Projects to see them!", wa: false };
    }
    if (q.includes('skill') || q.includes('php') || q.includes('laravel') || q.includes('tech')) {
      return { text: "Abhay works with PHP 8, Laravel 12, MySQL, JavaScript, React.js, Tailwind CSS, and Bootstrap 5.", wa: false };
    }
    if (q.includes('intern') || q.includes('digicoders') || q.includes('education') || q.includes('diploma')) {
      return { text: "Abhay completed his Diploma in Computer Science and works as a Full Stack Developer Intern at DigiCoders Technologies, Lucknow.", wa: false };
    }
    if (q.includes('hire') || q.includes('contact') || q.includes('email') || q.includes('whatsapp') || q.includes('job')) {
      return { text: "You can email Abhay at abhayyverse@gmail.com or message him directly on WhatsApp below:", wa: true };
    }
    return { text: "Thanks for asking! You can message Abhay directly on WhatsApp to talk more:", wa: true };
  }

  function toggleAssistant() {
    if (!panel || !toggleIcon) return;
    const isHidden = panel.classList.contains('hidden');
    if (isHidden) {
      panel.classList.remove('hidden');
      toggleIcon.className = 'fa-solid fa-xmark text-xl';
      if (!initialized) {
        initialized = true;
        appendMessage('ai', "Hello! Welcome to AbhayVerse. How can I help you learn about Abhay's projects or skills today?");
      }
    } else {
      panel.classList.add('hidden');
      toggleIcon.className = 'fa-regular fa-message text-xl';
    }
  }

  function handleSend() {
    if (!inputEl) return;
    const msg = inputEl.value.trim();
    if (!msg) return;
    appendMessage('user', msg);
    inputEl.value = '';
    setTimeout(() => {
      const reply = getAssistantReply(msg);
      appendMessage('ai', reply.text, reply.wa);
    }, 550);
  }

  if (toggleBtn) toggleBtn.addEventListener('click', toggleAssistant);
  if (closeBtn) closeBtn.addEventListener('click', toggleAssistant);
  if (sendBtn) sendBtn.addEventListener('click', handleSend);
  if (inputEl) {
    inputEl.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') handleSend();
    });
  }

  // =========================================================================
  // 8. WHATSAPP CONTACT FORM (SERVICE CHIPS + DIRECT CHATBOX REDIRECT)
  // =========================================================================
  const serviceChips = document.querySelectorAll('.service-chip');
  const cfServiceInput = document.getElementById('cf-service');
  const whatsappForm = document.getElementById('whatsapp-contact-form');

  serviceChips.forEach(chip => {
    chip.addEventListener('click', () => {
      serviceChips.forEach(c => {
        c.classList.remove('is-active', 'bg-[#24875b]', 'border-[#24875b]', 'text-white');
        c.classList.add('bg-white/5', 'border-white/10', 'text-gray-400');
      });
      chip.classList.add('is-active', 'bg-[#24875b]', 'border-[#24875b]', 'text-white');
      chip.classList.remove('bg-white/5', 'border-white/10', 'text-gray-400');
      if (cfServiceInput) {
        cfServiceInput.value = chip.dataset.service || chip.textContent.trim();
      }
    });
  });

  if (whatsappForm) {
    whatsappForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('cf-name')?.value || '').trim();
      const phone = (document.getElementById('cf-phone')?.value || '').trim();
      const email = (document.getElementById('cf-email')?.value || '').trim();
      const service = (cfServiceInput?.value || 'Website Development').trim();
      const budget = (document.getElementById('cf-budget')?.value || "Let's Discuss").trim();
      const message = (document.getElementById('cf-message')?.value || '').trim();

      if (!name || !phone || !message) {
        showToast('Please fill in your name, phone number, and details.');
        return;
      }

      const whatsappText = [
        '*New Project Inquiry — AbhayVerse*',
        '',
        `*Name:* ${name}`,
        `*Phone:* ${phone}`,
        email ? `*Email:* ${email}` : null,
        `*Service Needed:* ${service}`,
        `*Estimated Budget:* ${budget}`,
        `*Project Details:*`,
        message
      ].filter(Boolean).join('\n');

      const waNumber = (data.profile && data.profile.whatsapp) ? data.profile.whatsapp : '918423650158';
      const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(whatsappText)}`;

      showToast('Redirecting to WhatsApp with your details...');
      window.open(waUrl, '_blank', 'noopener');
    });
  }

  // =========================================================================
  // 9. CERTIFICATIONS (PUBLIC VIEW + OWNER ONLY ADD / DELETE)
  // =========================================================================
  const certificatesGrid = document.getElementById('certificates-grid');
  const CUSTOM_CERTS_KEY = 'abhayverse_custom_certificates';
  const certPreviewModal = document.getElementById('cert-preview-modal');
  const certPreviewContent = document.getElementById('cert-preview-content');
  const certPreviewCloseBtn = document.getElementById('cert-preview-close-btn');
  const addCertModal = document.getElementById('add-cert-modal');
  const addCertCloseBtn = document.getElementById('add-cert-close-btn');
  const addCertForm = document.getElementById('add-cert-form');

  function getCustomCertificates() {
    try {
      const raw = localStorage.getItem(CUSTOM_CERTS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCustomCertificates(list) {
    localStorage.setItem(CUSTOM_CERTS_KEY, JSON.stringify(list));
  }

  const CERTS_STORE_KEY = 'abhayverse_certs_store';

  function getAllCertificates() {
    try {
      const raw = localStorage.getItem(CERTS_STORE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore parse errors
    }
    const base = Array.isArray(data.certificates) ? data.certificates : [];
    return [...getCustomCertificates(), ...base];
  }

  function saveAllCertificates(list) {
    localStorage.setItem(CERTS_STORE_KEY, JSON.stringify(list));
  }

  function renderCertificates() {
    if (!certificatesGrid) return;
    const allCerts = getAllCertificates();
    const ownerActive = isCertsLoggedIn();

    certificatesGrid.innerHTML = allCerts.map(c => `
      <div class="group relative bg-[#0a0a0a] border border-white/10 rounded-[2rem] overflow-hidden hover:border-[#24875b]/50 transition-all duration-500 shadow-2xl flex flex-col h-full">
        <div class="relative aspect-video overflow-hidden bg-black border-b border-white/5">
          <img src="${c.image}" alt="${c.title}" loading="lazy"
               class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          <div class="project-card-fade absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-70"></div>
          <span class="absolute top-3 left-3 text-[9px] font-black text-[#24875b] bg-black/85 backdrop-blur-md border border-[#24875b]/30 px-3 py-1 rounded-full uppercase tracking-widest">
            <i class="fa-solid fa-certificate mr-1"></i> Verified
          </span>
          ${ownerActive ? `
            <div class="absolute top-3 right-3 flex items-center gap-2 z-20">
              <button type="button" data-id="${c.id}" title="Edit Certificate"
                      class="edit-cert-btn px-3 py-1 rounded-full bg-black/85 border border-white/20 text-white text-[9px] font-black uppercase tracking-widest hover:bg-[#24875b] hover:border-[#24875b] transition-all cursor-pointer shadow-lg">
                <i class="fa-solid fa-pen mr-1"></i> Edit
              </button>
              <button type="button" data-id="${c.id}" title="Delete Certificate"
                      class="delete-custom-cert-btn px-3 py-1 rounded-full bg-red-600/90 text-white text-[9px] font-black uppercase tracking-widest hover:bg-red-600 transition-all cursor-pointer shadow-lg">
                <i class="fa-solid fa-trash mr-1"></i> Delete
              </button>
            </div>
          ` : ''}
        </div>

        <div class="p-6 sm:p-7 flex flex-col flex-grow justify-between">
          <div>
            <p class="text-[10px] font-mono text-[#24875b] font-bold uppercase tracking-wider mb-1.5">${c.issuer}</p>
            <h3 class="text-white text-lg font-extrabold leading-snug group-hover:text-[#24875b] transition-colors">
              ${c.title}
            </h3>
            ${c.credentialId ? `<p class="text-[11px] font-mono text-gray-500 mt-1.5">ID: ${c.credentialId}</p>` : ''}
          </div>

          <div class="mt-5 pt-4 border-t border-white/5 space-y-4">
            <div class="flex flex-wrap gap-1.5">
              ${(c.skills || []).slice(0, 4).map(s => `
                <span class="px-2.5 py-0.5 bg-white/5 border border-white/10 rounded text-[10px] text-gray-400 font-semibold">
                  ${s}
                </span>
              `).join('')}
            </div>

            <div class="flex items-center justify-between gap-2">
              <button type="button" data-id="${c.id}"
                      class="view-cert-btn px-4 py-2 rounded-full bg-[#24875b]/15 border border-[#24875b]/30 text-[#24875b] hover:bg-[#24875b] hover:text-white text-[10px] font-black uppercase tracking-widest transition-all cursor-pointer">
                View Certificate
              </button>
              ${c.credentialUrl ? `
                <a href="${c.credentialUrl}" target="_blank" rel="noopener"
                   class="text-xs font-bold text-gray-400 hover:text-[#24875b] transition-colors flex items-center gap-1">
                  Verify <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                </a>
              ` : ''}
            </div>
          </div>
        </div>
      </div>
    `).join('');

    document.querySelectorAll('.view-cert-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const cert = getAllCertificates().find(x => String(x.id) === String(btn.dataset.id));
        if (!cert || !certPreviewModal || !certPreviewContent) return;
        certPreviewContent.innerHTML = `
          <div class="rounded-2xl overflow-hidden border border-white/10 mb-5 bg-black">
            <img src="${cert.image}" alt="${cert.title}" class="w-full max-h-[60vh] object-contain mx-auto" />
          </div>
          <span class="text-[#24875b] font-mono text-[10px] font-black uppercase tracking-widest">${cert.issuer}</span>
          <h3 class="text-2xl font-black text-white mt-1">${cert.title}</h3>
          ${cert.credentialId ? `<p class="text-xs font-mono text-gray-400 mt-1">Credential ID: ${cert.credentialId}</p>` : ''}
          <div class="flex flex-wrap gap-2 mt-4">
            ${(cert.skills || []).map(s => `<span class="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300 font-semibold">${s}</span>`).join('')}
          </div>
          ${cert.credentialUrl ? `
            <div class="mt-6 pt-4 border-t border-white/10">
              <a href="${cert.credentialUrl}" target="_blank" rel="noopener"
                 class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#24875b] text-white text-xs font-black uppercase tracking-widest hover:opacity-90">
                Verify Credential <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
              </a>
            </div>
          ` : ''}
        `;
        certPreviewModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    document.querySelectorAll('.edit-cert-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!isCertsLoggedIn()) return;
        const cert = getAllCertificates().find(x => String(x.id) === String(btn.dataset.id));
        if (!cert) return;
        const titleEl = document.getElementById('cert-modal-title');
        if (titleEl) titleEl.textContent = 'Edit Certificate';
        document.getElementById('cert-edit-id').value = String(cert.id);
        document.getElementById('cert-title').value = cert.title || '';
        document.getElementById('cert-issuer').value = cert.issuer || '';
        document.getElementById('cert-id').value = cert.credentialId || '';
        document.getElementById('cert-skills').value = Array.isArray(cert.skills) ? cert.skills.join(', ') : '';
        document.getElementById('cert-image-url').value = (cert.image && !cert.image.startsWith('data:')) ? cert.image : '';
        document.getElementById('cert-url').value = cert.credentialUrl || '';
        if (addCertModal) {
          addCertModal.dataset.existingImage = cert.image || '';
          addCertModal.classList.add('active');
          document.body.style.overflow = 'hidden';
        }
      });
    });

    document.querySelectorAll('.delete-custom-cert-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!isCertsLoggedIn()) return;
        if (confirm('Delete this certificate?')) {
          const updated = getAllCertificates().filter(x => String(x.id) !== String(btn.dataset.id));
          saveAllCertificates(updated);
          renderCertificates();
          showToast('Certificate deleted.');
        }
      });
    });
  }

  function closeCertPreview() {
    if (!certPreviewModal) return;
    certPreviewModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (certPreviewCloseBtn) certPreviewCloseBtn.addEventListener('click', closeCertPreview);
  if (certPreviewModal) {
    certPreviewModal.addEventListener('click', (e) => {
      if (e.target === certPreviewModal) closeCertPreview();
    });
  }

  if (addCertOpenBtn && addCertModal) {
    addCertOpenBtn.addEventListener('click', () => {
      if (!isCertsLoggedIn()) {
        pendingOwnerAction = 'cert';
        openOwnerLogin();
        return;
      }
      const titleEl = document.getElementById('cert-modal-title');
      if (titleEl) titleEl.textContent = 'Add Certificate';
      const editIdEl = document.getElementById('cert-edit-id');
      if (editIdEl) editIdEl.value = '';
      addCertModal.dataset.existingImage = '';
      if (addCertForm) addCertForm.reset();
      addCertModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  }

  function closeAddCertModal() {
    if (!addCertModal) return;
    addCertModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (addCertCloseBtn) addCertCloseBtn.addEventListener('click', closeAddCertModal);
  if (addCertModal) {
    addCertModal.addEventListener('click', (e) => {
      if (e.target === addCertModal) closeAddCertModal();
    });
  }

  function compressImageFile(file) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const maxW = 900;
          const scale = Math.min(1, maxW / img.width);
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  if (addCertForm) {
    addCertForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!isCertsLoggedIn()) return;

      const editId = document.getElementById('cert-edit-id').value.trim();
      const title = document.getElementById('cert-title').value.trim();
      const issuer = document.getElementById('cert-issuer').value.trim();
      const credentialId = document.getElementById('cert-id').value.trim();
      const skillsRaw = document.getElementById('cert-skills').value.trim();
      const fileInput = document.getElementById('cert-file');
      const urlInput = document.getElementById('cert-image-url').value.trim();
      const credentialUrl = document.getElementById('cert-url').value.trim();

      const fallbackImg = 'https://images.unsplash.com/photo-1589330694653-ded6df03f754?w=800&auto=format&fit=crop&q=80';
      let image = urlInput || (addCertModal && addCertModal.dataset.existingImage) || fallbackImg;
      if (fileInput && fileInput.files && fileInput.files[0]) {
        image = await compressImageFile(fileInput.files[0]);
      }

      const certObj = {
        id: editId || ('cert-' + Date.now()),
        isCustom: true,
        title,
        issuer,
        credentialId,
        credentialUrl,
        image,
        skills: skillsRaw ? skillsRaw.split(',').map(s => s.trim()).filter(Boolean) : ['Verified']
      };

      const existing = getAllCertificates();
      if (editId) {
        const idx = existing.findIndex(x => String(x.id) === String(editId));
        if (idx !== -1) existing[idx] = certObj;
        else existing.unshift(certObj);
      } else {
        existing.unshift(certObj);
      }
      saveAllCertificates(existing);

      addCertForm.reset();
      document.getElementById('cert-edit-id').value = '';
      if (addCertModal) addCertModal.dataset.existingImage = '';
      closeAddCertModal();
      renderCertificates();
      showToast(editId ? `Certificate "${title}" updated!` : `Certificate "${title}" added!`);
    });
  }

  renderCertificates();

  // =========================================================================
  // 11. VISITOR ACTIVITY LOG & EMAIL ALERT SYSTEM
  // =========================================================================
  const VISITOR_LOGS_KEY = 'abhayverse_visitor_logs';
  const VISITOR_SESSION_KEY = 'abhayverse_visit_logged';
  const EMAIL_ALERT_KEY = 'abhayverse_email_alerts';

  const visitorLogModal = document.getElementById('visitor-log-modal');
  const visitorLogCloseBtn = document.getElementById('visitor-log-close-btn');
  const visitorLogList = document.getElementById('visitor-log-list');
  const visitorCountBadge = document.getElementById('visitor-count-badge');
  const toggleEmailAlertsBtn = document.getElementById('toggle-email-alerts-btn');
  const clearVisitorLogsBtn = document.getElementById('clear-visitor-logs-btn');

  function getVisitorLogs() {
    try {
      const raw = localStorage.getItem(VISITOR_LOGS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function isEmailAlertEnabled() {
    return localStorage.getItem(EMAIL_ALERT_KEY) !== 'off';
  }

  function detectVisitorInfo() {
    const ua = navigator.userAgent || '';
    const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(ua);
    let os = 'Desktop';
    if (/Android/i.test(ua)) os = 'Android';
    else if (/iPhone|iPad|iPod/i.test(ua)) os = 'iOS';
    else if (/Windows/i.test(ua)) os = 'Windows';
    else if (/Mac/i.test(ua)) os = 'Mac';
    else if (/Linux/i.test(ua)) os = 'Linux';

    let browser = 'Browser';
    if (/Edg\//i.test(ua)) browser = 'Edge';
    else if (/Chrome\//i.test(ua)) browser = 'Chrome';
    else if (/Firefox\//i.test(ua)) browser = 'Firefox';
    else if (/Safari\//i.test(ua)) browser = 'Safari';

    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Unknown';
    const ref = document.referrer ? document.referrer : 'Direct Visit';
    const now = new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });

    return {
      time: now,
      device: `${isMobile ? 'Mobile' : 'Desktop'} • ${os}`,
      browser,
      screen: `${window.screen.width}×${window.screen.height}`,
      timezone: tz,
      language: navigator.language || 'en',
      referrer: ref
    };
  }

  function updateVisitorBadge() {
    if (visitorCountBadge) {
      visitorCountBadge.textContent = String(getVisitorLogs().length);
    }
  }

  function renderVisitorLogs() {
    if (!visitorLogList) return;
    const logs = getVisitorLogs();
    if (toggleEmailAlertsBtn) {
      toggleEmailAlertsBtn.textContent = `Email Alerts: ${isEmailAlertEnabled() ? 'ON' : 'OFF'}`;
    }
    if (logs.length === 0) {
      visitorLogList.innerHTML = `<p class="text-xs text-gray-400 text-center py-8">No visits recorded yet.</p>`;
      return;
    }

    visitorLogList.innerHTML = logs.map((v, idx) => `
      <div class="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <div>
          <p class="font-bold text-white flex items-center gap-2">
            <span class="text-[#24875b] font-mono">#${logs.length - idx}</span>
            <span>${v.device} • ${v.browser}</span>
          </p>
          <p class="text-gray-400 text-[11px] mt-0.5">
            Screen: ${v.screen} • Timezone: ${v.timezone} • Source: ${v.referrer}
          </p>
        </div>
        <span class="text-[11px] font-mono text-[#24875b] font-bold shrink-0">${v.time}</span>
      </div>
    `).join('');
  }

  function trackCurrentVisit() {
    if (!sessionStorage.getItem(VISITOR_SESSION_KEY)) {
      sessionStorage.setItem(VISITOR_SESSION_KEY, '1');
      const info = detectVisitorInfo();
      const logs = getVisitorLogs();
      logs.unshift(info);
      localStorage.setItem(VISITOR_LOGS_KEY, JSON.stringify(logs.slice(0, 50)));

      // Send silent email notification once per session if enabled & hosted over http/https
      if (isEmailAlertEnabled() && window.location.protocol.startsWith('http')) {
        const targetEmail = (data.profile && data.profile.email) ? data.profile.email : 'abhayyverse@gmail.com';
        fetch(`https://formsubmit.co/ajax/${targetEmail}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            _subject: `New Portfolio Visitor — ${info.device}`,
            Time: info.time,
            Device: info.device,
            Browser: info.browser,
            Screen: info.screen,
            Timezone: info.timezone,
            Source: info.referrer
          })
        }).catch(() => {});
      }
    }
    updateVisitorBadge();
  }

  if (visitorLogOpenBtn && visitorLogModal) {
    visitorLogOpenBtn.addEventListener('click', () => {
      if (!isOwnerLoggedIn()) return;
      renderVisitorLogs();
      visitorLogModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  }

  function closeVisitorLogModal() {
    if (!visitorLogModal) return;
    visitorLogModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (visitorLogCloseBtn) visitorLogCloseBtn.addEventListener('click', closeVisitorLogModal);
  if (visitorLogModal) {
    visitorLogModal.addEventListener('click', (e) => {
      if (e.target === visitorLogModal) closeVisitorLogModal();
    });
  }

  if (toggleEmailAlertsBtn) {
    toggleEmailAlertsBtn.addEventListener('click', () => {
      const next = isEmailAlertEnabled() ? 'off' : 'on';
      localStorage.setItem(EMAIL_ALERT_KEY, next);
      renderVisitorLogs();
      showToast(`Visitor Email Alerts turned ${next.toUpperCase()}.`);
    });
  }

  if (clearVisitorLogsBtn) {
    clearVisitorLogsBtn.addEventListener('click', () => {
      localStorage.removeItem(VISITOR_LOGS_KEY);
      updateVisitorBadge();
      renderVisitorLogs();
      showToast('Visitor logs cleared.');
    });
  }

  trackCurrentVisit();
});
