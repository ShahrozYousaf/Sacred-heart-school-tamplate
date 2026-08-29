/**
 * Sacred Heart Girls High School Treeza Town
 * Contact & FAQ Module
 * Pure Vanilla JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  function icon(name) {
    return window.getIcon ? window.getIcon(name) : '';
  }

  // DOM Elements
  const contactForm = document.getElementById('schoolContactForm');
  const formSuccessBanner = document.getElementById('formSuccessBanner');
  const contactMessageInput = document.getElementById('contactMessage');
  const messageCharCounter = document.getElementById('messageCharCounter');
  const accordionItems = document.querySelectorAll('.accordion-item');
  const faqSearchInput = document.getElementById('faqSearchInput');

  // Initialize character counter
  if (contactMessageInput && messageCharCounter) {
    const minLength = 15;
    contactMessageInput.addEventListener('input', () => {
      const currentLen = contactMessageInput.value.trim().length;
      if (currentLen < minLength) {
        messageCharCounter.textContent = `${currentLen}/${minLength} characters min (need ${minLength - currentLen} more)`;
        messageCharCounter.style.color = '#dc2626';
      } else {
        messageCharCounter.textContent = `${currentLen} characters entered`;
        messageCharCounter.style.color = '#16a34a';
      }
    });
  }

  // Contact Form Submission & Comprehensive Validation
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('contactName');
      const emailInput = document.getElementById('contactEmail');
      const phoneInput = document.getElementById('contactPhone');
      const subjectInput = document.getElementById('contactSubject');
      const messageInput = document.getElementById('contactMessage');

      const nameVal = nameInput ? nameInput.value.trim() : '';
      const emailVal = emailInput ? emailInput.value.trim() : '';
      const phoneVal = phoneInput ? phoneInput.value.trim() : '';
      const subjectVal = subjectInput ? subjectInput.value : 'General Inquiry';
      const messageVal = messageInput ? messageInput.value.trim() : '';

      let isValid = true;

      // Clear previous validation states
      clearErrors(contactForm);
      if (formSuccessBanner) {
        formSuccessBanner.classList.remove('active');
      }

      // 1. Full Name Validation (Required, min 2 chars)
      if (!nameVal) {
        showError(nameInput, 'Full Name is required');
        isValid = false;
      } else if (nameVal.length < 2) {
        showError(nameInput, 'Please enter a valid full name (at least 2 characters)');
        isValid = false;
      }

      // 2. Email Validation (Required, valid format)
      if (!emailVal) {
        showError(emailInput, 'Email address is required');
        isValid = false;
      } else if (!validateEmail(emailVal)) {
        showError(emailInput, 'Please enter a valid email address (e.g. name@example.com)');
        isValid = false;
      }

      // 3. Phone Validation (Required, valid format & digits)
      if (!phoneVal) {
        showError(phoneInput, 'Contact phone number is required');
        isValid = false;
      } else if (!validatePhone(phoneVal)) {
        showError(phoneInput, 'Please enter a valid phone number (e.g. +92 42 3789 4521 or 0300 1234567)');
        isValid = false;
      }

      // 4. Message Validation (Required, min length 15 characters)
      if (!messageVal) {
        showError(messageInput, 'Message is required');
        isValid = false;
      } else if (messageVal.length < 15) {
        showError(messageInput, `Please write a message with at least 15 characters (currently ${messageVal.length})`);
        isValid = false;
      }

      if (!isValid) {
        // Focus first invalid element
        const firstError = contactForm.querySelector('.form-control.error');
        if (firstError) firstError.focus();
        showToastNotification('Please correct the highlighted fields.', 'error');
        return;
      }

      // Store message in localStorage for prototype
      try {
        const storedInquiries = JSON.parse(localStorage.getItem('sacred_heart_inquiries') || '[]');
        const newInquiry = {
          id: 'inq-' + Date.now(),
          fullName: nameVal,
          email: emailVal,
          phone: phoneVal,
          subject: subjectVal,
          message: messageVal,
          submittedAt: new Date().toISOString(),
          formattedDate: new Date().toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })
        };

        storedInquiries.unshift(newInquiry);
        localStorage.setItem('sacred_heart_inquiries', JSON.stringify(storedInquiries));
      } catch (err) {
        console.warn('Could not persist to localStorage:', err);
      }

      // Display explicit success state: "Your message has been submitted successfully."
      if (formSuccessBanner) {
        formSuccessBanner.classList.add('active');
        formSuccessBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      showToastNotification('Your message has been submitted successfully.', 'success');

      // Reset Form fields
      contactForm.reset();
      if (messageCharCounter) {
        messageCharCounter.textContent = '0/15 characters min';
        messageCharCounter.style.color = 'var(--color-gray)';
      }
    });
  }

  // FAQ Accordion Interaction
  accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');
    if (!header) return;

    header.addEventListener('click', () => {
      const isExpanded = item.classList.contains('active');

      // Close all other accordion items for clean single-view reading
      accordionItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
          const otherHeader = otherItem.querySelector('.accordion-header');
          if (otherHeader) otherHeader.setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle current item
      if (isExpanded) {
        item.classList.remove('active');
        header.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('active');
        header.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Optional: Live FAQ Search Filter
  if (faqSearchInput) {
    faqSearchInput.addEventListener('input', (e) => {
      const query = (e.target.value || '').toLowerCase().trim();
      let matchCount = 0;

      accordionItems.forEach(item => {
        const text = item.textContent.toLowerCase();
        if (!query || text.includes(query)) {
          item.style.display = 'block';
          matchCount++;
          if (query) item.classList.add('active'); // auto open when searching
        } else {
          item.style.display = 'none';
          item.classList.remove('active');
        }
      });

      const noMatchEl = document.getElementById('noFaqMatch');
      if (noMatchEl) {
        noMatchEl.style.display = matchCount === 0 ? 'block' : 'none';
      }
    });
  }

  /**
   * Helper: Show validation error under form control
   */
  function showError(inputElement, message) {
    if (!inputElement) return;
    inputElement.classList.add('error');
    inputElement.setAttribute('aria-invalid', 'true');

    const parentGroup = inputElement.closest('.form-group');
    if (parentGroup) {
      let errDiv = parentGroup.querySelector('.error-message');
      if (!errDiv) {
        errDiv = document.createElement('div');
        errDiv.className = 'error-message';
        errDiv.setAttribute('role', 'alert');
        parentGroup.appendChild(errDiv);
      }
      errDiv.textContent = message;
    }
  }

  /**
   * Helper: Clear all error messages and highlights
   */
  function clearErrors(form) {
    form.querySelectorAll('.form-control').forEach(el => {
      el.classList.remove('error');
      el.removeAttribute('aria-invalid');
    });
    form.querySelectorAll('.error-message').forEach(el => {
      el.textContent = '';
    });
  }

  /**
   * Helper: Validate Email Format
   */
  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  /**
   * Helper: Validate Phone Format
   */
  function validatePhone(phone) {
    // Allows digits, +, spaces, parenthesis, hyphens, min 7 digits
    const digitsOnly = phone.replace(/\D/g, '');
    const validCharacters = /^[\d\s\+\-\(\)]{7,20}$/;
    return validCharacters.test(phone) && digitsOnly.length >= 7;
  }

  /**
   * Helper: Show Toast Notification
   */
  function showToastNotification(message, type = 'success') {
    if (window.showToast && typeof window.showToast === 'function') {
      window.showToast(message, type);
      return;
    }

    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
      toastContainer = document.createElement('div');
      toastContainer.className = 'toast-container';
      document.body.appendChild(toastContainer);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type === 'error' ? 'toast-error' : ''}`;
    toast.innerHTML = `<span>${type === 'error' ? icon('alert') : icon('checkCircle')}</span> <span>${escapeHtml(message)}</span>`;

    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
});
