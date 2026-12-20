/**
 * PORTFOLIO JAVASCRIPT
 * Handles navigation, mobile menu, scroll animations, project filters,
 * form validation, copy-to-clipboard, and interactive toasts.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. DOM Elements Selection
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menu-toggle');
  const toggleIcon = document.getElementById('toggle-icon');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const backToTopBtn = document.getElementById('back-to-top');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const contactForm = document.getElementById('contact-form');
  const formSuccessBox = document.getElementById('form-success');
  const resetFormBtn = document.getElementById('reset-form-btn');
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const emailAddressElem = document.getElementById('email-address');
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toast-text');
  const currentYearSpan = document.getElementById('current-year');
  const downloadCvBtn = document.getElementById('download-cv');

  // Update current year dynamically in footer
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

  // -------------------------------------------------------------------------
  // 2. Navbar Scroll Style & Back-to-Top Visibility
  // -------------------------------------------------------------------------
  const handleScroll = () => {
    const scrollY = window.scrollY;

    // Header blur & shadow
    if (scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Back to top button
    if (scrollY > 400) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Trigger initial check

  // Back to top click
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // -------------------------------------------------------------------------
  // 3. Mobile Navigation Menu Toggle
  // -------------------------------------------------------------------------
  const toggleMobileMenu = () => {
    const isOpen = navMenu.classList.toggle('open');
    if (isOpen) {
      toggleIcon.classList.remove('fa-bars');
      toggleIcon.classList.add('fa-xmark');
      document.body.style.overflow = 'hidden'; // prevent scroll behind menu
    } else {
      toggleIcon.classList.remove('fa-xmark');
      toggleIcon.classList.add('fa-bars');
      document.body.style.overflow = '';
    }
  };

  const closeMobileMenu = () => {
    if (navMenu.classList.contains('open')) {
      navMenu.classList.remove('open');
      toggleIcon.classList.remove('fa-xmark');
      toggleIcon.classList.add('fa-bars');
      document.body.style.overflow = '';
    }
  };

  if (menuToggle) {
    menuToggle.addEventListener('click', toggleMobileMenu);
  }

  // Close mobile menu when clicking any nav link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('open') && !navbar.contains(e.target)) {
      closeMobileMenu();
    }
  });

  // -------------------------------------------------------------------------
  // 4. Active Navigation Link on Scroll
  // -------------------------------------------------------------------------
  const updateActiveNavLink = () => {
    const scrollY = window.scrollY;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const matchingLink = document.querySelector(`.nav-link[href*="${sectionId}"]`);

      if (matchingLink) {
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
          navLinks.forEach(link => link.classList.remove('active'));
          matchingLink.classList.add('active');
        }
      }
    });
  };

  window.addEventListener('scroll', updateActiveNavLink, { passive: true });

  // -------------------------------------------------------------------------
  // 5. Scroll Reveal Animations (IntersectionObserver)
  // -------------------------------------------------------------------------
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target); // Unobserve once revealed
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback for browsers without IntersectionObserver
    revealElements.forEach(el => el.classList.add('revealed'));
  }

  // -------------------------------------------------------------------------
  // 6. Project Category Filtering
  // -------------------------------------------------------------------------
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');

        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px) scale(0.97)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 250);
        }
      });
    });
  });

  // -------------------------------------------------------------------------
  // 7. Toast Notification Utility
  // -------------------------------------------------------------------------
  let toastTimeout;
  const showToast = (message, duration = 3500) => {
    if (!toast) return;

    if (toastText) {
      toastText.textContent = message;
    }

    toast.classList.add('show');

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, duration);
  };

  // -------------------------------------------------------------------------
  // 8. Copy Email to Clipboard
  // -------------------------------------------------------------------------
  if (copyEmailBtn && emailAddressElem) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = emailAddressElem.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        showToast('Email copied to clipboard: ' + email);

        // Icon visual feedback
        const copyIcon = copyEmailBtn.querySelector('i');
        if (copyIcon) {
          copyIcon.classList.remove('fa-regular', 'fa-copy');
          copyIcon.classList.add('fa-solid', 'fa-check');
          copyEmailBtn.style.color = '#34d399';

          setTimeout(() => {
            copyIcon.classList.remove('fa-solid', 'fa-check');
            copyIcon.classList.add('fa-regular', 'fa-copy');
            copyEmailBtn.style.color = '';
          }, 2000);
        }
      } catch (err) {
        showToast('Direct email: ' + email);
      }
    });
  }

  // -------------------------------------------------------------------------
  // 9. Download CV Button Notification
  // -------------------------------------------------------------------------
  if (downloadCvBtn) {
    downloadCvBtn.addEventListener('click', (e) => {
      e.preventDefault();
      showToast('Opening your email app to request resume...');
      window.location.href = 'mailto:dhanbharkaran@gmail.com?subject=Resume%20Request%20-%20Karan%20Dhanbhar';
    });
  }

  // -------------------------------------------------------------------------
  // 10. Contact Form Validation & Real Email Submission (Web3Forms)
  // -------------------------------------------------------------------------
  if (contactForm) {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    const submitBtn = document.getElementById('submit-btn');
    const formEndpoint = 'https://api.web3forms.com/submit';
    const web3FormsKey = '43b42e44-a046-4870-a29e-f67257928123';

    // Validation helper
    const validateEmail = (email) => {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return re.test(String(email).toLowerCase());
    };

    const validateField = (input, isValid) => {
      const parent = input.closest('.form-group');
      if (!isValid) {
        parent.classList.add('has-error');
        return false;
      } else {
        parent.classList.remove('has-error');
        return true;
      }
    };

    // Live validation on blur & input
    nameInput?.addEventListener('input', () => {
      validateField(nameInput, nameInput.value.trim().length > 1);
    });

    emailInput?.addEventListener('input', () => {
      validateField(emailInput, validateEmail(emailInput.value.trim()));
    });

    subjectInput?.addEventListener('input', () => {
      validateField(subjectInput, subjectInput.value.trim().length > 2);
    });

    messageInput?.addEventListener('input', () => {
      validateField(messageInput, messageInput.value.trim().length >= 10);
    });

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const isNameValid = validateField(nameInput, nameInput.value.trim().length > 1);
      const isEmailValid = validateField(emailInput, validateEmail(emailInput.value.trim()));
      const isSubjectValid = validateField(subjectInput, subjectInput.value.trim().length > 2);
      const isMessageValid = validateField(messageInput, messageInput.value.trim().length >= 10);

      if (!isNameValid || !isEmailValid || !isSubjectValid || !isMessageValid) {
        showToast('Please correct the highlighted fields.');
        return;
      }

      const botCheckInput = contactForm.querySelector('input[name="botcheck"]');
      if (botCheckInput && botCheckInput.checked) {
        return;
      }

      // Send email via Web3Forms API
      const originalBtnHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <i class="fa-solid fa-circle-notch fa-spin"></i>
        <span>Sending Message...</span>
      `;

      const subjectValue = subjectInput.value.trim();

      try {
        const response = await fetch(formEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            access_key: web3FormsKey,
            from_name: 'Portfolio Contact Form',
            subject: `Portfolio Contact: ${subjectValue}`,
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            message: messageInput.value.trim(),
            botcheck: false
          })
        });

        let data = {};
        try {
          data = await response.json();
        } catch (_) {
          data = {};
        }

        const isSuccess = response.ok && (data.success === true || data.success === 'true');
        if (!isSuccess) {
          throw new Error(data.message || 'Could not send message. Please try again.');
        }

        contactForm.style.display = 'none';
        if (formSuccessBox) {
          formSuccessBox.style.display = 'block';
        }
        showToast('Message sent successfully!');
      } catch (err) {
        const errMsg = err?.message || 'Network error. Please email dhanbharkaran@gmail.com directly.';
        showToast(errMsg, 6000);
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
      }
    });

    // Reset Form button
    if (resetFormBtn) {
      resetFormBtn.addEventListener('click', () => {
        contactForm.reset();
        contactForm.style.display = 'block';
        if (formSuccessBox) {
          formSuccessBox.style.display = 'none';
        }
        document.querySelectorAll('.form-group').forEach(fg => fg.classList.remove('has-error'));
      });
    }
  }
});
