/**
 * SAcred Heart Girls High School Treeza Town
 * Main Shared Utilities
 */

document.addEventListener('DOMContentLoaded', () => {
  // Update copyright year
  const yearSpans = document.querySelectorAll('.current-year');
  const currentYear = new Date().getFullYear();
  yearSpans.forEach(span => {
    span.textContent = currentYear;
  });

  // Animated counters on intersection
  const statNumbers = document.querySelectorAll('.stat-counter, .stat-number');
  if (statNumbers.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-target') || el.textContent.replace(/\D/g, ''), 10);
          let suffix = el.getAttribute('data-suffix') || '';
          const prefix = el.getAttribute('data-prefix') || '';
          
          if (!suffix) {
            if (el.textContent.includes('%')) suffix = '%';
            else if (el.textContent.includes('+')) suffix = '+';
          }
          
          if (!isNaN(target)) {
            let start = 0;
            const duration = 1200;
            const stepTime = 20;
            const totalSteps = duration / stepTime;
            const increment = target / totalSteps;

            const timer = setInterval(() => {
              start += increment;
              if (start >= target) {
                el.textContent = `${prefix}${target.toLocaleString()}${suffix}`;
                clearInterval(timer);
              } else {
                el.textContent = `${prefix}${Math.floor(start).toLocaleString()}${suffix}`;
              }
            }, stepTime);
          }
          obs.unobserve(el);
        }
      });
    }, { threshold: 0.2 });

    statNumbers.forEach(stat => observer.observe(stat));
  }

  // Subtle Scroll Reveal Observer
  const revealElements = document.querySelectorAll('.advantage-card, .dev-step-card, .confidence-card, .facility-card, .teacher-card, .academic-level-card, .curriculum-subject-card, .assessment-item-card, .support-feature-card, .academic-stat-card, .reveal-on-scroll');
  if (revealElements.length > 0 && 'IntersectionObserver' in window) {
    const scrollObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => {
      el.classList.add('will-reveal');
      scrollObserver.observe(el);
    });
  }

  // Dynamic news loader for home page if container exists
  const homeNewsContainer = document.getElementById('homeNewsContainer');
  if (homeNewsContainer) {
    fetch('data/news.json')
      .then(res => res.json())
      .then(newsList => {
        if (Array.isArray(newsList) && newsList.length > 0) {
          const top3 = newsList.slice(0, 3);
          homeNewsContainer.innerHTML = top3.map(item => `
            <article class="image-card" id="${item.id}">
              <div class="image-card-thumb">
                <img src="${item.image}" alt="${item.title}" loading="lazy">
              </div>
              <div class="image-card-body">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem;">
                  <span class="badge ${item.category.includes('Academic') ? 'badge-red' : item.category.includes('Admissions') ? 'badge-green' : 'badge-gold'}">${item.category}</span>
                  <span style="font-size: 0.8rem; color: var(--color-gray);">${item.date}</span>
                </div>
                <h3 style="font-size: 1.18rem; margin-bottom: 0.65rem; line-height: 1.35;">${item.title}</h3>
                <p style="color: var(--color-gray-dark); font-size: 0.92rem; line-height: 1.55; margin-bottom: 1.25rem; flex: 1;">${item.summary}</p>
                <a href="news.html" class="card-link">Read Full Announcement &rarr;</a>
              </div>
            </article>
          `).join('');
        }
      })
      .catch(err => {
        console.info('Using static pre-rendered news cards:', err);
      });
  }
  // Dynamic Latest Notice Controller driven by update.json
  const initLatestNotice = async () => {
    let noticeContainer = document.getElementById('noticeTicker');
    const currentPage = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    const isHomePage = currentPage === 'index.html';

    if (!isHomePage) {
      if (noticeContainer) {
        noticeContainer.remove();
      }
      return;
    }

    try {
      let response = null;
      try {
        response = await fetch('data/update.json?v=' + Date.now());
        if (!response.ok) {
          response = await fetch('update.json?v=' + Date.now());
        }
      } catch (e) {
        try {
          response = await fetch('update.json?v=' + Date.now());
        } catch (err) {
          // ignore
        }
      }

      let noticeData = null;
      if (response && response.ok) {
        noticeData = await response.json();
      }

      // Check if user dismissed notice in this session
      const isDismissed = sessionStorage.getItem('sh_notice_dismissed') === 'true';

      if (!noticeData || noticeData.isOpen === false || isDismissed) {
        if (noticeContainer) {
          noticeContainer.style.display = 'none';
        }
        return;
      }

      // If noticeContainer doesn't exist on this page, create one under header or topbar
      if (!noticeContainer) {
        noticeContainer = document.createElement('div');
        noticeContainer.className = 'notice-ticker';
        noticeContainer.id = 'noticeTicker';
        noticeContainer.setAttribute('role', 'region');
        noticeContainer.setAttribute('aria-label', 'Latest Notices');

        const topbar = document.getElementById('topbar');
        const header = document.getElementById('siteHeader');
        if (header && header.parentNode) {
          header.parentNode.insertBefore(noticeContainer, header.nextSibling);
        } else if (topbar && topbar.parentNode) {
          topbar.parentNode.insertBefore(noticeContainer, topbar.nextSibling);
        } else {
          document.body.insertBefore(noticeContainer, document.body.firstChild);
        }
      }

      noticeContainer.style.display = 'block';
      const speakerSvg = `<svg class="svg-icon svg-icon-stroke" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align: middle; margin-right: 0.35rem;" aria-hidden="true"><path d="M3 11l18-5v12L3 13v-2z"></path><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"></path></svg>`;
      const closeSvg = `<svg class="svg-icon svg-icon-stroke" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;

      const badgeText = noticeData.badge || 'Latest Notice';
      const msgText = noticeData.message || 'Admissions open for session 2026-2027.';
      const linkHtml = (noticeData.linkUrl && noticeData.linkText) 
        ? ` <a href="${noticeData.linkUrl}" style="color: var(--color-gold); font-weight: 700; text-decoration: underline; margin-left: 0.4rem;">${noticeData.linkText} &rarr;</a>`
        : '';

      const allowClose = noticeData.allowClose !== false;

      noticeContainer.innerHTML = `
        <div class="container ticker-wrapper">
          <span class="ticker-label">${badgeText}</span>
          <div class="ticker-content">
            <div class="ticker-text">
              ${speakerSvg} ${msgText}${linkHtml}
            </div>
          </div>
          ${allowClose ? `
            <button type="button" class="notice-ticker-close" id="dismissNoticeBtn" title="Dismiss Notice" aria-label="Close Notice">
              ${closeSvg}
            </button>
          ` : ''}
        </div>
      `;

      if (allowClose) {
        const dismissBtn = document.getElementById('dismissNoticeBtn');
        if (dismissBtn) {
          dismissBtn.addEventListener('click', () => {
            noticeContainer.style.display = 'none';
            sessionStorage.setItem('sh_notice_dismissed', 'true');
          });
        }
      }

    } catch (err) {
      console.warn('Notice loading note:', err);
    }
  };

  initLatestNotice();
});

// Global Toast Notification Helper with SVGs
window.showToast = function(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type === 'error' ? 'toast-error' : ''}`;
  
  const iconSvg = type === 'error' 
    ? `<svg class="svg-icon svg-icon-stroke" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`
    : `<svg class="svg-icon svg-icon-stroke" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
  
  toast.innerHTML = `<span style="display:inline-flex; align-items:center;">${iconSvg}</span> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
};
