window.LamboContact = (function() {
  const form = document.getElementById('test-drive-form');
  const successEl = document.getElementById('form-success');

  function init() {
    if (!form) return;

    setupFloatingLabels();
    setupFormSubmit();
    setupSeeMoreButtons();
  }

  function setupFloatingLabels() {
    const inputs = form.querySelectorAll('.form-input');
    inputs.forEach(input => {
      input.addEventListener('input', () => {
        const group = input.closest('.form-group');
        if (input.value.trim()) {
          group.classList.add('has-value');
        } else {
          group.classList.remove('has-value');
        }
      });

      input.addEventListener('blur', () => {
        if (input.type === 'email' && input.value) {
          validateEmail(input);
        }
      });
    });
  }

  function validateEmail(input) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const group = input.closest('.form-group');
    if (!emailRegex.test(input.value)) {
      group.style.borderColor = '#ff4444';
      return false;
    } else {
      group.style.borderColor = '';
      return true;
    }
  }

  function setupFormSubmit() {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = form.querySelector('#form-name');
      const emailInput = form.querySelector('#form-email');

      if (!nameInput.value.trim()) {
        nameInput.closest('.form-group').style.borderColor = '#ff4444';
        return;
      }
      if (!validateEmail(emailInput)) return;

      const submitBtn = form.querySelector('.form-btn');
      submitBtn.textContent = 'SENDING...';
      submitBtn.disabled = true;

      setTimeout(() => {
        if (successEl) {
          successEl.classList.add('show');

          gsap.from('.success-icon', {
            scale: 0,
            rotation: -180,
            duration: 0.6,
            ease: 'back.out(1.7)'
          });

          gsap.from('.success-text', {
            y: 20,
            opacity: 0,
            duration: 0.4,
            delay: 0.3
          });
        }

        setTimeout(() => {
          form.reset();
          form.querySelectorAll('.form-group').forEach(g => g.classList.remove('has-value'));
          submitBtn.textContent = 'TEST DRIVE';
          submitBtn.disabled = false;

          if (successEl) {
            successEl.classList.remove('show');
          }
        }, 2500);
      }, 800);
    });
  }

  function setupSeeMoreButtons() {
    document.querySelectorAll('.feature-more').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const featureItem = btn.closest('.feature-item');
        const featureName = featureItem.querySelector('.feature-name').textContent;

        const overlay = document.createElement('div');
        overlay.className = 'feature-overlay';
        overlay.innerHTML = `
          <div class="feature-overlay-content">
            <h3>${featureName}</h3>
            <p>Detailed information about this feature would appear here. This overlay provides an expanded view of the selected system with technical diagrams, performance data, and real-world applications.</p>
            <button class="btn-outline overlay-close">CLOSE</button>
          </div>
        `;

        document.body.appendChild(overlay);

        gsap.from(overlay, { opacity: 0, duration: 0.3 });
        gsap.from('.feature-overlay-content', {
          y: 40,
          opacity: 0,
          duration: 0.5,
          delay: 0.1,
          ease: 'power3.out'
        });

        overlay.querySelector('.overlay-close').addEventListener('click', () => {
          gsap.to(overlay, {
            opacity: 0,
            duration: 0.3,
            onComplete: () => overlay.remove()
          });
        });

        overlay.addEventListener('click', (ev) => {
          if (ev.target === overlay) {
            gsap.to(overlay, {
              opacity: 0,
              duration: 0.3,
              onComplete: () => overlay.remove()
            });
          }
        });
      });
    });
  }

  return { init };
})();
