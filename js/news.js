/**
 * Sacred Heart Girls High School Treeza Town
 * Dynamic News & Events Engine
 * Pure Vanilla JavaScript
 */

(function () {
  'use strict';

  // State
  let allNewsData = [];
  let allEventsData = [];
  let filteredNewsList = [];
  let currentCategory = 'all';
  let searchQuery = '';

  function icon(name) {
    return window.getIcon ? window.getIcon(name) : '';
  }

  // DOM Elements
  const featuredNewsContainer = document.getElementById('featuredNewsContainer');
  const newsGridContainer = document.getElementById('newsGridContainer');
  const upcomingEventsContainer = document.getElementById('upcomingEventsContainer');
  const announcementsContainer = document.getElementById('announcementsContainer');
  const filterButtons = document.querySelectorAll('.news-filter-btn');
  const searchInput = document.getElementById('newsSearchInput');
  const searchClearBtn = document.getElementById('newsSearchClearBtn');

  // Modal DOM Elements
  const articleModalBackdrop = document.getElementById('articleDetailModal');
  const articleModalCloseBtn = document.getElementById('articleModalCloseBtn');
  const articleModalCloseFooterBtn = document.getElementById('articleModalCloseFooterBtn');
  const articleModalBadge = document.getElementById('articleModalBadge');
  const articleModalTitle = document.getElementById('articleModalTitle');
  const articleModalMetaDate = document.getElementById('articleModalMetaDate');
  const articleModalMetaAuthor = document.getElementById('articleModalMetaAuthor');
  const articleModalMetaReadTime = document.getElementById('articleModalMetaReadTime');
  const articleModalImage = document.getElementById('articleModalImage');
  const articleModalImageWrap = document.getElementById('articleModalImageWrap');
  const articleModalContent = document.getElementById('articleModalContent');
  const articleModalTags = document.getElementById('articleModalTags');

  // Initialize
  document.addEventListener('DOMContentLoaded', () => {
    initNewsPage();
    setupEventListeners();
  });

  /**
   * Main Initialization
   */
  async function initNewsPage() {
    try {
      // Fetch news.json and events.json concurrently
      const [newsResponse, eventsResponse] = await Promise.all([
        fetchData('data/news.json'),
        fetchData('data/events.json')
      ]);

      allNewsData = Array.isArray(newsResponse) ? newsResponse : [];
      allEventsData = Array.isArray(eventsResponse) ? eventsResponse : [];

      // Render Featured News
      renderFeaturedNews(allNewsData);

      // Update Filter counts
      updateCategoryCounts(allNewsData);

      // Render Initial News Grid
      filterAndRenderNews();

      // Render Upcoming Events
      renderUpcomingEvents(allEventsData, allNewsData);

      // Render School Announcements
      renderSchoolAnnouncements(allNewsData);

    } catch (err) {
      console.error('Error loading news and events data:', err);
      showErrorMessage();
    }
  }

  /**
   * Safe Data Fetcher
   */
  async function fetchData(url) {
    if (window.SchoolData && typeof window.SchoolData.fetchJSON === 'function') {
      return await window.SchoolData.fetchJSON(url);
    }
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  }

  /**
   * Render Featured News Section (Top 2 featured items)
   */
  function renderFeaturedNews(newsList) {
    if (!featuredNewsContainer) return;

    const featuredItems = newsList.filter(item => item.featured === true);
    if (featuredItems.length === 0) {
      // fallback to first 2 items
      featuredItems.push(...newsList.slice(0, 2));
    }

    const mainItem = featuredItems[0];
    const secondaryItem = featuredItems[1] || newsList[1];

    if (!mainItem) {
      featuredNewsContainer.innerHTML = '';
      return;
    }

    const mainBadgeClass = getBadgeClass(mainItem.category);
    const secondaryBadgeClass = secondaryItem ? getBadgeClass(secondaryItem.category) : '';

    featuredNewsContainer.innerHTML = `
      <div class="featured-news-grid">
        <!-- Main Featured Headline Card -->
        <article class="featured-main-card" id="featuredMainCard" tabindex="0">
          <div class="featured-main-thumb">
            <img src="${escapeHtml(mainItem.image)}" alt="${escapeHtml(mainItem.alt || mainItem.title)}" loading="eager">
            <div class="featured-badge-overlay">
              <span class="featured-badge-pill icon-inline">${icon('star')} Featured Story</span>
              <span class="badge ${mainBadgeClass}">${escapeHtml(mainItem.categoryLabel || mainItem.category)}</span>
            </div>
          </div>
          <div class="featured-main-body">
            <div class="featured-meta-row">
              <span class="icon-inline">${icon('calendar')} ${escapeHtml(mainItem.date)}</span>
              <span>•</span>
              <span class="icon-inline">${icon('clock')} ${escapeHtml(mainItem.readTime || '3 min read')}</span>
              <span>•</span>
              <span class="icon-inline">${icon('pen')} ${escapeHtml(mainItem.author || 'School Administration')}</span>
            </div>
            <h2 class="featured-main-title">${escapeHtml(mainItem.title)}</h2>
            <p class="featured-main-summary">${escapeHtml(mainItem.summary)}</p>
            <div style="margin-top: auto;">
              <button type="button" class="btn btn-primary btn-sm open-article-btn" data-article-id="${escapeHtml(mainItem.id)}">
                Read Full Story &rarr;
              </button>
            </div>
          </div>
        </article>

        <!-- Secondary Featured Headline Card -->
        ${secondaryItem ? `
        <article class="featured-secondary-card" id="featuredSecondaryCard" tabindex="0">
          <div class="featured-secondary-thumb">
            <img src="${escapeHtml(secondaryItem.image)}" alt="${escapeHtml(secondaryItem.alt || secondaryItem.title)}" loading="lazy">
            <div class="featured-badge-overlay">
              <span class="badge ${secondaryBadgeClass}">${escapeHtml(secondaryItem.categoryLabel || secondaryItem.category)}</span>
            </div>
          </div>
          <div class="featured-secondary-body">
            <div class="featured-meta-row">
              <span class="icon-inline">${icon('calendar')} ${escapeHtml(secondaryItem.date)}</span>
              <span>•</span>
              <span class="icon-inline">${icon('clock')} ${escapeHtml(secondaryItem.readTime || '2 min read')}</span>
            </div>
            <h3 style="font-size: 1.28rem; line-height: 1.35; margin-bottom: 0.65rem; color: var(--color-black);">
              ${escapeHtml(secondaryItem.title)}
            </h3>
            <p style="font-size: 0.93rem; color: var(--color-gray-dark); line-height: 1.6; margin-bottom: 1.25rem; flex: 1;">
              ${escapeHtml(secondaryItem.summary)}
            </p>
            <div style="margin-top: auto;">
              <button type="button" class="btn btn-outline btn-sm open-article-btn" data-article-id="${escapeHtml(secondaryItem.id)}">
                Read Details &rarr;
              </button>
            </div>
          </div>
        </article>
        ` : ''}
      </div>
    `;

    // Attach click triggers on featured buttons
    attachArticleButtonListeners(featuredNewsContainer);
  }

  /**
   * Update category badge counts for filter buttons
   */
  function updateCategoryCounts(items) {
    const counts = {
      all: items.length,
      news: 0,
      events: 0,
      announcements: 0,
      achievements: 0
    };

    items.forEach(item => {
      const cat = (item.category || '').toLowerCase();
      if (counts[cat] !== undefined) {
        counts[cat]++;
      }
    });

    filterButtons.forEach(btn => {
      const key = (btn.getAttribute('data-filter') || 'all').toLowerCase();
      const count = counts[key] !== undefined ? counts[key] : 0;
      let countSpan = btn.querySelector('.filter-count');
      if (countSpan) {
        countSpan.textContent = count;
      } else {
        const badge = document.createElement('span');
        badge.className = 'filter-count';
        badge.textContent = count;
        btn.appendChild(badge);
      }
    });
  }

  /**
   * Filter and Render News Grid
   */
  function filterAndRenderNews() {
    if (!newsGridContainer) return;

    filteredNewsList = allNewsData.filter(item => {
      // Category check
      const itemCat = (item.category || '').toLowerCase();
      const matchesCategory = currentCategory === 'all' || itemCat === currentCategory;

      // Search query check
      if (!matchesCategory) return false;

      if (!searchQuery) return true;

      const titleMatch = (item.title || '').toLowerCase().includes(searchQuery);
      const summaryMatch = (item.summary || '').toLowerCase().includes(searchQuery);
      const authorMatch = (item.author || '').toLowerCase().includes(searchQuery);
      const tagMatch = Array.isArray(item.tags) && item.tags.some(t => t.toLowerCase().includes(searchQuery));

      return titleMatch || summaryMatch || authorMatch || tagMatch;
    });

    renderNewsCards(filteredNewsList);
  }

  /**
   * Render News Cards to Grid
   */
  function renderNewsCards(items) {
    if (!newsGridContainer) return;

    if (items.length === 0) {
      newsGridContainer.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3.5rem 1.5rem; background: #f8fafc; border: 1px dashed var(--color-gray-light); border-radius: var(--border-radius-lg);">
          <div class="icon-display">${icon('newspaper')}</div>
          <h3 style="font-size: 1.25rem; color: var(--color-black); margin-bottom: 0.5rem;">No news articles found</h3>
          <p style="font-size: 0.95rem; color: var(--color-gray); margin-bottom: 1.25rem;">
            ${searchQuery ? `No articles matching "${escapeHtml(searchQuery)}".` : 'Try selecting another category tab above.'}
          </p>
          <button type="button" class="btn btn-outline btn-sm" id="resetNewsFilterBtn">Reset Filters</button>
        </div>
      `;

      document.getElementById('resetNewsFilterBtn')?.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        searchQuery = '';
        currentCategory = 'all';
        filterButtons.forEach(b => b.classList.toggle('active', b.getAttribute('data-filter') === 'all'));
        filterAndRenderNews();
      });
      return;
    }

    newsGridContainer.innerHTML = items.map(item => {
      const badgeClass = getBadgeClass(item.category);
      const catLabel = escapeHtml(item.categoryLabel || item.category);

      return `
        <article class="news-card-item" data-id="${escapeHtml(item.id)}">
          <div class="news-card-thumb-wrap">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.alt || item.title)}" loading="lazy">
            <div class="news-card-badge-container">
              <span class="badge ${badgeClass}">${catLabel}</span>
            </div>
          </div>
          <div class="news-card-content">
            <div class="news-card-meta">
              <span class="icon-inline">${icon('calendar')} ${escapeHtml(item.date)}</span>
              <span class="icon-inline">${icon('clock')} ${escapeHtml(item.readTime || '3 min')}</span>
            </div>
            <h3 class="news-card-title">${escapeHtml(item.title)}</h3>
            <p class="news-card-summary">${escapeHtml(item.summary)}</p>
            <div class="news-card-footer">
              <span class="icon-inline" style="font-size: 0.8rem; color: var(--color-gray);">${icon('pen')} ${escapeHtml(item.author || 'School Staff')}</span>
              <button type="button" class="news-read-btn open-article-btn" data-article-id="${escapeHtml(item.id)}">
                Read More &rarr;
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    attachArticleButtonListeners(newsGridContainer);
  }

  /**
   * Render Upcoming Events Section
   */
  function renderUpcomingEvents(eventsList, newsList) {
    if (!upcomingEventsContainer) return;

    // Combine standard events with any news item categorized under "Events"
    const combinedEvents = [...eventsList];

    // If eventsList is empty, generate from news
    if (combinedEvents.length === 0) {
      const newsEvents = newsList.filter(n => (n.category || '').toLowerCase() === 'events');
      newsEvents.forEach(ne => {
        combinedEvents.push({
          id: ne.id,
          title: ne.title,
          category: 'Campus Event',
          date: ne.date,
          time: '9:00 AM - 1:00 PM',
          venue: 'School Quadrangle & Auditorium',
          audience: 'Parents, Students & Faculty',
          description: ne.summary
        });
      });
    }

    if (combinedEvents.length === 0) {
      upcomingEventsContainer.innerHTML = `
        <div style="text-align: center; padding: 2.5rem; color: var(--color-gray);">
          <p>No upcoming events scheduled at this moment. Check back soon!</p>
        </div>
      `;
      return;
    }

    upcomingEventsContainer.innerHTML = combinedEvents.map(event => {
      const parsedDate = parseDateString(event.date);

      return `
        <div class="event-item-card" data-event-id="${escapeHtml(event.id || '')}">
          <!-- Date Box -->
          <div class="event-date-box">
            <span class="event-date-month">${escapeHtml(parsedDate.month)}</span>
            <span class="event-date-day">${escapeHtml(parsedDate.day)}</span>
            <span class="event-date-year">${escapeHtml(parsedDate.year)}</span>
          </div>

          <!-- Main Details -->
          <div class="event-main-details">
            <div style="display: flex; align-items: center; gap: 0.6rem; flex-wrap: wrap;">
              <span class="badge badge-category-events">${escapeHtml(event.category || 'Event')}</span>
              ${event.status ? `<span class="status-pill"><span class="status-dot" aria-hidden="true"></span>${escapeHtml(event.status)}</span>` : ''}
            </div>
            <h3 class="event-item-title">${escapeHtml(event.title)}</h3>
            <p class="event-item-desc">${escapeHtml(event.description)}</p>
            <div class="event-meta-badges">
              <span class="event-meta-item">${icon('clock')} <strong>Time:</strong> ${escapeHtml(event.time || 'TBA')}</span>
              <span class="event-meta-item">${icon('location')} <strong>Venue:</strong> ${escapeHtml(event.venue || 'Main Campus')}</span>
              <span class="event-meta-item">${icon('users')} <strong>For:</strong> ${escapeHtml(event.audience || 'All Community')}</span>
            </div>
          </div>

          <!-- Action Col -->
          <div class="event-action-col">
            <button type="button" class="btn btn-outline btn-sm event-detail-trigger" data-title="${escapeHtml(event.title)}" data-desc="${escapeHtml(event.description)}" data-date="${escapeHtml(event.date)}" data-time="${escapeHtml(event.time || '')}" data-venue="${escapeHtml(event.venue || '')}" data-audience="${escapeHtml(event.audience || '')}">
              Event Details &rarr;
            </button>
          </div>
        </div>
      `;
    }).join('');

    // Attach click handlers to event detail triggers
    upcomingEventsContainer.querySelectorAll('.event-detail-trigger').forEach(btn => {
      btn.addEventListener('click', () => {
        const title = btn.getAttribute('data-title');
        const desc = btn.getAttribute('data-desc');
        const date = btn.getAttribute('data-date');
        const time = btn.getAttribute('data-time');
        const venue = btn.getAttribute('data-venue');
        const audience = btn.getAttribute('data-audience');

        openCustomDetailModal({
          title: title,
          category: 'Upcoming Event',
          categoryLabel: 'Event Details',
          date: date,
          author: 'Campus Events Directorate',
          readTime: 'Event Schedule',
          image: 'assets/images/gallery/campus-2.jpg',
          content: `
            <p style="font-size: 1.08rem; font-weight: 500; margin-bottom: 1.25rem;">${escapeHtml(desc)}</p>
            <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 1.25rem; margin-bottom: 1.5rem;">
              <h4 style="margin-top: 0; color: var(--color-dark-green);">Schedule & Venue Guidelines</h4>
              <ul style="margin-bottom: 0;">
                <li>${icon('calendar')} <strong>Scheduled Date:</strong> ${escapeHtml(date)}</li>
                <li>${icon('clock')} <strong>Timings:</strong> ${escapeHtml(time)}</li>
                <li>${icon('location')} <strong>Location:</strong> ${escapeHtml(venue)}</li>
                <li>${icon('users')} <strong>Target Audience:</strong> ${escapeHtml(audience)}</li>
              </ul>
            </div>
            <p>For inquiries regarding event entry, guest passes, or schedule alterations, please contact the administrative desk at <a href="mailto:info@sacredhearttreezatown.edu.pk">info@sacredhearttreezatown.edu.pk</a> or visit our administrative office.</p>
          `,
          tags: ["Event", "Campus Calendar", "Community", "Sacred Heart"]
        });
      });
    });
  }

  /**
   * Render School Announcements Section (Notice Board)
   */
  function renderSchoolAnnouncements(newsList) {
    if (!announcementsContainer) return;

    const announcements = newsList.filter(item => 
      (item.category || '').toLowerCase() === 'announcements' || (item.category || '').toLowerCase() === 'admissions'
    );

    if (announcements.length === 0) {
      announcementsContainer.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 2rem; color: var(--color-gray);">
          <p>No administrative notices at this moment.</p>
        </div>
      `;
      return;
    }

    announcementsContainer.innerHTML = announcements.map((item, idx) => {
      return `
        <div class="announcement-card-item">
          <div class="announcement-header">
            <span class="badge badge-category-announcements">Notice #${100 + idx + 1}</span>
            <span class="icon-inline" style="font-size: 0.82rem; color: var(--color-gray);">${icon('calendar')} ${escapeHtml(item.date)}</span>
          </div>
          <h3 class="announcement-title">${escapeHtml(item.title)}</h3>
          <p class="announcement-summary">${escapeHtml(item.summary)}</p>
          <div class="announcement-footer">
            <span class="icon-inline">${icon('building')} ${escapeHtml(item.author || 'Office of the Principal')}</span>
            <button type="button" class="btn btn-primary btn-sm open-article-btn" data-article-id="${escapeHtml(item.id)}" style="padding: 0.35rem 0.85rem; font-size: 0.82rem;">
              Read Notice &rarr;
            </button>
          </div>
        </div>
      `;
    }).join('');

    attachArticleButtonListeners(announcementsContainer);
  }

  /**
   * Setup Category Filter, Search, and Modal Listeners
   */
  function setupEventListeners() {
    // Category Filter Buttons
    filterButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const selected = (btn.getAttribute('data-filter') || 'all').toLowerCase();
        
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        currentCategory = selected;
        filterAndRenderNews();
      });
    });

    // Search Input
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = (e.target.value || '').toLowerCase().trim();
        if (searchClearBtn) {
          searchClearBtn.style.display = searchQuery ? 'block' : 'none';
        }
        filterAndRenderNews();
      });
    }

    // Search Clear Button
    if (searchClearBtn) {
      searchClearBtn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        searchQuery = '';
        searchClearBtn.style.display = 'none';
        filterAndRenderNews();
        if (searchInput) searchInput.focus();
      });
    }

    // Modal Close Events
    if (articleModalCloseBtn) {
      articleModalCloseBtn.addEventListener('click', closeArticleModal);
    }
    if (articleModalCloseFooterBtn) {
      articleModalCloseFooterBtn.addEventListener('click', closeArticleModal);
    }

    // Click backdrop to close
    if (articleModalBackdrop) {
      articleModalBackdrop.addEventListener('click', (e) => {
        if (e.target === articleModalBackdrop) {
          closeArticleModal();
        }
      });
    }

    // Keyboard ESC to close modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && articleModalBackdrop && articleModalBackdrop.classList.contains('active')) {
        closeArticleModal();
      }
    });
  }

  /**
   * Helper: Attach click triggers to all article buttons in a container
   */
  function attachArticleButtonListeners(container) {
    if (!container) return;
    const buttons = container.querySelectorAll('.open-article-btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-article-id');
        const article = allNewsData.find(item => item.id === id);
        if (article) {
          openArticleModal(article);
        }
      });
    });
  }

  /**
   * Open Article Detail Modal
   */
  function openArticleModal(article) {
    if (!articleModalBackdrop) return;

    const catBadgeClass = getBadgeClass(article.category);
    const catLabel = article.categoryLabel || article.category || 'News';

    if (articleModalBadge) {
      articleModalBadge.className = `badge ${catBadgeClass}`;
      articleModalBadge.textContent = catLabel;
    }

    if (articleModalTitle) {
      articleModalTitle.textContent = article.title || '';
    }

    if (articleModalMetaDate) {
      articleModalMetaDate.classList.add('icon-inline');
      articleModalMetaDate.innerHTML = `${icon('calendar')} <strong>Published:</strong> ${escapeHtml(article.date || '')}`;
    }

    if (articleModalMetaAuthor) {
      articleModalMetaAuthor.classList.add('icon-inline');
      articleModalMetaAuthor.innerHTML = `${icon('pen')} <strong>Issued by:</strong> ${escapeHtml(article.author || 'School Administration')}`;
    }

    if (articleModalMetaReadTime) {
      articleModalMetaReadTime.classList.add('icon-inline');
      articleModalMetaReadTime.innerHTML = `${icon('clock')} ${escapeHtml(article.readTime || '3 min read')}`;
    }

    if (articleModalImage && article.image) {
      articleModalImage.src = article.image;
      articleModalImage.alt = article.alt || article.title || 'Sacred Heart News';
      if (articleModalImageWrap) articleModalImageWrap.style.display = 'block';
    } else if (articleModalImageWrap) {
      articleModalImageWrap.style.display = 'none';
    }

    if (articleModalContent) {
      articleModalContent.innerHTML = article.content || `<p>${escapeHtml(article.summary || '')}</p>`;
    }

    if (articleModalTags) {
      if (Array.isArray(article.tags) && article.tags.length > 0) {
        articleModalTags.style.display = 'flex';
        articleModalTags.innerHTML = `
          <span style="font-size: 0.8rem; font-weight: 700; color: var(--color-gray-dark); margin-right: 0.5rem; align-self: center;">Tags:</span>
          ${article.tags.map(t => `<span class="article-tag-pill">#${escapeHtml(t)}</span>`).join('')}
        `;
      } else {
        articleModalTags.style.display = 'none';
      }
    }

    articleModalBackdrop.classList.add('active');
    articleModalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (articleModalCloseBtn) articleModalCloseBtn.focus();
  }

  /**
   * Open Custom Detail Modal (for custom events or notices)
   */
  function openCustomDetailModal(data) {
    openArticleModal(data);
  }

  /**
   * Close Article Detail Modal
   */
  function closeArticleModal() {
    if (!articleModalBackdrop) return;
    articleModalBackdrop.classList.remove('active');
    articleModalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  /**
   * Helper: Match Category to CSS Badge Class
   */
  function getBadgeClass(category) {
    const cat = (category || '').toLowerCase();
    if (cat.includes('achievement')) return 'badge-category-achievements';
    if (cat.includes('announcement') || cat.includes('admission')) return 'badge-category-announcements';
    if (cat.includes('event')) return 'badge-category-events';
    return 'badge-category-news';
  }

  /**
   * Helper: Parse Date string into Month, Day, Year
   */
  function parseDateString(dateStr) {
    if (!dateStr) return { month: 'SEPT', day: '15', year: '2026' };
    const parts = dateStr.replace(',', '').split(' ');
    if (parts.length >= 3) {
      return {
        month: parts[0].substring(0, 3).toUpperCase(),
        day: parts[1],
        year: parts[2]
      };
    }
    return { month: 'EVENT', day: '01', year: '2026' };
  }

  /**
   * Error message fallback
   */
  function showErrorMessage() {
    if (newsGridContainer) {
      newsGridContainer.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--color-primary-red);">
          <p>Unable to load news updates at this time. Please refresh the page or try again later.</p>
        </div>
      `;
    }
  }

  /**
   * HTML escape helper
   */
  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

})();
