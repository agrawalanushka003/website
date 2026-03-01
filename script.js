/* ═══════════════════════════════════════════
   ANUSHKA AGRAWAL — WEBSITE INTERACTIVITY
   ═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Navbar Scroll Effect ──
  const navbar = document.getElementById('navbar');
  const heroSection = document.getElementById('hero');

  const handleScroll = () => {
    const scrollY = window.scrollY;
    if (scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Initial check

  // ── Active Nav Link Highlighting ──
  const sections = document.querySelectorAll('.section[id]');
  const navLinks = document.querySelectorAll('.nav-links a:not(.nav-cta):not(.nav-linkedin)');

  const highlightNav = () => {
    const scrollY = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', highlightNav, { passive: true });

  // ── Mobile Navigation ──
  const navToggle = document.getElementById('navToggle');
  const navLinksContainer = document.getElementById('navLinks');
  const navOverlay = document.getElementById('navOverlay');

  const toggleMobileNav = () => {
    navToggle.classList.toggle('active');
    navLinksContainer.classList.toggle('open');
    navOverlay.classList.toggle('open');
    document.body.style.overflow = navLinksContainer.classList.contains('open') ? 'hidden' : '';
  };

  navToggle.addEventListener('click', toggleMobileNav);
  navOverlay.addEventListener('click', toggleMobileNav);

  // Close mobile nav on link click
  navLinksContainer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (navLinksContainer.classList.contains('open')) {
        toggleMobileNav();
      }
    });
  });

  // ── Smooth Scroll for Anchor Links ──
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const offset = 80;
        const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ── Scroll Reveal (Intersection Observer) ──
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ── Hero Headline Toggle ──
  const headlines = [
    'Finance Professional Shaping Business Through <span class="accent">Structure & Strategy</span>',
    'Bridging Audit Precision with <span class="accent">Strategic Thinking</span>',
    'MBA Candidate at IIM Lucknow <span class="accent">|</span> Ex-Deloitte <span class="accent">|</span> Future-Focused Finance Leader'
  ];

  const heroHeadline = document.getElementById('heroHeadline');
  let currentHeadline = 0;

  // Optional: cycle headlines on click (subtle interaction)
  if (heroHeadline) {
    heroHeadline.style.cursor = 'pointer';
    heroHeadline.title = 'Click to see alternate headlines';

    heroHeadline.addEventListener('click', () => {
      currentHeadline = (currentHeadline + 1) % headlines.length;

      heroHeadline.style.opacity = '0';
      heroHeadline.style.transform = 'translateY(10px)';

      setTimeout(() => {
        heroHeadline.innerHTML = headlines[currentHeadline];
        heroHeadline.style.opacity = '1';
        heroHeadline.style.transform = 'translateY(0)';
      }, 300);
    });
  }

  // ── Stat Counter Animation ──
  const animateCounters = () => {
    const statValues = document.querySelectorAll('.hero-stat-value');
    statValues.forEach(stat => {
      stat.style.opacity = '1';
    });
  };

  // Run counter animation after hero loads
  setTimeout(animateCounters, 1200);

  // ── Parallax on Hero Image (subtle) ──
  const heroImageFrame = document.querySelector('.hero-image-frame');
  if (heroImageFrame && window.innerWidth > 768) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      if (scrollY < window.innerHeight) {
        const translateY = scrollY * 0.08;
        heroImageFrame.style.transform = `translateY(${translateY}px)`;
      }
    }, { passive: true });
  }

  // ── Competency Pillar Hover Effects ──
  const competencyPillars = document.querySelectorAll('.competency-pillar');
  competencyPillars.forEach(pillar => {
    pillar.addEventListener('mouseenter', function() {
      this.querySelector('.competency-icon').style.transform = 'scale(1.1) rotate(-3deg)';
    });
    pillar.addEventListener('mouseleave', function() {
      this.querySelector('.competency-icon').style.transform = 'scale(1) rotate(0deg)';
    });
  });

  // ── Footer Year Auto-Update ──
  const yearSpan = document.querySelector('.footer-copyright');
  if (yearSpan) {
    const currentYear = new Date().getFullYear();
    yearSpan.textContent = yearSpan.textContent.replace(/\d{4}/, currentYear);
  }

});
