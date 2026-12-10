/**
 * Portfolio Interactive Scripts
 * Rahul Remanan — AWS DevOps Engineer & Python Developer
 * Modern Glowing Theme with Spotlight & Scroll Reveals
 */

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const header = document.querySelector('.site-header');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navLinkItems = document.querySelectorAll('.nav-link, .mobile-only-cta');
  const mobileBackdrop = document.getElementById('mobileNavBackdrop');
  const sections = document.querySelectorAll('section[id]');
  
  // Modals
  const contactModal = document.getElementById('contactModal');
  const openContactBtns = document.querySelectorAll('.open-contact-modal');
  const closeBtns = document.querySelectorAll('.modal-close-btn, .modal-close-btn-alt');
  const modalOverlays = document.querySelectorAll('.modal-overlay');
  
  // Toast
  const toast = document.getElementById('toastNotice');
  const toastMessage = document.getElementById('toastMessage');

  /* ==========================================
     1. Mouse-Tracking Spotlight Glow on Cards
     ========================================== */
  const spotlightCards = document.querySelectorAll('.spotlight-card');
  spotlightCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  /* ==========================================
     2. Viewport Scroll Reveal Animations
     ========================================== */
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  /* ==========================================
     3. Sticky Navbar & Header Blur
     ========================================== */
  window.addEventListener('scroll', () => {
    if (header) {
      if (window.scrollY > 30) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
    updateActiveNavLink();
  });

  /* ==========================================
     4. Mobile Navigation Toggle & Drawer
     ========================================== */
  function openMobileNav() {
    if (!navLinks) return;
    navLinks.classList.add('open');
    if (mobileBackdrop) mobileBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
    const icon = navToggle ? navToggle.querySelector('i') : null;
    if (icon) {
      icon.classList.remove('fa-bars');
      icon.classList.add('fa-xmark');
    }
  }

  function closeMobileNav() {
    if (!navLinks) return;
    navLinks.classList.remove('open');
    if (mobileBackdrop) mobileBackdrop.classList.remove('active');
    document.body.style.overflow = '';
    const icon = navToggle ? navToggle.querySelector('i') : null;
    if (icon) {
      icon.classList.remove('fa-xmark');
      icon.classList.add('fa-bars');
    }
  }

  if (navToggle) {
    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      if (navLinks.classList.contains('open')) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });
  }

  if (mobileBackdrop) {
    mobileBackdrop.addEventListener('click', () => {
      closeMobileNav();
    });
  }

  navLinkItems.forEach(link => {
    link.addEventListener('click', () => {
      closeMobileNav();
    });
  });

  document.addEventListener('click', (e) => {
    if (navLinks && navLinks.classList.contains('open')) {
      if (header && !header.contains(e.target)) {
        closeMobileNav();
      }
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 992 && navLinks && navLinks.classList.contains('open')) {
      closeMobileNav();
    }
  });

  /* ==========================================
     5. Active Navigation on Scroll
     ========================================== */
  function updateActiveNavLink() {
    const scrollY = window.scrollY;
    const isAtBottom = (window.innerHeight + scrollY) >= (document.documentElement.scrollHeight - 40);

    if (isAtBottom) {
      const contactNav = document.querySelector('.nav-links a[href="#contact"]');
      if (contactNav) {
        document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
        contactNav.classList.add('active');
        return;
      }
    }

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const targetNav = document.querySelector(`.nav-links a[href*="${sectionId}"]`);

      if (targetNav) {
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
          document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
          targetNav.classList.add('active');
        }
      }
    });
  }

  /* ==========================================
     6. Skills Filter Tabs
     ========================================== */
  const skillTabs = document.querySelectorAll('.skill-tab-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  skillTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      skillTabs.forEach(btn => btn.classList.remove('active'));
      tab.classList.add('active');

      const filterValue = tab.getAttribute('data-filter');

      skillCards.forEach(card => {
        if (card._hideTimer) {
          clearTimeout(card._hideTimer);
          card._hideTimer = null;
        }
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue || card.dataset.secondaryCategory === filterValue) {
          card.style.display = 'flex';
          card._hideTimer = setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 40);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(14px)';
          card._hideTimer = setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });

  /* ==========================================
     7. Skill Progress Bar Animation on Viewport
     ========================================== */
  const skillProgressFills = document.querySelectorAll('.skill-progress-fill');
  
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const targetWidth = fill.getAttribute('data-progress') || '90%';
        fill.style.width = targetWidth;
        skillObserver.unobserve(fill);
      }
    });
  }, { threshold: 0.15 });

  skillProgressFills.forEach(fill => {
    fill.style.width = '0%';
    skillObserver.observe(fill);
  });

  /* ==========================================
     8. Modal Handling (Contact)
     ========================================== */
  function openModal(modal) {
    if (!modal) return;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  openContactBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      closeMobileNav();
      openModal(contactModal);
    });
  });

  closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      modalOverlays.forEach(m => closeModal(m));
    });
  });

  modalOverlays.forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeModal(overlay);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      modalOverlays.forEach(m => closeModal(m));
      closeMobileNav();
    }
  });

  /* ==========================================
     9. Toast Notification Utility
     ========================================== */
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toastMessage.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }

  /* ==========================================
     10. Copy to Clipboard Action
     ========================================== */
  const copyButtons = document.querySelectorAll('.copy-trigger');
  copyButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const textToCopy = btn.getAttribute('data-copy');
      if (textToCopy) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(textToCopy).then(() => {
            showToast(`Copied to clipboard: ${textToCopy}`);
          }).catch(() => {
            showToast(`Copied: ${textToCopy}`);
          });
        } else {
          const tempInput = document.createElement('input');
          tempInput.value = textToCopy;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
          showToast(`Copied to clipboard: ${textToCopy}`);
        }
      }
    });
  });

  /* ==========================================
     11. Contact Form Submission (Direct Email Delivery)
     ========================================== */
  const contactForm = document.getElementById('portfolioContactForm');
  const contactStatus = document.getElementById('contactFormStatus');
  const contactSubmitBtn = document.getElementById('contactSubmitBtn');

  function setFormStatus(type, text, fallbackUrl) {
    if (!contactStatus) return;
    contactStatus.className = `form-status-msg ${type}`;
    contactStatus.textContent = text;
    if (fallbackUrl) {
      contactStatus.appendChild(document.createTextNode(' '));
      const link = document.createElement('a');
      link.href = fallbackUrl;
      link.textContent = 'Click here to open your email client.';
      contactStatus.appendChild(link);
    }
  }

  function clearFormStatus() {
    if (!contactStatus) return;
    contactStatus.className = 'form-status-msg';
    contactStatus.textContent = '';
  }

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearFormStatus();

      const name = document.getElementById('senderName').value.trim();
      const email = document.getElementById('senderEmail').value.trim();
      const subject = document.getElementById('senderSubject').value.trim();
      const message = document.getElementById('senderMessage').value.trim();

      const mailtoUrl = `mailto:rahulremanan246@gmail.com?subject=${encodeURIComponent(subject || 'DevOps / Python Project Inquiry')}&body=${encodeURIComponent(`Hi Rahul,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;

      if (window.location.protocol === 'file:') {
        setFormStatus(
          'error',
          'Direct web delivery requires HTTP/HTTPS hosting.',
          mailtoUrl
        );
        showToast('Opening your email client...');
        window.location.href = mailtoUrl;
        return;
      }

      if (contactSubmitBtn) {
        contactSubmitBtn.disabled = true;
        contactSubmitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
      }

      try {
        const response = await fetch('https://formsubmit.co/ajax/rahulremanan246@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name: name,
            email: email,
            _replyto: email,
            subject: subject,
            _subject: `Portfolio Inquiry: ${subject}`,
            message: message,
            _template: 'table',
            _captcha: 'false'
          })
        });

        const result = await response.json().catch(() => ({}));
        if (!response.ok || result.success === 'false' || result.success === false) {
          throw new Error(result.message || 'Unable to send message right now.');
        }

        setFormStatus(
          'success',
          'Message sent successfully to rahulremanan246@gmail.com! Thank you for reaching out.'
        );
        showToast('Message sent to rahulremanan246@gmail.com!');
        contactForm.reset();

        setTimeout(() => {
          closeModal(contactModal);
          clearFormStatus();
        }, 2200);
      } catch (err) {
        setFormStatus(
          'error',
          'Could not send automatically right now.',
          mailtoUrl
        );
        showToast('Could not send automatically — email fallback ready.');
      } finally {
        if (contactSubmitBtn) {
          contactSubmitBtn.disabled = false;
          contactSubmitBtn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
        }
      }
    });
  }
});
