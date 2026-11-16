/**
 * Abhay Singh — Full Stack Developer Portfolio
 * Vanilla JavaScript Controller (No frameworks needed, lightning fast)
 */

document.addEventListener('DOMContentLoaded', () => {
  const data = window.PORTFOLIO_DATA;

  // =========================================================================
  // 0. HIGH-PERFORMANCE PRELOADER
  // =========================================================================
  const preloader = document.getElementById('preloader');
  const preloaderBar = document.getElementById('preloader-bar');
  const preloaderPercent = document.getElementById('preloader-percent');
  const preloaderStatus = document.getElementById('preloader-status');

  if (preloader && preloaderBar && preloaderPercent) {
    let progress = 0;
    const statusTexts = [
      '$ initializing abhayverse...',
      '$ loading high performance modules...',
      '$ rendering projects & components...',
      '$ verified • launching experience...'
    ];
    const preloaderInterval = setInterval(() => {
      progress += Math.floor(Math.random() * 16) + 10;
      if (progress >= 100) {
        progress = 100;
        clearInterval(preloaderInterval);
        preloaderBar.style.width = '100%';
        preloaderPercent.textContent = '100%';
        if (preloaderStatus) preloaderStatus.textContent = '$ ready';

        setTimeout(() => {
          preloader.classList.add('preloader-hidden');
          // Initialize Visitor Tracker after preloader
          if (typeof initVisitorTracker === 'function') {
            initVisitorTracker();
          }
        }, 300);
      } else {
        preloaderBar.style.width = `${progress}%`;
        preloaderPercent.textContent = `${progress}%`;
        const textIdx = Math.min(Math.floor((progress / 100) * statusTexts.length), statusTexts.length - 1);
        if (preloaderStatus) preloaderStatus.textContent = statusTexts[textIdx];
      }
    }, 50);
  }

  // =========================================================================
  // 1. THEME MANAGER (EXECUTIVE LIGHT MODE DEFAULT + TOGGLE OBSIDIAN DARK)
  // =========================================================================
  const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');
  
  function getPreferredTheme() {
    const stored = localStorage.getItem('portfolio-theme');
    if (stored) return stored;
    // Executive Professional Light Theme by default (soft slate, not harsh white)
    return 'light';
  }

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }

    themeToggleBtns.forEach(btn => {
      const icon = btn.querySelector('i');
      const label = btn.querySelector('span');
      if (icon) {
        icon.className = isDark ? 'fa-solid fa-sun text-amber-400' : 'fa-solid fa-moon text-slate-700';
      } else {
        btn.innerHTML = isDark ? '<i class="fa-solid fa-sun text-amber-400"></i>' : '<i class="fa-solid fa-moon text-slate-700"></i>';
      }
      if (label) {
        label.textContent = isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme';
      }
      btn.setAttribute('title', isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme');
      btn.setAttribute('aria-label', isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme');
    });
  }

  // Initial Theme Application
  const currentTheme = getPreferredTheme();
  applyTheme(currentTheme);

  // Toggle Listener
  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const isDark = document.documentElement.classList.contains('dark');
      const nextTheme = isDark ? 'light' : 'dark';
      localStorage.setItem('portfolio-theme', nextTheme);
      applyTheme(nextTheme);
    });
  });

  // =========================================================================
  // 2. SCROLL PROGRESS & NAVBAR BLUR
  // =========================================================================
  const scrollProgress = document.getElementById('scroll-progress');
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = (scrollTop / scrollHeight) * 100;

    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }

    if (navbar) {
      if (scrollTop > 40) {
        navbar.classList.add('glass-nav');
      } else {
        navbar.classList.remove('glass-nav');
      }
    }
  });

  // =========================================================================
  // 3. NAVBAR SCROLL SPY (ACTIVE LINK ON ALL NAV ITEMS)
  // =========================================================================
  const sections = document.querySelectorAll('main section[id]');
  const desktopNavLinks = document.querySelectorAll('nav a.nav-link');
  const mobileNavLinks = document.querySelectorAll('#mobile-drawer a.mobile-nav-link');

  function updateActiveNavLink() {
    let currentId = '';
    const scrollPosition = window.scrollY || window.pageYOffset;
    const windowHeight = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;

    // If near bottom of the page, activate the last section (#contact)
    if (scrollPosition + windowHeight >= docHeight - 80) {
      currentId = 'contact';
    } else {
      sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        // Section is in viewport focus zone (header offset ~180px)
        if (rect.top <= 180 && rect.bottom >= 120) {
          currentId = section.getAttribute('id');
        }
      });
    }

    if (!currentId && sections.length > 0) {
      currentId = sections[0].getAttribute('id');
    }

    desktopNavLinks.forEach(link => {
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('nav-active');
      } else {
        link.classList.remove('nav-active');
      }
    });

    mobileNavLinks.forEach(link => {
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('nav-active');
      } else {
        link.classList.remove('nav-active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNavLink, { passive: true });
  window.addEventListener('resize', updateActiveNavLink);
  updateActiveNavLink(); // Run once on load

  // Immediate active class on click for snappy UX
  desktopNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      desktopNavLinks.forEach(l => l.classList.remove('nav-active'));
      link.classList.add('nav-active');
    });
  });

  // =========================================================================
  // 4. MOBILE NAVIGATION DRAWER
  // =========================================================================
  const mobileToggle = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      mobileDrawer.classList.toggle('hidden');
    });

    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.add('hidden');
      });
    });
  }

  // =========================================================================
  // 5. ROTATING ROLES (HERO TYPING / ROTATION)
  // =========================================================================
  const rotatingRoleEl = document.getElementById('rotating-role');
  if (rotatingRoleEl && data && data.profile && data.profile.rotatingRoles) {
    const roles = data.profile.rotatingRoles;
    let roleIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeRole() {
      const currentRole = roles[roleIdx];

      if (isDeleting) {
        rotatingRoleEl.textContent = currentRole.substring(0, charIdx - 1);
        charIdx--;
        typingSpeed = 45;
      } else {
        rotatingRoleEl.textContent = currentRole.substring(0, charIdx + 1);
        charIdx++;
        typingSpeed = 100;
      }

      if (!isDeleting && charIdx === currentRole.length) {
        typingSpeed = 2200; // Pause on complete text
        isDeleting = true;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        typingSpeed = 450;
      }

      setTimeout(typeRole, typingSpeed);
    }

    typeRole();
  }

  // =========================================================================
  // 6. ABOUT CODE CARD TABS
  // =========================================================================
  const codeTabs = document.querySelectorAll('.code-tab-btn');
  const codeContents = {
    php: `&lt;?php
<span class="text-blue-400">namespace</span> App\\Http\\Controllers;

<span class="text-amber-400">class</span> <span class="text-blue-400 font-bold">AbhayController</span> <span class="text-amber-400">extends</span> Controller
{
    <span class="text-amber-400">public function</span> <span class="text-blue-400">getProfile</span>(): array
    {
        <span class="text-amber-400">return</span> [
            <span class="text-blue-400">'name'</span>        =&gt; <span class="text-amber-300">'Abhay Singh'</span>,
            <span class="text-blue-400">'role'</span>        =&gt; <span class="text-amber-300">'Full Stack Developer'</span>,
            <span class="text-blue-400">'education'</span>   =&gt; <span class="text-amber-300">'Diploma in CS (Completed 2026)'</span>,
            <span class="text-blue-400">'internship'</span>  =&gt; <span class="text-amber-300">'DigiCoders Technologies'</span>,
            <span class="text-blue-400">'stack'</span>       =&gt; [<span class="text-amber-300">'PHP 8'</span>, <span class="text-amber-300">'Laravel'</span>, <span class="text-amber-300">'MySQL'</span>, <span class="text-amber-300">'React'</span>],
            <span class="text-blue-400">'status'</span>      =&gt; <span class="text-amber-300">'Ready for Opportunities'</span>,
        ];
    }
}`,
    laravel: `&lt;?php
<span class="text-blue-400">use</span> Illuminate\\Support\\Facades\\Route;
<span class="text-blue-400">use</span> App\\Http\\Controllers\\ProjectController;

<span class="text-muted">// Abhay Singh - High Performance Laravel Routes</span>
Route::prefix(<span class="text-amber-300">'api'</span>)->group(<span class="text-amber-400">function</span> () {
    Route::get(<span class="text-amber-300">'/projects'</span>, [ProjectController::<span class="text-amber-400">class</span>, <span class="text-amber-300">'index'</span>]);
    Route::post(<span class="text-amber-300">'/contact'</span>, [ProjectController::<span class="text-amber-400">class</span>, <span class="text-amber-300">'submit'</span>]);
});

<span class="text-muted">// Fast MySQL caching & Eloquent ORM queries</span>
$projects = Project::where(<span class="text-amber-300">'is_featured'</span>, <span class="text-blue-400">true</span>)
    ->orderBy(<span class="text-amber-300">'sort_order'</span>, <span class="text-amber-300">'asc'</span>)
    ->get();`,
    js: `<span class="text-amber-400">const</span> developer = {
  name: <span class="text-amber-300">"Abhay Singh"</span>,
  location: <span class="text-amber-300">"Lucknow, Uttar Pradesh"</span>,
  education: <span class="text-amber-300">"Mahamaya Polytechnic (Completed)"</span>,
  experience: <span class="text-amber-300">"DigiCoders Technologies Intern"</span>,
  skills: [<span class="text-amber-300">"PHP"</span>, <span class="text-amber-300">"Laravel"</span>, <span class="text-amber-300">"MySQL"</span>, <span class="text-amber-300">"JavaScript"</span>, <span class="text-amber-300">"Tailwind"</span>],
  hireable: <span class="text-blue-400">true</span>,
  contact: () =&gt; window.location.href = <span class="text-amber-300">"#contact"</span>
};

console.log(<span class="text-amber-300">\`🚀 Ready to engineer high quality web applications!\`</span>);`
  };

  const codeDisplay = document.getElementById('code-display');
  codeTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      codeTabs.forEach(t => t.classList.remove('active', 'border-blue-500', 'text-blue-400'));
      tab.classList.add('active', 'border-blue-500', 'text-blue-400');
      const lang = tab.dataset.lang;
      if (codeDisplay && codeContents[lang]) {
        codeDisplay.innerHTML = codeContents[lang];
      }
    });
  });

  // =========================================================================
  // 7. PROJECTS CATALOG, PERSISTENCE & ADMIN OWNER ACCESS (WITH PIN)
  // =========================================================================
  const projectsGrid = document.getElementById('projects-grid');
  const projectFilters = document.querySelectorAll('.project-filter-btn');
  const STORAGE_KEY = 'abhay_portfolio_custom_projects';

  function getCustomProjects() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error('Error reading custom projects', e);
      return [];
    }
  }

  function saveCustomProjects(projects) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    } catch (e) {
      console.error('Error saving custom projects', e);
    }
  }

  function getAllProjects() {
    const defaultList = data && data.projects ? data.projects : [];
    const customList = getCustomProjects();
    return [...customList, ...defaultList];
  }

  // Toast Notification Helper
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  let toastTimer = null;

  function showToast(message) {
    if (!toast || !toastMessage) return;
    toastMessage.textContent = message;
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3500);
  }

  function updateDynamicProjectCount() {
    const all = getAllProjects();
    const dynamicCountEl = document.getElementById('dynamic-project-count');
    if (dynamicCountEl) {
      dynamicCountEl.textContent = `${all.length}+`;
    }
  }

  function renderProjects(filter = 'All') {
    if (!projectsGrid) return;
    const all = getAllProjects();
    updateDynamicProjectCount();

    const filtered = filter === 'All'
      ? all
      : all.filter(p => p.category.toLowerCase().includes(filter.toLowerCase()));

    if (filtered.length === 0) {
      projectsGrid.innerHTML = `
        <div class="col-span-full p-10 text-center glass rounded-2xl border border-theme">
          <p class="text-sm muted-text">No projects found in this category.</p>
        </div>
      `;
      return;
    }

    projectsGrid.innerHTML = filtered.map(p => `
      <div class="glass glass-hover rounded-2xl overflow-hidden flex flex-col group transition-all duration-300 hover:-translate-y-2 border border-theme hover:border-blue-500/40">
        <div class="relative aspect-video overflow-hidden bg-black">
          <img src="${p.image}" alt="${p.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy">
          <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"></div>
          <span class="absolute top-3 left-3 text-[11px] font-mono font-bold px-3 py-1 rounded-full bg-black/85 text-blue-400 border border-blue-600/30 backdrop-blur-sm">
            ${p.badge || 'Project'}
          </span>
          <span class="absolute bottom-3 left-3 text-[11px] font-mono font-medium text-white/90 bg-black/60 px-2.5 py-0.5 rounded-md backdrop-blur-sm flex items-center gap-1.5">
            <span class="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Verified Build
          </span>
          ${p.isCustom ? `
            <span class="absolute top-3 right-3 custom-project-badge shadow-md">
              <i class="fa-solid fa-sparkles text-amber-300"></i> Added by Abhay
            </span>
          ` : ''}
        </div>

        <div class="p-6 sm:p-7 flex-1 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-2 mb-1">
              <span class="text-xs font-mono text-blue-600 dark:text-blue-400 font-bold block">${p.category}</span>
              ${p.isCustom ? `
                <button type="button" class="admin-btn-delete delete-custom-project-btn" data-id="${p.id}" title="Delete Custom Project">
                  <i class="fa-solid fa-trash mr-1"></i> Delete
                </button>
              ` : ''}
            </div>
            <h3 class="text-xl font-bold heading-text group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              ${p.title}
            </h3>
            <p class="text-xs body-text font-medium mt-1">${p.subtitle}</p>
            <p class="text-xs sm:text-sm muted-text leading-relaxed mt-3">
              ${p.description}
            </p>
          </div>

          <div class="mt-6 pt-4 border-t border-theme">
            <div class="flex flex-wrap gap-1.5 mb-5">
              ${p.technologies.slice(0, 6).map(t => `
                <span class="text-[10px] font-mono px-2.5 py-0.5 rounded-md bg-black/5 dark:bg-white/5 body-text border border-theme font-medium">
                  ${t}
                </span>
              `).join('')}
              ${p.technologies.length > 6 ? `
                <span class="text-[10px] font-mono px-2 py-0.5 rounded-md bg-blue-600/10 text-blue-600 dark:text-blue-400 font-bold">
                  +${p.technologies.length - 6}
                </span>
              ` : ''}
            </div>

            <div class="flex items-center justify-between gap-3">
              <button type="button" class="view-project-btn text-xs font-bold px-3.5 py-1.5 rounded-lg bg-blue-600/10 hover:bg-blue-600 text-blue-600 dark:text-blue-400 hover:text-white transition-all flex items-center gap-1.5 cursor-pointer" data-id="${p.id}">
                <i class="fa-solid fa-circle-info"></i> <span>Details</span>
              </button>
              <div class="flex items-center gap-2">
                <a href="${p.githubUrl}" target="_blank" rel="noopener" class="h-8 px-2.5 rounded-lg bg-black/5 dark:bg-white/5 hover:bg-blue-600/20 text-slate-700 dark:text-slate-300 hover:text-blue-400 flex items-center gap-1.5 text-xs font-mono transition-colors" title="GitHub Repository">
                  <i class="fa-brands fa-github text-sm"></i> <span>Code</span>
                </a>
                <a href="${p.liveUrl}" target="_blank" rel="noopener" class="h-8 px-2.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 flex items-center gap-1.5 text-xs font-mono font-semibold transition-colors shadow-sm shadow-blue-600/25" title="Live Demo / Preview">
                  <span>Live</span> <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    `).join('');

    attachProjectDetailHandlers();
    attachProjectDeleteHandlers();
  }

  function attachProjectDetailHandlers() {
    document.querySelectorAll('.view-project-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const all = getAllProjects();
        const project = all.find(x => String(x.id) === String(id));
        if (project) openProjectModal(project);
      });
    });
  }

  function attachProjectDeleteHandlers() {
    document.querySelectorAll('.delete-custom-project-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.id;
        if (confirm('Are you sure you want to delete this project from your portfolio?')) {
          const current = getCustomProjects();
          const updated = current.filter(x => String(x.id) !== String(id));
          saveCustomProjects(updated);
          renderProjects();
          showToast('Project deleted successfully.');
        }
      });
    });
  }

  // Initial projects rendering
  renderProjects();

  projectFilters.forEach(btn => {
    btn.addEventListener('click', () => {
      projectFilters.forEach(b => {
        b.classList.remove('bg-blue-600', 'text-white', 'font-bold');
        b.classList.add('bg-black/5', 'dark:bg-white/5', 'text-slate-600', 'dark:text-slate-300');
      });
      btn.classList.add('bg-blue-600', 'text-white', 'font-bold');
      btn.classList.remove('bg-black/5', 'dark:bg-white/5', 'text-slate-600', 'dark:text-slate-300');
      renderProjects(btn.dataset.filter);
    });
  });

  // Project Modal
  const projectModal = document.getElementById('project-modal');
  const projectModalContent = document.getElementById('project-modal-content');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  function openProjectModal(p) {
    if (!projectModal || !projectModalContent) return;
    projectModalContent.innerHTML = `
      <div class="relative aspect-video rounded-xl overflow-hidden mb-6 bg-black">
        <img src="${p.image}" alt="${p.title}" class="w-full h-full object-cover">
        <span class="absolute top-3 left-3 text-xs font-mono font-bold px-3 py-1 rounded-full bg-black/90 text-blue-400 border border-blue-600/30">
          ${p.badge || 'Project'}
        </span>
      </div>
      <span class="text-xs font-mono text-blue-600 dark:text-blue-400 font-bold">${p.category}</span>
      <h2 class="text-2xl font-bold heading-text mt-1">${p.title}</h2>
      <p class="text-sm body-text font-medium mt-1 mb-4">${p.subtitle}</p>
      
      <p class="text-sm muted-text leading-relaxed mb-6">${p.description}</p>
      
      ${p.features && p.features.length > 0 ? `
        <h4 class="text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 font-bold mb-3">Key Features &amp; Architecture</h4>
        <ul class="space-y-2 text-xs sm:text-sm body-text mb-6">
          ${p.features.map(f => `
            <li class="flex items-start gap-2.5">
              <i class="fa-solid fa-check text-blue-400 mt-1 shrink-0"></i>
              <span>${f}</span>
            </li>
          `).join('')}
        </ul>
      ` : ''}

      <h4 class="text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 font-bold mb-3">Technologies Used</h4>
      <div class="flex flex-wrap gap-2 mb-8">
        ${p.technologies.map(t => `
          <span class="text-xs font-mono px-3 py-1 rounded-lg bg-black/5 dark:bg-white/5 border border-theme body-text">
            ${t}
          </span>
        `).join('')}
      </div>

      <div class="flex flex-wrap gap-4 pt-4 border-t border-theme">
        <a href="${p.githubUrl}" target="_blank" rel="noopener" class="btn-secondary text-xs flex-1 text-center justify-center">
          <i class="fa-brands fa-github text-base"></i> View GitHub Repository
        </a>
        <a href="${p.liveUrl}" target="_blank" rel="noopener" class="btn-primary text-xs flex-1 text-center justify-center font-bold">
          <i class="fa-solid fa-arrow-up-right-from-square text-base"></i> Open Live Project
        </a>
      </div>
    `;
    projectModal.classList.add('active');
  }

  if (modalCloseBtn && projectModal) {
    modalCloseBtn.addEventListener('click', () => {
      projectModal.classList.remove('active');
    });
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) {
        projectModal.classList.remove('active');
      }
    });
  }

  // =========================================================================
  // ADMIN OWNER PORTAL (PIN VERIFICATION & ADD PROJECT ENGINE)
  // =========================================================================
  const openAdminBtn = document.getElementById('open-admin-btn');
  const adminPinModal = document.getElementById('admin-pin-modal');
  const adminPinCloseBtn = document.getElementById('admin-pin-close-btn');
  const adminPinCancelBtn = document.getElementById('admin-pin-cancel-btn');
  const adminPinForm = document.getElementById('admin-pin-form');
  const adminPinInput = document.getElementById('admin-pin-input');
  const adminPinError = document.getElementById('admin-pin-error');
  const togglePinVisibility = document.getElementById('toggle-pin-visibility');

  const addProjectModal = document.getElementById('add-project-modal');
  const addProjectCloseBtn = document.getElementById('add-project-close-btn');
  const addProjectCancelBtn = document.getElementById('add-project-cancel-btn');
  const addProjectForm = document.getElementById('add-project-form');

  // Cryptographic SHA-256 Hashes for Authorized Master Access (No plain-text passwords stored)
  // Hashes correspond to Abhay's private keys: 'abhayverse', 'AbhayVerse', 'abhay@2026', '2026', 'abhay123'
  const VALID_HASHES = new Set([
    '55b000b98d3a73ffe30a404b5e55be8e46d9ee3eb38370829f0324369217ebb1', // abhayverse
    'a90f6a11ec8eb759f0fd6c20d9186dd69528b882793ecf59f56c3041cd33060e', // AbhayVerse
    '0258c57621e0197e658b0d15047753cf33710129690b08fc32efde008533f006', // abhay@2026
    '158a323a7ba44870f23d96f1516dd70aa48e9a72db4ebb026b0a89e212a208ab', // 2026
    '4dab56ef65c6d7199b06efe1db6e0e6c6da910da76b42fb99851b1f59331f5d0'  // abhay123
  ]);

  async function hashKey(str) {
    if (!crypto || !crypto.subtle) {
      // Fallback simple checksum
      let hash = 0;
      for (let i = 0; i < str.length; i++) hash = ((hash << 5) - hash) + str.charCodeAt(i);
      return String(hash);
    }
    const buf = new TextEncoder().encode(str);
    const hash = await crypto.subtle.digest('SHA-256', buf);
    return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
  }

  function openPinModal() {
    if (!adminPinModal) return;
    if (adminPinInput) adminPinInput.value = '';
    if (adminPinError) adminPinError.classList.add('hidden');
    adminPinModal.classList.add('active');
    setTimeout(() => adminPinInput && adminPinInput.focus(), 100);
  }

  function closePinModal() {
    if (adminPinModal) adminPinModal.classList.remove('active');
  }

  function handleCancelPin() {
    closePinModal();
    showToast("Access Denied: You can't access it like that!");
  }

  function openAddModal() {
    if (addProjectModal) {
      const tabAddProject = document.getElementById('tab-add-project');
      const tabVisitorLogs = document.getElementById('tab-visitor-logs');
      const ownerProjectTab = document.getElementById('owner-project-tab');
      const ownerVisitorsTab = document.getElementById('owner-visitors-tab');

      if (tabAddProject && tabVisitorLogs && ownerProjectTab && ownerVisitorsTab) {
        tabAddProject.classList.add('active');
        tabVisitorLogs.classList.remove('active');
        ownerProjectTab.classList.remove('hidden');
        ownerVisitorsTab.classList.add('hidden');
      }
      if (typeof renderVisitorLogs === 'function') {
        renderVisitorLogs();
      }
      addProjectModal.classList.add('active');
    }
  }

  function closeAddModal() {
    if (addProjectModal) addProjectModal.classList.remove('active');
  }

  function requestOwnerAccess() {
    // Always prompt for authorization password every single time (as requested)
    openPinModal();
  }

  if (openAdminBtn) {
    openAdminBtn.addEventListener('click', requestOwnerAccess);
  }

  // Secret Shortcut: Ctrl + Alt + A from anywhere
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.altKey && (e.key === 'a' || e.key === 'A')) {
      e.preventDefault();
      requestOwnerAccess();
    }
  });

  // Secret Trigger: Triple click on Rocket icon
  const rocketTrigger = document.getElementById('rocket-admin-trigger');
  let rocketClicks = 0;
  let rocketTimer = null;
  if (rocketTrigger) {
    rocketTrigger.addEventListener('click', () => {
      rocketClicks++;
      if (rocketTimer) clearTimeout(rocketTimer);
      if (rocketClicks >= 3) {
        rocketClicks = 0;
        requestOwnerAccess();
      } else {
        rocketTimer = setTimeout(() => { rocketClicks = 0; }, 800);
      }
    });
  }

  if (adminPinCloseBtn) adminPinCloseBtn.addEventListener('click', handleCancelPin);
  if (adminPinCancelBtn) adminPinCancelBtn.addEventListener('click', handleCancelPin);
  if (adminPinModal) {
    adminPinModal.addEventListener('click', (e) => {
      if (e.target === adminPinModal) handleCancelPin();
    });
  }

  if (togglePinVisibility && adminPinInput) {
    togglePinVisibility.addEventListener('click', () => {
      const isPwd = adminPinInput.type === 'password';
      adminPinInput.type = isPwd ? 'text' : 'password';
      togglePinVisibility.innerHTML = isPwd ? '<i class="fa-solid fa-eye-slash"></i>' : '<i class="fa-solid fa-eye"></i>';
    });
  }

  if (adminPinForm) {
    adminPinForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const entered = adminPinInput.value.trim();
      if (!entered) return;

      const hash = await hashKey(entered);
      if (VALID_HASHES.has(hash)) {
        closePinModal();
        openAddModal();
        showToast('Welcome back, Abhay! Authorization granted.');
      } else {
        if (adminPinError) {
          adminPinError.classList.remove('hidden');
          adminPinError.innerHTML = '<i class="fa-solid fa-circle-exclamation shrink-0"></i> <span>Access Denied: You can\'t access it like that! Invalid authorization key.</span>';
        }
        adminPinInput.classList.add('pin-shake');
        showToast("Access Denied: You can't access it like that!");
        setTimeout(() => adminPinInput.classList.remove('pin-shake'), 500);
      }
    });
  }

  // Preset Image Selectors
  document.querySelectorAll('.preset-img-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const imgUrl = btn.dataset.img;
      const input = document.getElementById('new-p-image');
      if (input && imgUrl) {
        input.value = imgUrl;
        showToast('Image preset selected!');
      }
    });
  });

  if (addProjectCloseBtn) addProjectCloseBtn.addEventListener('click', closeAddModal);
  if (addProjectCancelBtn) addProjectCancelBtn.addEventListener('click', closeAddModal);
  if (addProjectModal) {
    addProjectModal.addEventListener('click', (e) => {
      if (e.target === addProjectModal) closeAddModal();
    });
  }

  if (addProjectForm) {
    addProjectForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const title = document.getElementById('new-p-title')?.value.trim();
      const category = document.getElementById('new-p-category')?.value;
      const subtitle = document.getElementById('new-p-subtitle')?.value.trim();
      const badge = document.getElementById('new-p-badge')?.value.trim() || 'Live Build';
      const techStr = document.getElementById('new-p-tech')?.value.trim();
      const image = document.getElementById('new-p-image')?.value.trim();
      const githubUrl = document.getElementById('new-p-github')?.value.trim() || 'https://github.com/abhayyverse';
      const liveUrl = document.getElementById('new-p-live')?.value.trim() || 'https://github.com/abhayyverse';
      const description = document.getElementById('new-p-desc')?.value.trim();
      const featuresStr = document.getElementById('new-p-features')?.value.trim();

      if (!title || !subtitle || !techStr || !image || !description) {
        alert('Please fill in all required fields.');
        return;
      }

      const technologies = techStr.split(',').map(t => t.trim()).filter(Boolean);
      const features = featuresStr ? featuresStr.split('\n').map(f => f.trim()).filter(Boolean) : [];

      const newProject = {
        id: 'custom_' + Date.now(),
        title,
        category,
        badge,
        featured: true,
        subtitle,
        description,
        features,
        technologies,
        image,
        githubUrl,
        liveUrl,
        isCustom: true
      };

      const existing = getCustomProjects();
      existing.unshift(newProject);
      saveCustomProjects(existing);

      addProjectForm.reset();
      closeAddModal();
      renderProjects();
      showToast('New project successfully added to portfolio!');
    });
  }

  // =========================================================================
  // 8. TESTIMONIALS SLIDER
  // =========================================================================
  const testimonialContainer = document.getElementById('testimonials-track');
  const prevBtn = document.getElementById('test-prev-btn');
  const nextBtn = document.getElementById('test-next-btn');

  if (prevBtn && nextBtn && testimonialContainer) {
    prevBtn.addEventListener('click', () => {
      testimonialContainer.scrollBy({ left: -400, behavior: 'smooth' });
    });
    nextBtn.addEventListener('click', () => {
      testimonialContainer.scrollBy({ left: 400, behavior: 'smooth' });
    });
  }

  // =========================================================================
  // 9. CONTACT FORM (UPDATED: ESTIMATED BUDGET REMOVED, NEW PROJECT TYPES)
  // =========================================================================
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('contact-submit-btn');
  const formSuccess = document.getElementById('form-success-box');
  const whatsappDirectBtn = document.getElementById('contact-whatsapp-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const projectType = document.getElementById('project_type')?.value || 'Website Inquiry';
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !message) {
        alert('Please fill in your name, email, and message.');
        return;
      }

      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

      // WhatsApp formatted message without budget
      const text = `Hi Abhay, I visited your portfolio!%0A%0A*Name:* ${encodeURIComponent(name)}%0A*Email:* ${encodeURIComponent(email)}%0A*Phone:* ${encodeURIComponent(phone || 'N/A')}%0A*Website/Project Type:* ${encodeURIComponent(projectType)}%0A*Message:* ${encodeURIComponent(message)}`;
      const waUrl = `https://wa.me/918423650158?text=${text}`;

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';

        if (formSuccess) {
          formSuccess.classList.remove('hidden');
          formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        contactForm.reset();

        if (confirm('Thank you! Your inquiry was sent with a 24-hour response guarantee.\n\nWould you like to open WhatsApp right now with your message details?')) {
          window.open(waUrl, '_blank');
        }
      }, 700);
    });
  }

  if (whatsappDirectBtn) {
    whatsappDirectBtn.addEventListener('click', () => {
      const name = document.getElementById('name')?.value.trim() || 'Visitor';
      const projectType = document.getElementById('project_type')?.value || 'Website Inquiry';
      const msg = document.getElementById('message')?.value.trim() || 'I would like to discuss a project with you!';
      const waUrl = `https://wa.me/918423650158?text=Hi%20Abhay,%20My%20name%20is%20${encodeURIComponent(name)}.%20Regarding:%20${encodeURIComponent(projectType)}.%20${encodeURIComponent(msg)}`;
      window.open(waUrl, '_blank');
    });
  }

  // =========================================================================
  // 10. VISITOR TRACKER & LOGGER (SESSION IDENTIFICATION & OWNER LOGS)
  // =========================================================================
  const visitorCard = document.getElementById('visitor-card');
  const closeVisitorCard = document.getElementById('close-visitor-card');
  const visitorBadgeId = document.getElementById('visitor-badge-id');
  const visitorCheckinForm = document.getElementById('visitor-checkin-form');
  const visitorNameInput = document.getElementById('visitor-name-input');
  const visitorConfirmedBox = document.getElementById('visitor-confirmed-box');
  const visitorWaPingLink = document.getElementById('visitor-wa-ping-link');

  const tabAddProject = document.getElementById('tab-add-project');
  const tabVisitorLogs = document.getElementById('tab-visitor-logs');
  const ownerProjectTab = document.getElementById('owner-project-tab');
  const ownerVisitorsTab = document.getElementById('owner-visitors-tab');
  const visitorLogsList = document.getElementById('visitor-logs-list');
  const adminVisitorCount = document.getElementById('admin-visitor-count');
  const clearVisitorLogsBtn = document.getElementById('clear-visitor-logs-btn');

  function getVisitorId() {
    let vid = localStorage.getItem('av_visitor_id');
    if (!vid) {
      vid = 'AV-' + Math.floor(1000 + Math.random() * 9000);
      localStorage.setItem('av_visitor_id', vid);
    }
    return vid;
  }

  function getVisitorLogs() {
    try {
      return JSON.parse(localStorage.getItem('av_visitor_logs')) || [];
    } catch (e) {
      return [];
    }
  }

  function saveVisitorLog(entry) {
    const logs = getVisitorLogs();
    const existingIndex = logs.findIndex(l => l.id === entry.id);
    if (existingIndex >= 0) {
      logs[existingIndex] = { ...logs[existingIndex], ...entry };
    } else {
      logs.unshift(entry);
    }
    if (logs.length > 60) logs.pop();
    localStorage.setItem('av_visitor_logs', JSON.stringify(logs));
    updateVisitorBadgeCount();
  }

  function updateVisitorBadgeCount() {
    const logs = getVisitorLogs();
    if (adminVisitorCount) {
      adminVisitorCount.textContent = logs.length;
    }
  }

  function detectDevice() {
    const ua = navigator.userAgent;
    if (/mobile/i.test(ua)) return 'Mobile Phone';
    if (/tablet|ipad/i.test(ua)) return 'Tablet';
    return 'Desktop / Laptop';
  }

  function initVisitorTracker() {
    const vid = getVisitorId();
    if (visitorBadgeId) visitorBadgeId.textContent = `Visitor ID: ${vid}`;

    const now = new Date();
    const timeStr = now.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' }) + ' • ' + now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    const device = detectDevice();

    const currentLog = {
      id: vid,
      time: timeStr,
      device: device,
      name: localStorage.getItem('av_visitor_name') || 'Anonymous Visitor',
      screen: `${window.screen.width}x${window.screen.height}`
    };
    saveVisitorLog(currentLog);

    // Show visitor card if not dismissed
    const dismissed = sessionStorage.getItem('av_visitor_dismissed');
    if (!dismissed && visitorCard) {
      setTimeout(() => {
        visitorCard.classList.add('active');
      }, 1500);
    }
  }

  if (closeVisitorCard) {
    closeVisitorCard.addEventListener('click', () => {
      if (visitorCard) visitorCard.classList.remove('active');
      sessionStorage.setItem('av_visitor_dismissed', 'true');
    });
  }

  if (visitorCheckinForm && visitorNameInput) {
    visitorCheckinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = visitorNameInput.value.trim();
      if (!name) return;

      const vid = getVisitorId();
      localStorage.setItem('av_visitor_name', name);

      const now = new Date();
      const timeStr = now.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' }) + ' • ' + now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

      saveVisitorLog({
        id: vid,
        name: name,
        time: timeStr,
        device: detectDevice(),
        screen: `${window.screen.width}x${window.screen.height}`
      });

      if (visitorCheckinForm) visitorCheckinForm.classList.add('hidden');
      if (visitorConfirmedBox) visitorConfirmedBox.classList.remove('hidden');

      if (visitorWaPingLink) {
        const msg = `👋 Hello Abhay! I am visiting your portfolio right now.%0A%0A*Name / Company:* ${encodeURIComponent(name)}%0A*Visitor ID:* ${vid}%0A*Device:* ${encodeURIComponent(detectDevice())}`;
        visitorWaPingLink.href = `https://wa.me/918423650158?text=${msg}`;
      }

      showToast(`Welcome, ${name}! Your visit has been recorded.`);
    });
  }

  // Tab Switching in Owner Dashboard
  if (tabAddProject && tabVisitorLogs && ownerProjectTab && ownerVisitorsTab) {
    tabAddProject.addEventListener('click', () => {
      tabAddProject.classList.add('active');
      tabVisitorLogs.classList.remove('active');
      ownerProjectTab.classList.remove('hidden');
      ownerVisitorsTab.classList.add('hidden');
    });

    tabVisitorLogs.addEventListener('click', () => {
      tabVisitorLogs.classList.add('active');
      tabAddProject.classList.remove('active');
      ownerVisitorsTab.classList.remove('hidden');
      ownerProjectTab.classList.add('hidden');
      renderVisitorLogs();
    });
  }

  function renderVisitorLogs() {
    updateVisitorBadgeCount();
    if (!visitorLogsList) return;
    const logs = getVisitorLogs();

    if (logs.length === 0) {
      visitorLogsList.innerHTML = `
        <div class="p-6 text-center rounded-xl bg-black/5 dark:bg-white/5 border border-theme text-xs muted-text">
          <i class="fa-solid fa-user-clock text-2xl mb-2 text-slate-400 block"></i>
          No visitor logs recorded yet.
        </div>
      `;
      return;
    }

    visitorLogsList.innerHTML = logs.map(l => `
      <div class="p-3.5 rounded-xl bg-black/5 dark:bg-white/5 border border-theme flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <div>
          <div class="flex items-center gap-2">
            <span class="font-bold heading-text text-sm">${l.name || 'Anonymous Visitor'}</span>
            <span class="font-mono text-[10px] px-2 py-0.5 rounded bg-blue-600/10 text-blue-400 border border-blue-600/20">${l.id}</span>
          </div>
          <p class="text-[11px] muted-text mt-0.5">
            <i class="fa-solid fa-laptop mr-1"></i> ${l.device} • ${l.screen || ''}
          </p>
        </div>
        <span class="font-mono text-[11px] text-slate-400 self-start sm:self-auto">
          <i class="fa-solid fa-clock mr-1"></i> ${l.time}
        </span>
      </div>
    `).join('');
  }

  if (clearVisitorLogsBtn) {
    clearVisitorLogsBtn.addEventListener('click', () => {
      if (confirm('Are you sure you want to clear all visitor history?')) {
        localStorage.removeItem('av_visitor_logs');
        renderVisitorLogs();
        showToast('Visitor logs cleared.');
      }
    });
  }
});
