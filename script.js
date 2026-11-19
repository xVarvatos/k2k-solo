document.addEventListener("DOMContentLoaded", () => {
    
    // Helper function to handle smooth scrolling
    const scrollToTarget = (targetSelector) => {
        const targetElement = document.querySelector(targetSelector);
        if (targetElement) {
            targetElement.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'start' 
            });
        }
    };

    // 1. Top Navigation Links (How It Works, Smart Detours, Our Impact)
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault(); // Stop the default jumpy behavior
            const linkText = link.textContent.trim();
            
            // Route the click to the correct section ID we built yesterday
            if (linkText === "How It Works") {
                scrollToTarget('#process-section');
            } else if (linkText === "Smart Detours") {
                scrollToTarget('#scenic-route-section');
            } else if (linkText === "Our Impact") {
                scrollToTarget('#impact-purpose-section');
            }
        });
    });

    // 2. "Plan Responsibly" & "Build My Journey" Buttons
    const planResponsiblyBtn = document.querySelector('.nav-btn-white');
    const buildMyJourneyBtn = document.querySelector('.btn-primary');
    
    const scrollToPlanner = (e) => {
        e.preventDefault();
        // Scrolls down to the white search/input box
        scrollToTarget('.search-section-wrapper'); 
    };

    if (planResponsiblyBtn) {
        planResponsiblyBtn.addEventListener('click', scrollToPlanner);
    }
    if (buildMyJourneyBtn) {
        buildMyJourneyBtn.addEventListener('click', scrollToPlanner);
    }

    // 3. "Explore Hidden Gems" Button (Placeholder for later)
    const exploreGemsBtn = document.querySelector('.btn-secondary');
    if (exploreGemsBtn) {
        exploreGemsBtn.addEventListener('click', (e) => {
            e.preventDefault();
            console.log("Explore Hidden Gems clicked - We will build this logic later!");
        });
    }

    // Select the Build Journey button and inputs
    const buildBtn = document.querySelector('.btn-build-journey');

    if (buildBtn) {
        buildBtn.addEventListener('click', async (e) => {
            e.preventDefault(); // Stop default scroll behavior assigned earlier
            
            // 1. Capture user inputs
            const destination = document.getElementById('destination').value;
            const startDate = document.getElementById('start-date').value;
            const endDate = document.getElementById('end-date').value;
            const travelers = document.getElementById('travelers').value;
            const budget = document.getElementById('budget').value;

            if (!destination) {
                alert("Please enter a destination to begin.");
                return;
            }

            // 2. UI Loading State
            const originalText = buildBtn.textContent;
            buildBtn.textContent = "Generating... ⏳";
            buildBtn.style.opacity = "0.7";

            try {
                // 1. Send data to your Python backend
                const response = await fetch('http://localhost:8000/api/generate-itinerary', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ destination, startDate, endDate, travelers, budget })
                });

                if (!response.ok) {
                    throw new Error("Failed to generate itinerary. Please try again.");
                }

                const data = await response.json();
                
                // 2. Parse the Markdown and reveal the UI box
                const resultContainer = document.getElementById('itinerary-result-container');
                const resultContent = document.getElementById('itinerary-result-content');
                
                resultContent.innerHTML = marked.parse(data.itinerary);
                resultContainer.style.display = 'block';
                
                // 3. Smoothly scroll the webpage down to the result
                resultContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
                
            } catch (error) {
                // Keep this alert! It tells the user if the server crashed.
                console.error(error);
                alert("Error connecting to the AI planner: " + error.message);
            } finally {
                // Reset the button text back to normal
                buildBtn.textContent = originalText;
                buildBtn.style.opacity = "1";
            }
        });
    }

});

/* =========================================================
   K2K 5-CARD INFINITE COVERFLOW CAROUSEL CONTROLLER
   ========================================================= */
(function initK2KCoverflowCarousel() {
  const stage = document.getElementById('k2k-cf-stage');
  const viewport = document.getElementById('k2k-cf-viewport');
  const dotsWrap = document.getElementById('k2k-cf-dots');
  const prevBtn = document.getElementById('k2k-cf-prev');
  const nextBtn = document.getElementById('k2k-cf-next');

  if (!stage || !viewport) return;

  const K2K_DESTINATIONS = [
    {
      title: 'Mashobra & Shimla Hills',
      region: 'Himachal · Eco-Verified Detour',
      query: 'Mashobra, Himachal Pradesh',
      image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=85',
    },
    {
      title: 'Gurez & Kashmir Valley',
      region: 'Jammu & Kashmir · Northern Origin',
      query: 'Gurez Valley, Jammu & Kashmir',
      image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=85',
    },
    {
      title: 'Varanasi & Chunar Ghats',
      region: 'Uttar Pradesh · Heritage & Pottery',
      query: 'Chunar and Varanasi, Uttar Pradesh',
      image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=85',
    },
    {
      title: 'Jaipur & Bagru Artisans',
      region: 'Rajasthan · ONDC Craft Corridor',
      query: 'Bagru and Jaipur, Rajasthan',
      image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=85',
    },
    {
      title: 'Munnar & Vattavada',
      region: 'Kerala · Western Ghats Sanctuary',
      query: 'Vattavada, Munnar, Kerala',
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=85',
    },
    {
      title: 'Hampi Stone Heritage',
      region: 'Karnataka · Deccan Trail',
      query: 'Hampi, Karnataka',
      image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=85',
    },
    {
      title: 'Dhanushkodi & Kanyakumari',
      region: 'Tamil Nadu · Southern Tip',
      query: 'Kanyakumari and Dhanushkodi, Tamil Nadu',
      image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=85',
    },
  ];

  const total = K2K_DESTINATIONS.length;
  let activeIndex = 0;
  let autoTimer = null;
  let isPaused = false;
  const prevSlots = new Array(total).fill(null);

  const cards = K2K_DESTINATIONS.map((item, idx) => {
    const card = document.createElement('article');
    card.className = 'k2k-cf-card';
    card.setAttribute('role', 'group');
    card.setAttribute('aria-label', `${item.title}, ${item.region}`);
    card.innerHTML = `
      <img src="${item.image}" alt="${item.title}" loading="${idx < 3 ? 'eager' : 'lazy'}" />
      <div class="k2k-cf-caption">
        <h3 class="k2k-cf-title">${item.title}</h3>
        <p class="k2k-cf-region">${item.region}</p>
      </div>
    `;

    card.addEventListener('click', () => {
      if (idx === activeIndex) {
        const destInput = document.getElementById('destination');
        if (destInput) {
          destInput.value = item.query;
          destInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
          destInput.focus();
        }
      } else {
        goTo(idx);
      }
    });

    stage.appendChild(card);

    if (dotsWrap) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'k2k-cf-dot';
      dot.setAttribute('aria-label', `Show ${item.title}`);
      dot.addEventListener('click', () => goTo(idx));
      dotsWrap.appendChild(dot);
    }

    return card;
  });

  const dots = dotsWrap ? Array.from(dotsWrap.querySelectorAll('.k2k-cf-dot')) : [];

  function getCircularOffset(index, center, len) {
    let diff = (index - center) % len;
    if (diff > len / 2) diff -= len;
    if (diff < -len / 2) diff += len;
    return Math.max(-3, Math.min(3, diff));
  }

  function render() {
    cards.forEach((card, i) => {
      const slot = getCircularOffset(i, activeIndex, total);
      const oldSlot = prevSlots[i];

      if (oldSlot !== null && Math.abs(oldSlot) === 3 && Math.abs(slot) === 3 && oldSlot !== slot) {
        card.style.transition = 'none';
        card.setAttribute('data-slot', String(slot));
        void card.offsetWidth;
        card.style.transition = '';
      } else {
        card.setAttribute('data-slot', String(slot));
      }

      card.setAttribute('aria-hidden', Math.abs(slot) > 2 ? 'true' : 'false');
      prevSlots[i] = slot;
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === activeIndex);
    });
  }

  function goTo(newIndex) {
    activeIndex = ((newIndex % total) + total) % total;
    render();
    restartAutoplay();
  }

  function next() { goTo(activeIndex + 1); }
  function prev() { goTo(activeIndex - 1); }

  function startAutoplay() {
    stopAutoplay();
    autoTimer = window.setInterval(() => {
      if (!isPaused && !document.hidden) {
        next();
      }
    }, 3000);
  }

  function stopAutoplay() {
    if (autoTimer !== null) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  function restartAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  viewport.addEventListener('mouseenter', () => { isPaused = true; });
  viewport.addEventListener('mouseleave', () => { isPaused = false; });

  let touchStartX = 0;
  let touchStartY = 0;

  viewport.addEventListener('touchstart', (e) => {
    isPaused = true;
    touchStartX = e.changedTouches[0].clientX;
    touchStartY = e.changedTouches[0].clientY;
  }, { passive: true });

  viewport.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) next();
      else prev();
    }
    setTimeout(() => { isPaused = false; }, 1200);
  }, { passive: true });

  if (prevBtn) prevBtn.addEventListener('click', prev);
  if (nextBtn) nextBtn.addEventListener('click', next);

  render();
  startAutoplay();
})();

/* =========================================================
   K2K GSAP SCROLLTRIGGER CORNER WINDMILL ROTATION
   ========================================================= */
(function initK2KCornerWindmill() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  const corner = document.getElementById('k2k-windmill-corner');
  const rotor = document.getElementById('k2k-windmill-rotor');
  if (!corner || !rotor) return;

  gsap.registerPlugin(ScrollTrigger);

  // Clean up any prior instance if re-initialized
  if (window.__k2kWindmillCtx) {
    window.__k2kWindmillCtx.revert();
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TARGET_OPACITY = 0.56;

  window.__k2kWindmillCtx = gsap.context(() => {
    const fadeOpacity = gsap.quickTo(corner, 'opacity', {
      duration: 0.35,
      ease: 'power2.out',
    });

    function syncVisibility() {
      const scrollY = window.scrollY || window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;
      const maxScroll = Math.max(1, docHeight - winHeight);

      // Fade in smoothly after scrolling past ~75% of the top hero fold
      const heroFadeStart = winHeight * 0.68;
      const heroFadeEnd = winHeight * 0.96;
      const inFactor = gsap.utils.clamp(
        0,
        1,
        (scrollY - heroFadeStart) / Math.max(1, heroFadeEnd - heroFadeStart)
      );

      // Fade out gently over the final 240px near the footer
      const remaining = maxScroll - scrollY;
      const outFactor = gsap.utils.clamp(0, 1, remaining / 240);

      fadeOpacity(TARGET_OPACITY * inFactor * outFactor);
    }

    // Track visibility across natural page scroll (no pinning)
    ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: syncVisibility,
      onRefresh: syncVisibility,
    });

    syncVisibility();

    // Disable rotor spinning if user prefers reduced motion
    if (prefersReducedMotion) {
      gsap.set(rotor, { rotation: 0, svgOrigin: '32 32' });
      return;
    }

    // Smooth scrub-linked rotation across total page scroll height
    gsap.to(rotor, {
      rotation: 900,
      svgOrigin: '32 32',
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
      },
    });
  }, corner);
})();