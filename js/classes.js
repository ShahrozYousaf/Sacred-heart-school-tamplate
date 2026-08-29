/**
 * Sacred Heart Girls High School Treeza Town
 * Dynamic Classes Loader & Filter Engine
 */

document.addEventListener('DOMContentLoaded', async () => {
  const classesContainer = document.getElementById('classesContainer');
  const filterButtons = document.querySelectorAll('.class-filter-btn');
  const countIndicator = document.getElementById('classesCountIndicator');
  const modalOverlay = document.getElementById('classModalOverlay');
  const modalCloseBtn = document.getElementById('classModalCloseBtn');
  const modalTitle = document.getElementById('modalClassTitle');
  const modalLevel = document.getElementById('modalClassLevel');
  const modalAge = document.getElementById('modalClassAge');
  const modalTimings = document.getElementById('modalClassTimings');
  const modalSeats = document.getElementById('modalClassSeats');
  const modalDesc = document.getElementById('modalClassDesc');
  const modalSubjectsList = document.getElementById('modalSubjectsList');
  const modalHighlightsList = document.getElementById('modalHighlightsList');
  const modalApplyBtn = document.getElementById('modalApplyBtn');

  if (!classesContainer) return;

  let allClasses = [];
  let currentFilter = 'all';

  // Check URL hash for initial filter (e.g. #primary, #middle, #secondary)
  const hash = window.location.hash.toLowerCase().replace('#', '');
  if (['primary', 'middle', 'secondary'].includes(hash)) {
    currentFilter = hash;
  }

  // Load Classes data from data/classes.json via SchoolData or direct fetch
  try {
    if (window.SchoolData && typeof window.SchoolData.fetchJSON === 'function') {
      allClasses = await window.SchoolData.fetchJSON('data/classes.json');
    } else {
      const response = await fetch('data/classes.json');
      allClasses = await response.json();
    }
  } catch (error) {
    console.error('Error fetching classes:', error);
    allClasses = [];
  }

  // Update active state on filter buttons
  function updateFilterButtons(filter) {
    filterButtons.forEach(btn => {
      const btnFilter = btn.getAttribute('data-filter');
      if (btnFilter === filter) {
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
      } else {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      }
    });
  }

  // Render class cards
  function renderClasses(filter) {
    currentFilter = filter;
    updateFilterButtons(filter);

    const filtered = filter === 'all' 
      ? allClasses 
      : allClasses.filter(c => (c.category || '').toLowerCase() === filter.toLowerCase() || (c.level || '').toLowerCase().includes(filter.toLowerCase()));

    // Update count indicator
    if (countIndicator) {
      countIndicator.innerHTML = `Showing <strong>${filtered.length}</strong> of ${allClasses.length} classes`;
    }

    if (filtered.length === 0) {
      classesContainer.innerHTML = `
        <div class="classes-empty-state">
          <div style="margin-bottom: 0.75rem;"><svg class="svg-icon svg-icon-stroke" viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg></div>
          <h3>No classes found</h3>
          <p>No class records match the selected filter at this moment.</p>
        </div>
      `;
      return;
    }

    classesContainer.innerHTML = filtered.map(item => {
      const category = (item.category || item.level || 'primary').toLowerCase();
      const subjects = item.subjects || item.coreSubjects || [];
      const subjectsPills = subjects.slice(0, 4).map(sub => `<span class="dyn-class-subject-pill">${sub}</span>`).join('');
      const moreCount = subjects.length > 4 ? `<span class="dyn-class-subject-pill" style="background: rgba(8, 120, 63, 0.08); color: var(--color-green); font-weight: 600;">+${subjects.length - 4} more</span>` : '';

      return `
        <div class="dyn-class-card will-reveal is-revealed" data-category="${category}" id="card-${item.id}">
          <div class="dyn-class-top">
            <span class="dyn-class-level-badge">${item.level || 'Primary Level'}</span>
            <span class="dyn-class-seats"><svg class="svg-icon svg-icon-stroke" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" style="display:inline-block; vertical-align: -1px;"><path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"></path><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"></path><path d="M5 18v3"></path><path d="M19 18v3"></path></svg> ${item.seatsAvailable || 60} Seats</span>
          </div>

          <h3 class="dyn-class-title">${item.name}</h3>
          <div class="dyn-class-age">
            <span style="display:inline-flex; align-items:center; gap:4px;"><svg class="svg-icon svg-icon-stroke" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg> Age/Level: <strong>${item.ageRange || 'School Level'}</strong></span>
          </div>

          <p class="dyn-class-desc">${item.description}</p>

          <div class="dyn-class-subjects-box">
            <div class="dyn-class-subjects-label">Key Subjects:</div>
            <div class="dyn-class-subjects-list">
              ${subjectsPills}
              ${moreCount}
            </div>
          </div>

          <div class="dyn-class-card-footer">
            <button type="button" class="btn btn-outline btn-sm btn-view-details" data-id="${item.id}" aria-label="View details for ${item.name}">
              View Details &rarr;
            </button>
            <a href="admission-form.html" class="btn btn-primary btn-sm" aria-label="Apply for ${item.name}">
              Apply Now
            </a>
          </div>
        </div>
      `;
    }).join('');

    // Attach View Details Click Listeners
    const detailButtons = classesContainer.querySelectorAll('.btn-view-details');
    detailButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const classId = btn.getAttribute('data-id');
        openClassModal(classId);
      });
    });
  }

  // Open Modal Details
  function openClassModal(classId) {
    const item = allClasses.find(c => c.id === classId);
    if (!item || !modalOverlay) return;

    if (modalTitle) modalTitle.textContent = item.name;
    if (modalLevel) modalLevel.textContent = `${item.level} Wing • Sacred Heart Girls High School`;
    if (modalAge) modalAge.textContent = item.ageRange || 'Standard';
    if (modalTimings) modalTimings.textContent = item.timings || '7:45 AM - 1:45 PM';
    if (modalSeats) modalSeats.textContent = `${item.seatsAvailable || 60} Total Seats`;
    if (modalDesc) modalDesc.textContent = item.description;

    // Subjects list
    const subjects = item.subjects || item.coreSubjects || [];
    if (modalSubjectsList) {
      modalSubjectsList.innerHTML = subjects.map(s => `
        <li style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.92rem; color: var(--color-gray-dark); margin-bottom: 0.4rem;">
          <span style="color: var(--color-green); display:inline-flex; align-items:center;"><svg class="svg-icon svg-icon-stroke" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg></span> ${s}
        </li>
      `).join('');
    }

    // Highlights list
    const highlights = item.highlights || [
      'Dedicated subject specialist mentoring',
      'Regular continuous assessment tests',
      'Modern multimedia-assisted learning'
    ];
    if (modalHighlightsList) {
      modalHighlightsList.innerHTML = highlights.map(h => `
        <li style="display: flex; align-items: flex-start; gap: 0.5rem; font-size: 0.92rem; color: var(--color-gray-dark); margin-bottom: 0.4rem;">
          <span style="color: var(--color-gold); display:inline-flex; align-items:center; margin-top:2px;"><svg class="svg-icon" viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg></span> ${h}
        </li>
      `).join('');
    }

    if (modalApplyBtn) {
      modalApplyBtn.href = `admission-form.html`;
    }

    modalOverlay.classList.add('is-active');
    document.body.style.overflow = 'hidden';
  }

  // Close Modal
  function closeClassModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('is-active');
    document.body.style.overflow = '';
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeClassModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        closeClassModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('is-active')) {
      closeClassModal();
    }
  });

  // Filter Button Listeners
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      window.location.hash = filter === 'all' ? '' : filter;
      renderClasses(filter);
    });
  });

  // Handle Hash Changes
  window.addEventListener('hashchange', () => {
    const newHash = window.location.hash.toLowerCase().replace('#', '');
    if (['all', 'primary', 'middle', 'secondary'].includes(newHash)) {
      renderClasses(newHash);
    } else if (!newHash) {
      renderClasses('all');
    }
  });

  // Initial render
  renderClasses(currentFilter);
});
