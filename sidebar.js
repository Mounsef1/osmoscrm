// sidebar.js — Navigation partagée + collapse responsive

(function injectSidebarStyles() {
  if (document.getElementById('sidebar-style')) return;
  const s = document.createElement('style');
  s.id = 'sidebar-style';
  s.textContent = `
    #sidebar { transition: width .2s ease; overflow: hidden; }
    #sidebar.collapsed { width: 64px !important; }
    #sidebar.collapsed .sidebar-label { display: none !important; }
    #sidebar.collapsed .sidebar-badge  { display: none !important; }
    #sidebar.collapsed .sidebar-nav-item { justify-content: center !important; gap: 0 !important; padding-left: 0; padding-right: 0; }
    #sidebar.collapsed .sidebar-logo-text { display: none !important; }
    #sidebar.collapsed .sidebar-collapse-label { display: none !important; }
    #sidebar.collapsed .sidebar-user-text { display: none !important; }
    #sidebar.collapsed .sidebar-user-settings { display: none !important; }
    #sidebar.collapsed .sidebar-collapse-btn { justify-content: center; }
  `;
  document.head.appendChild(s);
})();

function initSidebar(activePage) {
  const collapsed = localStorage.getItem('sidebar_collapsed') === 'true';

  const navItems = [
    { id: 'dashboard',  label: 'Tableau de bord',         icon: 'layout-dashboard', href: 'index.html'       },
    { id: 'planning',   label: 'Planning',                 icon: 'calendar-days',    href: 'planning.html'    },
    { id: 'customers',  label: 'Clients',                  icon: 'users',            href: 'customer.html'    },
    { id: 'suivis',     label: 'Suivis',                   icon: 'bell',             href: 'suivis.html',     badge: '7' },
    { id: 'leads',      label: 'Leads',                    icon: 'flame',            href: 'leads.html',      badge: '3' },
    { id: 'import',     label: 'Import RDV',               icon: 'upload',           href: 'import.html'      },
    { id: 'templates',  label: 'Templates & Prestations',  icon: 'layout-template',  href: 'templates.html'   },
    null,
    { id: 'technician', label: 'Vue Technicien & Simu.',   icon: 'smartphone',       href: 'technician.html'  },
    { id: 'whatsapp',   label: 'Messages WhatsApp',        icon: 'message-circle',   href: 'agent.html'       }
  ];

  const navHTML = navItems.map(item => {
    if (item === null) return `<div class="my-2 border-t border-gray-100"></div>`;
    const isActive = item.id === activePage;
    const activeClass = isActive
      ? 'bg-sky-50 text-sky-700 font-medium'
      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900';
    const dotClass = isActive ? 'text-sky-600' : 'text-gray-400';
    const badge = item.badge
      ? `<span class="sidebar-badge sidebar-label ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white text-[10px] font-bold">${item.badge}</span>`
      : '';
    return `
      <a href="${item.href}" title="${item.label}"
        class="sidebar-nav-item flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${activeClass}">
        <i data-lucide="${item.icon}" class="h-4 w-4 shrink-0 ${dotClass}"></i>
        <span class="sidebar-label truncate">${item.label}</span>
        ${badge}
      </a>`;
  }).join('');

  const html = `
    <!-- Mobile overlay -->
    <div id="sidebar-overlay" class="fixed inset-0 z-20 bg-black/30 lg:hidden hidden" onclick="closeSidebar()"></div>

    <!-- Sidebar -->
    <aside id="sidebar"
      class="fixed inset-y-0 left-0 z-30 flex ${collapsed ? 'w-16' : 'w-64'} flex-col bg-white border-r border-gray-200
             lg:relative lg:h-full lg:translate-x-0 -translate-x-full lg:translate-x-0">

      <!-- Logo -->
      <div class="flex h-16 shrink-0 items-center gap-3 px-4 border-b border-gray-100">
        <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500 shadow-sm">
          <i data-lucide="droplets" class="h-5 w-5 text-white"></i>
        </div>
        <div class="sidebar-logo-text sidebar-label overflow-hidden">
          <div class="text-sm font-semibold text-gray-900 leading-tight whitespace-nowrap">BusinessName</div>
          <div class="text-[11px] text-gray-400 whitespace-nowrap">CRM · Purification eau</div>
        </div>
        <button onclick="closeSidebar()" class="ml-auto lg:hidden text-gray-400 hover:text-gray-600 shrink-0">
          <i data-lucide="x" class="h-4 w-4"></i>
        </button>
      </div>

      <!-- Nav -->
      <nav class="flex-1 overflow-y-auto p-3 space-y-0.5">
        ${navHTML}
      </nav>

      <!-- User block -->
      <div class="border-t border-gray-100 p-3 shrink-0">
        <div class="flex items-center gap-3 rounded-lg px-2 py-2">
          <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sky-700 text-xs font-semibold">AD</div>
          <div class="sidebar-user-text sidebar-label min-w-0">
            <div class="text-sm font-medium text-gray-900 truncate">Admin</div>
            <div class="text-[11px] text-gray-400 truncate">Bureau Casablanca</div>
          </div>
          <button class="sidebar-user-settings sidebar-label ml-auto text-gray-400 hover:text-gray-600">
            <i data-lucide="settings" class="h-4 w-4"></i>
          </button>
        </div>

        <!-- Desktop collapse toggle -->
        <button onclick="toggleSidebarCollapse()"
          class="sidebar-collapse-btn hidden lg:flex w-full items-center gap-2 mt-1 rounded-lg px-3 py-2 text-xs text-gray-400 hover:bg-gray-50 hover:text-gray-600 transition-colors">
          <i data-lucide="${collapsed ? 'chevrons-right' : 'chevrons-left'}" class="h-4 w-4 shrink-0"></i>
          <span class="sidebar-collapse-label sidebar-label">Réduire</span>
        </button>
      </div>
    </aside>`;

  const container = document.getElementById('sidebar-container');
  container.style.height = '100%';
  container.style.flexShrink = '0';
  container.innerHTML = html;

  // Apply initial collapsed state without transition
  if (collapsed) {
    const aside = document.getElementById('sidebar');
    aside.classList.add('collapsed');
    aside.style.transition = 'none';
    requestAnimationFrame(() => { aside.style.transition = ''; });
  }

  // Mobile hamburger
  const btn = document.getElementById('hamburger-btn');
  if (btn) btn.addEventListener('click', openSidebar);

  lucide.createIcons();
}

function openSidebar() {
  const aside = document.getElementById('sidebar');
  // On mobile, force full width when opening
  aside.style.transform = 'translateX(0)';
  aside.classList.remove('-translate-x-full');
  aside.classList.add('translate-x-0');
  document.getElementById('sidebar-overlay').classList.remove('hidden');
}
function closeSidebar() {
  const aside = document.getElementById('sidebar');
  aside.classList.remove('translate-x-0');
  aside.classList.add('-translate-x-full');
  document.getElementById('sidebar-overlay').classList.add('hidden');
}

function toggleSidebarCollapse() {
  const aside = document.getElementById('sidebar');
  const isCollapsed = aside.classList.contains('collapsed');

  if (isCollapsed) {
    aside.classList.remove('collapsed');
    aside.style.width = '256px';
    localStorage.setItem('sidebar_collapsed', 'false');
  } else {
    aside.classList.add('collapsed');
    aside.style.width = '64px';
    localStorage.setItem('sidebar_collapsed', 'true');
  }
  // Re-render icons in case they need update
  lucide.createIcons();
}

// Toast helper
function showToast(msg, type = 'success') {
  const colors = {
    success: 'bg-gray-900 text-white',
    error:   'bg-red-600 text-white',
    info:    'bg-sky-600 text-white'
  };
  const toast = document.createElement('div');
  toast.className = `fixed bottom-6 right-6 z-[9999] flex items-center gap-3 rounded-xl px-4 py-3 shadow-xl text-sm font-medium ${colors[type]} transition-all duration-300 translate-y-2 opacity-0`;
  toast.innerHTML = `<i data-lucide="${type === 'success' ? 'check-circle-2' : type === 'error' ? 'x-circle' : 'info'}" class="h-4 w-4 shrink-0"></i><span>${msg}</span>`;
  document.body.appendChild(toast);
  lucide.createIcons({ nodes: [toast] });
  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-2', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');
  });
  setTimeout(() => {
    toast.classList.add('opacity-0');
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
