/**
 * Sacred Heart Girls High School Treeza Town
 * Dynamic Photo Gallery & Lightbox Controller
 * Pure Vanilla JavaScript
 */

(function () {
  'use strict';

  // State
  let allGalleryData = [];
  let currentFilteredList = [];
  let activeIndex = 0;
  let currentCategory = 'all';

  function icon(name) {
    return window.getIcon ? window.getIcon(name) : '';
  }

  // DOM Elements
  const galleryGrid = document.getElementById('galleryGrid');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const lightboxModal = document.getElementById('galleryLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxCategory = document.getElementById('lightboxCategory');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxPrevBtn = document.getElementById('lightboxPrevBtn');
  const lightboxNextBtn = document.getElementById('lightboxNextBtn');
  const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');

  // Touch Swipe Variables for Mobile Lightbox
  let touchStartX = 0;
  let touchEndX = 0;
  let touchStartY = 0;
  let touchEndY = 0;

  // Initialize
  document.addEventListener('DOMContentLoaded', () => {
    loadGalleryData();
    setupFilterListeners();
    setupLightboxEvents();
  });

  /**
   * Fetch gallery data dynamically from data/gallery.json
   */
  async function loadGalleryData() {
    try {
      if (window.SchoolData && typeof window.SchoolData.fetchJSON === 'function') {
        allGalleryData = await window.SchoolData.fetchJSON('data/gallery.json');
      } else {
        const response = await fetch('data/gallery.json');
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        allGalleryData = await response.json();
      }

      if (!Array.isArray(allGalleryData) || allGalleryData.length === 0) {
        renderEmptyState('No gallery images available at this time.');
        return;
      }

      // Update count badges on filter buttons
      updateFilterCounts(allGalleryData);

      // Render initial view
      filterGallery('all');
    } catch (err) {
      console.error('Error fetching gallery data:', err);
      renderEmptyState('Unable to load photo gallery. Please refresh or try again later.');
    }
  }

  /**
   * Compute dynamic photo counts per category
   */
  function updateFilterCounts(items) {
    const counts = {
      all: items.length,
      school: 0,
      students: 0,
      classrooms: 0,
      sports: 0,
      activities: 0,
      events: 0
    };

    items.forEach(item => {
      const cat = (item.category || '').toLowerCase();
      if (counts[cat] !== undefined) {
        counts[cat]++;
      }
    });

    filterButtons.forEach(btn => {
      const filterKey = (btn.getAttribute('data-filter') || 'all').toLowerCase();
      const countSpan = btn.querySelector('.filter-count');
      const count = counts[filterKey] !== undefined ? counts[filterKey] : 0;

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
   * Setup Category Filter button handlers
   */
  function setupFilterListeners() {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const selectedFilter = (btn.getAttribute('data-filter') || 'all').toLowerCase();
        
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        filterGallery(selectedFilter);
      });
    });
  }

  /**
   * Filter and render items
   */
  function filterGallery(categoryKey) {
    currentCategory = categoryKey.toLowerCase();

    if (currentCategory === 'all') {
      currentFilteredList = allGalleryData;
    } else {
      currentFilteredList = allGalleryData.filter(item => 
        (item.category || '').toLowerCase() === currentCategory
      );
    }

    renderGalleryItems(currentFilteredList);
  }

  /**
   * Render grid items with responsive layout, lazy loading, and hover states
   */
  function renderGalleryItems(items) {
    if (!galleryGrid) return;

    if (!items || items.length === 0) {
      renderEmptyState('No photos found in this category.');
      return;
    }

    galleryGrid.style.opacity = '0';
    galleryGrid.style.transform = 'translateY(8px)';

    setTimeout(() => {
      galleryGrid.innerHTML = items.map((item, index) => {
        const spanClass = item.span === 'tall' ? 'span-tall' : '';
        const altText = escapeHtml(item.alt || item.title || 'Sacred Heart Girls High School Photo');
        const categoryLabel = escapeHtml(item.categoryLabel || formatCategory(item.category));
        const titleText = escapeHtml(item.title || 'Campus Moment');
        const captionSnippet = escapeHtml(item.caption || '');

        return `
          <div class="gallery-item ${spanClass}" 
               data-index="${index}" 
               tabindex="0" 
               role="button" 
               aria-label="View photo: ${titleText}">
            <img src="${item.image}" 
                 alt="${altText}" 
                 loading="lazy" 
                 decoding="async">
            <div class="gallery-overlay">
              <div class="gallery-badge-row">
                <span class="gallery-category-pill">${categoryLabel}</span>
                <span class="gallery-expand-icon" title="Expand photo"><svg class="svg-icon svg-icon-stroke" viewBox="0 0 24 24" width="16" height="16" style="color: #ffffff;"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg></span>
              </div>
              <h3 class="gallery-title">${titleText}</h3>
              ${captionSnippet ? `<p class="gallery-item-caption">${captionSnippet}</p>` : ''}
            </div>
          </div>
        `;
      }).join('');

      // Attach click and keyboard listeners to items
      const itemElements = galleryGrid.querySelectorAll('.gallery-item');
      itemElements.forEach(el => {
        el.addEventListener('click', () => {
          const idx = parseInt(el.getAttribute('data-index'), 10);
          openLightbox(idx);
        });

        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            const idx = parseInt(el.getAttribute('data-index'), 10);
            openLightbox(idx);
          }
        });
      });

      galleryGrid.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
      galleryGrid.style.opacity = '1';
      galleryGrid.style.transform = 'translateY(0)';
    }, 150);
  }

  function renderEmptyState(message) {
    if (!galleryGrid) return;
    galleryGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1.5rem; background: #f8fafc; border: 1px dashed var(--color-gray-light); border-radius: var(--border-radius-lg);">
        <div class="icon-display">${icon('image')}</div>
        <h3 style="font-size: 1.25rem; color: var(--color-black); margin-bottom: 0.5rem;">${escapeHtml(message)}</h3>
        <p style="font-size: 0.95rem; color: var(--color-gray); margin-bottom: 1.25rem;">Try selecting a different filter above to browse other campus moments.</p>
        <button type="button" class="btn btn-outline btn-sm" onclick="document.querySelector('.filter-btn[data-filter=all]').click()">View All Photos</button>
      </div>
    `;
    galleryGrid.style.opacity = '1';
    galleryGrid.style.transform = 'translateY(0)';
  }

  /**
   * Lightbox Handling
   */
  function openLightbox(index) {
    if (!currentFilteredList[index]) return;
    activeIndex = index;
    updateLightboxUI();

    if (lightboxModal) {
      lightboxModal.classList.add('active');
      lightboxModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (lightboxCloseBtn) lightboxCloseBtn.focus();
    }
  }

  function closeLightbox() {
    if (lightboxModal) {
      lightboxModal.classList.remove('active');
      lightboxModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  }

  function showNext() {
    if (currentFilteredList.length === 0) return;
    activeIndex = (activeIndex + 1) % currentFilteredList.length;
    animateImageTransition();
  }

  function showPrev() {
    if (currentFilteredList.length === 0) return;
    activeIndex = (activeIndex - 1 + currentFilteredList.length) % currentFilteredList.length;
    animateImageTransition();
  }

  function animateImageTransition() {
    if (!lightboxImg) return;
    lightboxImg.style.opacity = '0';
    lightboxImg.style.transform = 'scale(0.98)';
    
    setTimeout(() => {
      updateLightboxUI();
      lightboxImg.style.opacity = '1';
      lightboxImg.style.transform = 'scale(1)';
    }, 120);
  }

  function updateLightboxUI() {
    const item = currentFilteredList[activeIndex];
    if (!item) return;

    if (lightboxImg) {
      lightboxImg.src = item.image;
      lightboxImg.alt = item.alt || item.title || 'Sacred Heart Photo Gallery';
    }

    if (lightboxTitle) {
      lightboxTitle.textContent = item.title || '';
    }

    if (lightboxCategory) {
      lightboxCategory.textContent = item.categoryLabel || formatCategory(item.category);
    }

    if (lightboxCaption) {
      lightboxCaption.textContent = item.caption || '';
      lightboxCaption.style.display = item.caption ? 'block' : 'none';
    }

    if (lightboxCounter) {
      lightboxCounter.textContent = `Photo ${activeIndex + 1} of ${currentFilteredList.length}`;
    }
  }

  /**
   * Setup Keyboard, Click, and Mobile Touch Events for Lightbox
   */
  function setupLightboxEvents() {
    // Navigation Button Clicks
    if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
    if (lightboxPrevBtn) lightboxPrevBtn.addEventListener('click', (e) => { e.stopPropagation(); showPrev(); });
    if (lightboxNextBtn) lightboxNextBtn.addEventListener('click', (e) => { e.stopPropagation(); showNext(); });

    // Close on backdrop click
    if (lightboxModal) {
      lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal || e.target.classList.contains('lightbox-main-stage')) {
          closeLightbox();
        }
      });

      // Mobile Touch Swipe Handling
      lightboxModal.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
      }, { passive: true });

      lightboxModal.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        touchEndY = e.changedTouches[0].screenY;
        handleSwipeGesture();
      }, { passive: true });
    }

    // Keyboard ESC & Arrow Navigation
    document.addEventListener('keydown', (e) => {
      if (!lightboxModal || !lightboxModal.classList.contains('active')) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        showNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showPrev();
      }
    });
  }

  function handleSwipeGesture() {
    const diffX = touchEndX - touchStartX;
    const diffY = touchEndY - touchStartY;

    // Only register horizontal swipes (prevent trigger if scrolling vertically)
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 40) {
      if (diffX < 0) {
        // Swiped Left -> Next
        showNext();
      } else {
        // Swiped Right -> Previous
        showPrev();
      }
    }
  }

  function formatCategory(cat) {
    if (!cat) return 'General';
    return cat.charAt(0).toUpperCase() + cat.slice(1);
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

})();
