/**
 * Sacred Heart Girls High School Treeza Town
 * Admissions Page Interactive Scripts (Accordion & Helpers)
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Interactive FAQ Accordion
  const accordionItems = document.querySelectorAll('.accordion-item');

  accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');
    if (!header) return;

    header.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all accordion items for clean single-expanded presentation
      accordionItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        const otherHeader = otherItem.querySelector('.accordion-header');
        const otherBody = otherItem.querySelector('.accordion-body');
        if (otherHeader) otherHeader.setAttribute('aria-expanded', 'false');
        if (otherBody) otherBody.style.display = 'none';
      });

      // Toggle clicked item
      if (!isActive) {
        item.classList.add('active');
        header.setAttribute('aria-expanded', 'true');
        const body = item.querySelector('.accordion-body');
        if (body) body.style.display = 'block';
      }
    });
  });

  // Open first accordion item by default
  if (accordionItems.length > 0) {
    const firstItem = accordionItems[0];
    firstItem.classList.add('active');
    const firstHeader = firstItem.querySelector('.accordion-header');
    const firstBody = firstItem.querySelector('.accordion-body');
    if (firstHeader) firstHeader.setAttribute('aria-expanded', 'true');
    if (firstBody) firstBody.style.display = 'block';
  }

  // 2. Interactive Document Checklist counter & feedback
  const docCheckboxes = document.querySelectorAll('.doc-interactive-checkbox');
  const docProgressText = document.getElementById('docProgressText');
  const docProgressBar = document.getElementById('docProgressBar');

  function updateDocProgress() {
    if (!docCheckboxes.length) return;
    const total = docCheckboxes.length;
    const checked = Array.from(docCheckboxes).filter(cb => cb.checked).length;
    const pct = Math.round((checked / total) * 100);

    if (docProgressText) {
      docProgressText.textContent = `${checked} of ${total} documents marked ready (${pct}%)`;
    }
    if (docProgressBar) {
      docProgressBar.style.width = `${pct}%`;
    }
  }

  docCheckboxes.forEach(cb => {
    cb.addEventListener('change', updateDocProgress);
  });
});
