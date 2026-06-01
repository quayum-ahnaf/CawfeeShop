document.addEventListener('DOMContentLoaded', () => {
  
  // --- Sticky Navigation Scroll Blur Effect ---
  const header = document.getElementById('navbar-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('shadow-lg');
      header.style.backgroundColor = 'rgba(15, 15, 16, 0.9)';
    } else {
      header.classList.remove('shadow-lg');
      header.style.backgroundColor = 'rgba(15, 15, 16, 0.75)';
    }
  });

  // --- Mobile Hamburger Menu Toggle ---
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
      
      if (isExpanded) {
        // Close menu
        mobileMenu.classList.add('hidden');
        menuIconOpen.classList.remove('hidden');
        menuIconClose.classList.add('hidden');
      } else {
        // Open menu
        mobileMenu.classList.remove('hidden');
        menuIconOpen.classList.add('hidden');
        menuIconClose.classList.remove('hidden');
      }
    });

    // Close menu when clicking a link
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuIconOpen.classList.remove('hidden');
        menuIconClose.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --- Roasting Process Interactive Tabs ---
  const tabElements = document.querySelectorAll('.roast-tab');
  const processImage = document.getElementById('process-image');
  const processTitle = document.getElementById('process-title');
  const processDesc = document.getElementById('process-desc');
  const stepIndicator = document.getElementById('step-indicator');

  const stepsData = {
    '01': {
      title: 'Ethical & Precise Selection',
      desc: 'We source only high-density, specialty-grade Arabica beans scoring 85+ points. Grown at high altitudes (1,500m - 2,200m) in mineral-rich volcanic soil, each cherry is hand-harvested by local farmers and strictly sorted to guarantee zero defects. We select beans with distinct cup profiles, ensuring transparency and fair-trade equity at every step.',
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop',
      badge: '01 / SOURCE'
    },
    '02': {
      title: 'Artisanal Small-Batch Roasting',
      desc: 'Roasted on our state-of-the-art Loring smart roasters. By relying on convection heat transfer rather than direct drum contact, we prevent scorching and allow the true origins to bloom. We design custom thermal profiles for each micro-lot, monitoring development curves down to the second to lock in delicate floral, fruit, and sugar notes.',
      image: 'https://images.unsplash.com/photo-1527960471264-93a877229d74?q=80&w=800&auto=format&fit=crop',
      badge: '02 / ROAST'
    },
    '03': {
      title: 'Precision Nitrogen Sealing',
      desc: 'Within minutes of cooling, our roasted coffee is packed and instantly flushed with pressurized food-grade nitrogen. This process drives oxygen content down to less than 1%, preventing oxidation. The bag is then sealed with an airtight, resealable zipper and a one-way degassing valve, guaranteeing peak aroma and freshness for up to 6 months.',
      image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=800&auto=format&fit=crop',
      badge: '03 / FRESHNESS'
    }
  };

  tabElements.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active states
      tabElements.forEach(t => t.classList.remove('active'));
      // Add active state to clicked
      tab.classList.add('active');

      const step = tab.getAttribute('data-step');
      const data = stepsData[step];

      if (data) {
        // Fade transition content
        const container = document.getElementById('process-content-container');
        container.style.opacity = '0';
        container.style.transform = 'translateY(10px)';
        
        setTimeout(() => {
          processTitle.textContent = data.title;
          processDesc.textContent = data.desc;
          stepIndicator.textContent = data.badge;
          processImage.src = data.image;
          
          container.style.opacity = '1';
          container.style.transform = 'translateY(0)';
        }, 250);
      }
    });
  });

  // --- Premium FAQ Accordion ---
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const button = item.querySelector('.faq-btn');
    const content = item.querySelector('.faq-content');
    const icon = item.querySelector('.faq-icon');

    button.addEventListener('click', () => {
      const isOpen = content.classList.contains('open');

      // Close all other FAQs for an ultra-premium experience
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          const otherContent = otherItem.querySelector('.faq-content');
          const otherIcon = otherItem.querySelector('.faq-icon');
          otherContent.classList.remove('open');
          otherContent.style.maxHeight = '0';
          if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
        }
      });

      if (isOpen) {
        content.classList.remove('open');
        content.style.maxHeight = '0';
        if (icon) icon.style.transform = 'rotate(0deg)';
      } else {
        content.classList.add('open');
        content.style.maxHeight = content.scrollHeight + 'px';
        if (icon) icon.style.transform = 'rotate(180deg)';
      }
    });
  });

  // --- Native Intersection Observer for Scroll Reveal ---
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Reveal only once
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // --- Premium "Watch Our Story" Video Modal ---
  const watchStoryBtn = document.getElementById('watch-story-btn');
  const modalContainer = document.getElementById('video-modal');
  const modalCloseBtn = document.getElementById('close-modal');
  const videoPlayer = document.getElementById('modal-video-player');

  if (watchStoryBtn && modalContainer) {
    watchStoryBtn.addEventListener('click', (e) => {
      e.preventDefault();
      modalContainer.classList.remove('hidden');
      modalContainer.classList.add('flex');
      document.body.style.overflow = 'hidden'; // Lock background scroll
    });

    const closeModal = () => {
      modalContainer.classList.add('hidden');
      modalContainer.classList.remove('flex');
      document.body.style.overflow = ''; // Unlock scroll
      // Pause video if playing
      if (videoPlayer) {
        videoPlayer.pause();
        videoPlayer.currentTime = 0;
      }
    };

    if (modalCloseBtn) {
      modalCloseBtn.addEventListener('click', closeModal);
    }

    modalContainer.addEventListener('click', (e) => {
      if (e.target === modalContainer) {
        closeModal();
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modalContainer.classList.contains('hidden')) {
        closeModal();
      }
    });
  }

  // --- Contact Form Handling & Validation Toast ---
  const contactForm = document.getElementById('contact-form');
  const toast = document.getElementById('toast-notification');
  const toastMessage = document.getElementById('toast-message');

  if (contactForm && toast) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Retrieve form values
      const nameVal = document.getElementById('client-name').value.trim();
      const emailVal = document.getElementById('client-email').value.trim();
      const messageVal = document.getElementById('client-message').value.trim();

      if (!nameVal || !emailVal || !messageVal) {
        showToast('Please fill out all required fields.', true);
        return;
      }

      // Simulate API submit with button state
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-neutral-900 inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg> Sending Request...
      `;

      setTimeout(() => {
        // Success response
        showToast(`Thank you, ${nameVal}. Our concierge will contact you within 24 hours.`, false);
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
      }, 1800);
    });
  }

  function showToast(message, isError) {
    toastMessage.textContent = message;
    
    // Customize style based on status
    if (isError) {
      toast.classList.remove('border-[#C5A059]');
      toast.classList.add('border-red-500');
    } else {
      toast.classList.remove('border-red-500');
      toast.classList.add('border-[#C5A059]');
    }

    toast.classList.remove('hidden');
    // Force a reflow
    toast.offsetHeight;
    toast.classList.add('show');

    // Hide after 5 seconds
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => {
        toast.classList.add('hidden');
      }, 400);
    }, 5000);
  }
});
