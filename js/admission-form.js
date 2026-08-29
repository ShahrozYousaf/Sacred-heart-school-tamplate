/**
 * Sacred Heart Girls High School Treeza Town
 * Multi-Step Online Admission Form Controller
 * Pure Vanilla JavaScript with structured validation
 */

(function () {
  'use strict';

  // Form State Store
  const formDataState = {
    // Step 1: Student Information
    studentName: '',
    dateOfBirth: '',
    gender: 'Female',
    classApplying: '',
    previousSchool: '',
    previousClass: '',

    // Step 2: Parent/Guardian
    fatherName: '',
    motherName: '',
    guardianName: '',
    phone: '',
    email: '',
    occupation: '',

    // Step 3: Address
    address: '',
    city: '',
    postalCode: '',

    // Step 4: Declaration
    termsConfirmed: false
  };

  let currentStep = 1;
  const totalSteps = 4;

  // DOM Elements
  const formElement = document.getElementById('multiStepAdmissionForm');
  const stepperItems = document.querySelectorAll('.stepper-item');
  const stepPanes = document.querySelectorAll('.form-step-pane');
  const prevBtn = document.getElementById('prevStepBtn');
  const nextBtn = document.getElementById('nextStepBtn');
  const submitBtn = document.getElementById('submitAdmissionBtn');
  const successCard = document.getElementById('admissionSuccessCard');
  const formCard = document.getElementById('admissionFormCard');
  const globalErrorBox = document.getElementById('formGlobalError');

  // Input Elements
  const inputs = {
    // Step 1
    studentName: document.getElementById('studentName'),
    dateOfBirth: document.getElementById('dateOfBirth'),
    gender: document.getElementById('gender'),
    classApplying: document.getElementById('classApplying'),
    previousSchool: document.getElementById('previousSchool'),
    previousClass: document.getElementById('previousClass'),

    // Step 2
    fatherName: document.getElementById('fatherName'),
    motherName: document.getElementById('motherName'),
    guardianName: document.getElementById('guardianName'),
    phone: document.getElementById('phone'),
    email: document.getElementById('email'),
    occupation: document.getElementById('occupation'),

    // Step 3
    address: document.getElementById('address'),
    city: document.getElementById('city'),
    postalCode: document.getElementById('postalCode'),

    // Step 4
    declarationCheckbox: document.getElementById('declarationCheckbox')
  };

  // Review Elements
  const reviewFields = {
    // Step 1
    revStudentName: document.getElementById('revStudentName'),
    revDob: document.getElementById('revDob'),
    revGender: document.getElementById('revGender'),
    revClassApplying: document.getElementById('revClassApplying'),
    revPrevSchool: document.getElementById('revPrevSchool'),
    revPrevClass: document.getElementById('revPrevClass'),

    // Step 2
    revFatherName: document.getElementById('revFatherName'),
    revMotherName: document.getElementById('revMotherName'),
    revGuardianName: document.getElementById('revGuardianName'),
    revPhone: document.getElementById('revPhone'),
    revEmail: document.getElementById('revEmail'),
    revOccupation: document.getElementById('revOccupation'),

    // Step 3
    revAddress: document.getElementById('revAddress'),
    revCity: document.getElementById('revCity'),
    revPostalCode: document.getElementById('revPostalCode')
  };

  // Initialize
  document.addEventListener('DOMContentLoaded', () => {
    initDateMaxRestrictions();
    setupNavigationListeners();
    setupDirectEditButtons();
    setupInputValidationTriggers();
    updateStepView();
  });

  // Date of Birth max validation (Must be at least ~3.5 years old, cannot be in future)
  function initDateMaxRestrictions() {
    if (!inputs.dateOfBirth) return;
    const today = new Date();
    const minAgeDate = new Date(today.getFullYear() - 3, today.getMonth(), today.getDate());
    const maxAgeDate = new Date(today.getFullYear() - 19, today.getMonth(), today.getDate());
    inputs.dateOfBirth.max = minAgeDate.toISOString().split('T')[0];
    inputs.dateOfBirth.min = maxAgeDate.toISOString().split('T')[0];
  }

  // Navigation Event Listeners
  function setupNavigationListeners() {
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (validateStep(currentStep)) {
          saveCurrentStepData(currentStep);
          if (currentStep < totalSteps) {
            currentStep++;
            if (currentStep === totalSteps) {
              populateReviewScreen();
            }
            updateStepView();
            window.scrollTo({ top: formCard.offsetTop - 80, behavior: 'smooth' });
          }
        }
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (currentStep > 1) {
          saveCurrentStepData(currentStep);
          currentStep--;
          updateStepView();
          window.scrollTo({ top: formCard.offsetTop - 80, behavior: 'smooth' });
        }
      });
    }

    if (formElement) {
      formElement.addEventListener('submit', (e) => {
        e.preventDefault();
        handleFormSubmit();
      });
    }
  }

  // Quick edit buttons on Step 4 Review
  function setupDirectEditButtons() {
    const editButtons = document.querySelectorAll('.review-edit-btn');
    editButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetStep = parseInt(btn.getAttribute('data-step'), 10);
        if (targetStep >= 1 && targetStep <= 3) {
          currentStep = targetStep;
          updateStepView();
          window.scrollTo({ top: formCard.offsetTop - 80, behavior: 'smooth' });
        }
      });
    });
  }

  // Live input validation clearers
  function setupInputValidationTriggers() {
    Object.values(inputs).forEach(input => {
      if (!input) return;
      ['input', 'change'].forEach(evt => {
        input.addEventListener(evt, () => {
          if (input.classList.contains('error')) {
            clearInputError(input);
          }
        });
      });
    });
  }

  // Update Stepper & Visible Panes
  function updateStepView() {
    // Hide global error
    if (globalErrorBox) {
      globalErrorBox.style.display = 'none';
      globalErrorBox.textContent = '';
    }

    // Update Panes
    stepPanes.forEach(pane => {
      const stepNum = parseInt(pane.getAttribute('data-step'), 10);
      if (stepNum === currentStep) {
        pane.classList.add('active');
      } else {
        pane.classList.remove('active');
      }
    });

    // Update Stepper Navigation
    stepperItems.forEach(item => {
      const stepNum = parseInt(item.getAttribute('data-step'), 10);
      item.classList.remove('active', 'completed');
      const circle = item.querySelector('.stepper-circle');

      if (stepNum === currentStep) {
        item.classList.add('active');
        if (circle) circle.textContent = stepNum;
      } else if (stepNum < currentStep) {
        item.classList.add('completed');
        if (circle) circle.innerHTML = '&#10003;';
      } else {
        if (circle) circle.textContent = stepNum;
      }
    });

    // Button States
    if (prevBtn) {
      prevBtn.style.visibility = currentStep === 1 ? 'hidden' : 'visible';
    }

    if (nextBtn && submitBtn) {
      if (currentStep === totalSteps) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-flex';
      } else {
        nextBtn.style.display = 'inline-flex';
        submitBtn.style.display = 'none';
      }
    }
  }

  // Save entered values to formDataState
  function saveCurrentStepData(step) {
    if (step === 1) {
      formDataState.studentName = inputs.studentName.value.trim();
      formDataState.dateOfBirth = inputs.dateOfBirth.value;
      formDataState.gender = inputs.gender.value;
      formDataState.classApplying = inputs.classApplying.value;
      formDataState.previousSchool = inputs.previousSchool.value.trim();
      formDataState.previousClass = inputs.previousClass.value.trim();
    } else if (step === 2) {
      formDataState.fatherName = inputs.fatherName.value.trim();
      formDataState.motherName = inputs.motherName.value.trim();
      formDataState.guardianName = inputs.guardianName.value.trim();
      formDataState.phone = inputs.phone.value.trim();
      formDataState.email = inputs.email.value.trim();
      formDataState.occupation = inputs.occupation.value.trim();
    } else if (step === 3) {
      formDataState.address = inputs.address.value.trim();
      formDataState.city = inputs.city.value.trim();
      formDataState.postalCode = inputs.postalCode.value.trim();
    } else if (step === 4) {
      formDataState.termsConfirmed = inputs.declarationCheckbox.checked;
    }
  }

  // Step Validation Logic
  function validateStep(step) {
    let isValid = true;

    if (step === 1) {
      // 1. Full Name
      if (!inputs.studentName.value.trim()) {
        showInputError(inputs.studentName, 'Please enter the student full name.');
        isValid = false;
      } else if (inputs.studentName.value.trim().length < 3) {
        showInputError(inputs.studentName, 'Student name must be at least 3 characters.');
        isValid = false;
      } else {
        clearInputError(inputs.studentName);
      }

      // 2. Date of Birth
      if (!inputs.dateOfBirth.value) {
        showInputError(inputs.dateOfBirth, 'Please provide the student date of birth.');
        isValid = false;
      } else {
        const birthDate = new Date(inputs.dateOfBirth.value);
        const today = new Date();
        if (birthDate >= today) {
          showInputError(inputs.dateOfBirth, 'Date of birth cannot be today or in the future.');
          isValid = false;
        } else {
          clearInputError(inputs.dateOfBirth);
        }
      }

      // 3. Gender
      if (!inputs.gender.value) {
        showInputError(inputs.gender, 'Please select gender.');
        isValid = false;
      } else {
        clearInputError(inputs.gender);
      }

      // 4. Class Applying For
      if (!inputs.classApplying.value) {
        showInputError(inputs.classApplying, 'Please select the grade / class applying for.');
        isValid = false;
      } else {
        clearInputError(inputs.classApplying);
      }
    } else if (step === 2) {
      // Father's Name (Required or Guardian Name)
      if (!inputs.fatherName.value.trim() && !inputs.guardianName.value.trim()) {
        showInputError(inputs.fatherName, "Please provide Father's Name (or Guardian Name).");
        isValid = false;
      } else {
        clearInputError(inputs.fatherName);
      }

      // Phone Validation (Pakistani standard / international mobile format)
      const phoneVal = inputs.phone.value.trim();
      const phoneRegex = /^(\+92|0|0092)?(3\d{2}|\d{2})[- ]?\d{7}$/;
      const generalPhoneRegex = /^[0-9+\-\s()]{10,16}$/;

      if (!phoneVal) {
        showInputError(inputs.phone, 'Primary mobile phone number is required.');
        isValid = false;
      } else if (!generalPhoneRegex.test(phoneVal)) {
        showInputError(inputs.phone, 'Please enter a valid phone number (e.g. 0300 1234567).');
        isValid = false;
      } else {
        clearInputError(inputs.phone);
      }

      // Email Validation
      const emailVal = inputs.email.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailVal) {
        showInputError(inputs.email, 'Parent/Guardian email address is required.');
        isValid = false;
      } else if (!emailRegex.test(emailVal)) {
        showInputError(inputs.email, 'Please enter a valid email address.');
        isValid = false;
      } else {
        clearInputError(inputs.email);
      }
    } else if (step === 3) {
      // Address
      if (!inputs.address.value.trim()) {
        showInputError(inputs.address, 'Please enter the street residential address.');
        isValid = false;
      } else if (inputs.address.value.trim().length < 5) {
        showInputError(inputs.address, 'Address is too short. Please provide complete address.');
        isValid = false;
      } else {
        clearInputError(inputs.address);
      }

      // City
      if (!inputs.city.value.trim()) {
        showInputError(inputs.city, 'Please enter the city name.');
        isValid = false;
      } else {
        clearInputError(inputs.city);
      }
    } else if (step === 4) {
      // Checkbox confirmation
      if (!inputs.declarationCheckbox.checked) {
        showInputError(inputs.declarationCheckbox, 'You must confirm that the information provided is correct.');
        isValid = false;
      } else {
        clearInputError(inputs.declarationCheckbox);
      }
    }

    return isValid;
  }

  function showInputError(inputElement, message) {
    if (!inputElement) return;
    inputElement.classList.add('error');
    const errorEl = document.getElementById(`${inputElement.id}-error`);
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.style.display = 'block';
    }
  }

  function clearInputError(inputElement) {
    if (!inputElement) return;
    inputElement.classList.remove('error');
    const errorEl = document.getElementById(`${inputElement.id}-error`);
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.style.display = 'none';
    }
  }

  // Populate Step 4: Review Summary
  function populateReviewScreen() {
    // Step 1
    if (reviewFields.revStudentName) reviewFields.revStudentName.textContent = formDataState.studentName || '—';
    if (reviewFields.revDob) reviewFields.revDob.textContent = formatDate(formDataState.dateOfBirth) || '—';
    if (reviewFields.revGender) reviewFields.revGender.textContent = formDataState.gender || '—';
    if (reviewFields.revClassApplying) reviewFields.revClassApplying.textContent = formDataState.classApplying || '—';
    if (reviewFields.revPrevSchool) reviewFields.revPrevSchool.textContent = formDataState.previousSchool || 'None / First Enrollment';
    if (reviewFields.revPrevClass) reviewFields.revPrevClass.textContent = formDataState.previousClass || 'N/A';

    // Step 2
    if (reviewFields.revFatherName) reviewFields.revFatherName.textContent = formDataState.fatherName || '—';
    if (reviewFields.revMotherName) reviewFields.revMotherName.textContent = formDataState.motherName || '—';
    if (reviewFields.revGuardianName) reviewFields.revGuardianName.textContent = formDataState.guardianName || 'Father / Mother';
    if (reviewFields.revPhone) reviewFields.revPhone.textContent = formDataState.phone || '—';
    if (reviewFields.revEmail) reviewFields.revEmail.textContent = formDataState.email || '—';
    if (reviewFields.revOccupation) reviewFields.revOccupation.textContent = formDataState.occupation || '—';

    // Step 3
    if (reviewFields.revAddress) reviewFields.revAddress.textContent = formDataState.address || '—';
    if (reviewFields.revCity) reviewFields.revCity.textContent = formDataState.city || 'Treeza Town';
    if (reviewFields.revPostalCode) reviewFields.revPostalCode.textContent = formDataState.postalCode || '—';

  }

  function formatDate(dateStr) {
    if (!dateStr) return '';
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    } catch (e) {
      return dateStr;
    }
  }

  // Form Submission Handler
  function handleFormSubmit() {
    if (!validateStep(totalSteps)) {
      return;
    }

    saveCurrentStepData(totalSteps);

    // Disable button to prevent duplicate submissions
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Submitting Application...';

    // Build the structured admission record according to user requirements
    const admissionId = 'SH-' + new Date().getFullYear() + '-' + Math.floor(100000 + Math.random() * 900000);
    const parentPrimaryName = formDataState.fatherName || formDataState.guardianName || formDataState.motherName;

    const admissionRecord = {
      id: admissionId,
      studentName: formDataState.studentName,
      dateOfBirth: formDataState.dateOfBirth,
      gender: formDataState.gender,
      classApplying: formDataState.classApplying,
      previousSchool: formDataState.previousSchool || 'N/A',
      parentName: parentPrimaryName,
      phone: formDataState.phone,
      email: formDataState.email,
      address: `${formDataState.address}, ${formDataState.city} ${formDataState.postalCode}`.trim(),
      status: 'Pending',
      submittedAt: new Date().toISOString()
    };

    setTimeout(() => {
      renderSuccessCard(admissionRecord);
      if (window.showToast) {
        window.showToast(`Application ${admissionRecord.id} submitted successfully!`, 'success');
      }
    }, 400);
  }

  // Render Success Message
  function renderSuccessCard(record) {
    if (formCard) formCard.style.display = 'none';
    if (successCard) {
      successCard.style.display = 'block';
      const refCodeDisplay = document.getElementById('successRefCode');
      const studentNameDisplay = document.getElementById('successStudentName');
      const classDisplay = document.getElementById('successClass');
      const dateDisplay = document.getElementById('successDate');

      if (refCodeDisplay) refCodeDisplay.textContent = record.id;
      if (studentNameDisplay) studentNameDisplay.textContent = record.studentName;
      if (classDisplay) classDisplay.textContent = record.classApplying;
      if (dateDisplay) dateDisplay.textContent = new Date(record.submittedAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });

      // Reset the form in memory
      clearFormState();
      window.scrollTo({ top: successCard.offsetTop - 80, behavior: 'smooth' });
    }
  }

  function clearFormState() {
    if (formElement) formElement.reset();
    currentStep = 1;
    submitBtn.disabled = false;
    submitBtn.innerHTML = 'Submit Application';
  }

  // Helper: Basic HTML escaping for safe display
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
