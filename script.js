    /* ============================================================
       CONFIG
       ============================================================ */
    // Used by both the live demo lookup default value and the
    // live-fetched "More projects" grid below.
    const GITHUB_USERNAME = 'swapnilmarkal';

    /* ============================================================
       THEME
       ============================================================ */
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');

    function applyTheme(mode) {
      document.body.classList.toggle('light', mode === 'light');
      themeIcon.classList.toggle('fa-moon', mode !== 'light');
      themeIcon.classList.toggle('fa-sun', mode === 'light');
    }

    (function initTheme() {
      let saved = null;
      try { saved = localStorage.getItem('sm-theme'); } catch (e) { }
      const preferred = saved || (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
      applyTheme(preferred);
    })();

    themeToggle.addEventListener('click', () => {
      const next = document.body.classList.contains('light') ? 'dark' : 'light';
      applyTheme(next);
      try { localStorage.setItem('sm-theme', next); } catch (e) { }
    });

    document.getElementById('year').textContent = '© ' + new Date().getFullYear() + ' Swapnil Markal — built with HTML, CSS & a bit of terminal magic.';

    /* ============================================================
       BOOT TERMINAL
       ============================================================ */
    const bootLog = document.getElementById('bootLog');
    const cmdInput = document.getElementById('cmdInput');
    const hint = document.getElementById('hint');
    const boot = document.getElementById('boot');
    const loader = document.getElementById('loader');
    const loaderBar = document.getElementById('loaderBar');
    const loadingText = document.getElementById('loadingText');
    const site = document.getElementById('site');

    const COMMANDS = ['help', 'about', 'skills', 'experience', 'projects', 'contact', 'resume', 'start', 'clear', 'whoami'];
    let history = [];
    let historyIndex = -1;

    function addLine(text, cls) {
      const div = document.createElement('div');
      div.className = 'boot-line' + (cls ? ' ' + cls : '');
      div.textContent = text;
      bootLog.appendChild(div);
      bootLog.scrollTop = bootLog.scrollHeight;
      return div;
    }

    function addEcho(cmd) {
      const div = document.createElement('div');
      div.className = 'boot-line echo';
      div.innerHTML = '<span class="p">swapnil@portfolio</span>:~$ ' + escapeHtml(cmd);
      bootLog.appendChild(div);
      bootLog.scrollTop = bootLog.scrollHeight;
    }

    function escapeHtml(str) {
      const d = document.createElement('div');
      d.textContent = str;
      return d.innerHTML;
    }

    async function typeSequence(lines, delay = 260) {
      for (const line of lines) {
        addLine(line);
        await new Promise(r => setTimeout(r, delay));
      }
    }

    function bootIntro() {
      typeSequence([
        'Booting portfolio.exe…',
        'Type "help" to see available commands, or "start" to launch.'
      ], 380);
    }

    function handleCommand(raw) {
      const cmd = raw.replace(/\s+/g, ' ').trim();
      const lower = cmd.toLowerCase();

      switch (lower) {
        case 'help':
          addLine('Available commands:');
          addLine('  help        show this list');
          addLine('  about       who I am');
          addLine('  skills      tech I work with');
          addLine('  experience  quick career summary');
          addLine('  projects    featured work');
          addLine('  contact     how to reach me');
          addLine('  resume      download résumé');
          addLine('  start       launch the portfolio');
          addLine('  clear       clear the screen');
          break;

        case 'about':
          addLine('Swapnil Markal — Full Stack MERN Developer');
          addLine('4+ years building scalable, production-ready web apps.');
          addLine('Focused on clean architecture and fast UI.');
          break;

        case 'skills':
          addLine('Frontend   → React / Next.js / Tailwind');
          addLine('Backend    → Node / Express');
          addLine('Database   → MongoDB / SQL');
          addLine('State      → Redux / Context API');
          addLine('Tooling    → Git / Docker / CI-CD');
          break;

        case 'experience':
          addLine('4+ years professional experience');
          addLine('MERN stack specialist');
          addLine('Shipped 20+ production applications');
          break;

        case 'projects':
          addLine('Realtime Chat App, Kanban Task Manager, E-commerce Dashboard');
          addLine('Run "start" to see full details.');
          break;

        case 'contact':
          addLine('Email     markalswapnil10@gmail.com');
          addLine('GitHub    github.com/swapnilmarkal');
          addLine('LinkedIn  linkedin.com/in/swapnilmarkal');
          break;

        case 'resume':
          addLine('Opening résumé…', 'dim');
          window.open('resume.pdf', '_blank');
          break;

        case 'whoami':
          addLine('a developer who reads other people\'s source code for fun');
          break;

        case 'clear':
        case 'cls':
          bootLog.innerHTML = '';
          break;

        case 'start':
        case 'npm start':
        case 'npm run start':
          startLaunch();
          break;

        case '':
          break;

        default:
          if (lower.startsWith('sudo')) {
            addLine('Permission denied: nice try 🙂', 'dim');
          } else {
            addLine('Command not found: ' + cmd + '  (try "help")', 'dim');
          }
      }
    }

    cmdInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const value = cmdInput.value;
        if (value.trim()) {
          history.push(value);
          historyIndex = history.length;
        }
        addEcho(value.trim());
        handleCommand(value);
        cmdInput.value = '';
        hint.textContent = '';
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (historyIndex > 0) { historyIndex--; cmdInput.value = history[historyIndex] || ''; }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (historyIndex < history.length - 1) { historyIndex++; cmdInput.value = history[historyIndex] || ''; }
        else { historyIndex = history.length; cmdInput.value = ''; }
      }
    });

    cmdInput.addEventListener('input', () => {
      const v = cmdInput.value.trim().toLowerCase();
      if (!v) { hint.textContent = ''; return; }
      const matches = COMMANDS.filter(c => c.startsWith(v));
      hint.textContent = matches.length ? matches.join('  ·  ') : '';
    });

    boot.addEventListener('click', (e) => {
      if (e.target !== cmdInput) cmdInput.focus();
    });

    document.getElementById('skipBtn').addEventListener('click', startLaunch);

    function startLaunch() {
      boot.style.display = 'none';
      loader.classList.add('show');

      const steps = [
        'Installing dependencies…',
        'Compiling assets…',
        'Optimizing build…',
        'Launching portfolio…'
      ];

      let i = 0;
      loaderBar.style.width = '0%';
      const interval = setInterval(() => {
        loadingText.textContent = steps[i];
        loaderBar.style.width = (((i + 1) / steps.length) * 100) + '%';
        i++;
        if (i === steps.length) {
          clearInterval(interval);
          setTimeout(() => {
            loader.classList.remove('show');
            site.classList.add('show');
            document.body.classList.remove('locked');
            initReveal();
            runLookup();
            loadLiveProjects();
          }, 450);
        }
      }, 650);
    }

    cmdInput.focus();
    bootIntro();

    /* ============================================================
       CONTACT FORM (mailto fallback — no backend)
       ============================================================ */
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cf-name').value.trim();
      const email = document.getElementById('cf-email').value.trim();
      const message = document.getElementById('cf-message').value.trim();

      const subject = encodeURIComponent('Portfolio contact from ' + (name || 'website visitor'));
      const body = encodeURIComponent(message + '\n\n— ' + name + ' (' + email + ')');
      window.location.href = `mailto:markalswapnil10@gmail.com?subject=${subject}&body=${body}`;
    });

    /* COPY EMAIL TO CLIPBOARD */
    const copyBtn = document.getElementById('copyEmailBtn');
    const copyLabel = document.getElementById('copyEmailLabel');
    copyBtn.addEventListener('click', async () => {
      const email = 'markalswapnil10@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
      } catch (e) {
        // Clipboard API unavailable — fall back silently, mailto link still works elsewhere.
      }
      const original = copyLabel.textContent;
      copyLabel.textContent = 'Copied!';
      copyBtn.classList.add('copied');
      setTimeout(() => { copyLabel.textContent = original; copyBtn.classList.remove('copied'); }, 1800);
    });

    /* RESUME PREVIEW FALLBACK — if resume.pdf 404s, swap iframe for a helpful note */
    const resumeFrame = document.getElementById('resumeFrame');
    const resumeFallback = document.getElementById('resumeFallback');
    fetch('resume.pdf', { method: 'HEAD' })
      .then(res => { if (!res.ok) throw new Error('missing'); })
      .catch(() => {
        resumeFrame.style.display = 'none';
        resumeFallback.style.display = 'flex';
      });

    /* ============================================================
       LIVE DEMO — real GitHub REST API call
       ============================================================ */
    const demoInput = document.getElementById('demoInput');
    const demoRunBtn = document.getElementById('demoRunBtn');
    const demoResult = document.getElementById('demoResult');

    function escAttr(str) { return String(str).replace(/"/g, '&quot;'); }

    function demoState(html) {
      demoResult.innerHTML = `<div class="demo-state">${html}</div>`;
    }

    function timeAgo(dateStr) {
      const diff = Date.now() - new Date(dateStr).getTime();
      const days = Math.floor(diff / 86400000);
      if (days < 1) return 'today';
      if (days === 1) return 'yesterday';
      if (days < 30) return days + 'd ago';
      const months = Math.floor(days / 30);
      if (months < 12) return months + 'mo ago';
      return Math.floor(months / 12) + 'y ago';
    }

    async function runLookup() {
      const username = demoInput.value.trim();
      if (!username) return;

      demoRunBtn.disabled = true;
      demoState('<div class="demo-spinner"></div><span>fetching api.github.com/users/' + escAttr(username) + '…</span>');

      try {
        const userRes = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`);

        if (userRes.status === 404) {
          demoState('<i class="fas fa-circle-question" style="font-size:20px;"></i><span>No GitHub user named "' + escAttr(username) + '" — check the spelling and try again.</span>');
          return;
        }
        if (userRes.status === 403) {
          demoState('<i class="fas fa-clock" style="font-size:20px;"></i><span>GitHub\'s public API rate limit was hit (60 req/hr, shared across all visitors). Try again in a bit.</span>');
          return;
        }
        if (!userRes.ok) throw new Error('status ' + userRes.status);

        const user = await userRes.json();

        const reposRes = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=pushed&per_page=5`);
        const repos = reposRes.ok ? await reposRes.json() : [];

        const repoHtml = repos.length
          ? repos.map(r => `
              <div class="gh-repo">
                <a href="${r.html_url}" target="_blank" rel="noopener">${r.name}</a>
                <div class="meta">
                  ${r.language ? `<span><i class="fas fa-circle" style="font-size:6px; color:var(--accent-2);"></i>${r.language}</span>` : ''}
                  <span><i class="fas fa-star"></i>${r.stargazers_count}</span>
                  <span>${timeAgo(r.pushed_at)}</span>
                </div>
              </div>`).join('')
          : '<div class="demo-state" style="padding:14px 0;">No public repos to show.</div>';

        demoResult.innerHTML = `
          <div class="gh-profile">
            <img class="gh-avatar" src="${user.avatar_url}" alt="${escAttr(user.login)} avatar" loading="lazy" />
            <div>
              <div class="gh-name">${user.name || user.login}</div>
              <div class="gh-login">@${user.login}</div>
              ${user.bio ? `<div class="gh-bio">${user.bio}</div>` : ''}
              <div class="gh-stats">
                <span><b>${user.public_repos}</b> repos</span>
                <span><b>${user.followers}</b> followers</span>
                <span><b>${user.following}</b> following</span>
              </div>
            </div>
          </div>
          <div class="gh-repos">${repoHtml}</div>
        `;
      } catch (err) {
        demoState('<i class="fas fa-triangle-exclamation" style="font-size:20px;"></i><span>Network error reaching the GitHub API. Check your connection and try again.</span>');
      } finally {
        demoRunBtn.disabled = false;
      }
    }

    demoRunBtn.addEventListener('click', runLookup);
    demoInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') runLookup(); });

    /* ============================================================
       MORE PROJECTS — live-fetched from GitHub, static fallback below
       ============================================================ */
    const liveProjectsGrid = document.getElementById('liveProjectsGrid');
    const fallbackProjectsGrid = document.getElementById('fallbackProjectsGrid');

    function showFallbackProjects() {
      liveProjectsGrid.style.display = 'none';
      fallbackProjectsGrid.style.display = 'grid';
    }

    async function loadLiveProjects() {
      try {
        const res = await fetch(`https://api.github.com/users/${encodeURIComponent(GITHUB_USERNAME)}/repos?sort=pushed&per_page=12`);
        if (!res.ok) throw new Error('status ' + res.status);

        const repos = await res.json();
        const usable = (Array.isArray(repos) ? repos : [])
          .filter(r => !r.fork && !r.archived)
          .slice(0, 4);

        if (usable.length === 0) {
          showFallbackProjects();
          return;
        }

        liveProjectsGrid.innerHTML = usable.map(r => `
          <div class="project-card">
            <div class="project-path">${escAttr(r.full_name)}</div>
            <h3>${formatRepoName(r.name)}</h3>
            <p>${r.description ? escAttr(r.description) : 'No description provided for this repo yet.'}</p>
            <div class="tech-stack">
              ${r.language ? `<span>${escAttr(r.language)}</span>` : ''}
              <span><i class="fas fa-star" style="font-size:9px;"></i> ${r.stargazers_count}</span>
              <span>updated ${timeAgo(r.pushed_at)}</span>
            </div>
            <div class="card-actions">
              <a class="btn btn-outline" href="${r.html_url}" target="_blank" rel="noopener"><i class="fab fa-github"></i> Code</a>
              ${r.homepage ? `<a class="btn btn-outline" href="${r.homepage}" target="_blank" rel="noopener"><i class="fas fa-up-right-from-square"></i> Live</a>` : ''}
            </div>
          </div>
        `).join('');
      } catch (err) {
        // GitHub API unreachable, rate-limited, or username invalid — fall back to static cards
        // rather than leaving a broken/empty section.
        showFallbackProjects();
      }
    }

    function formatRepoName(name) {
      return name.replace(/[-_]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
    }

    /* ============================================================
       SCROLL REVEAL
       ============================================================ */
    function initReveal() {
      const els = document.querySelectorAll('.reveal');
      const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });
      els.forEach(el => io.observe(el));
    }
