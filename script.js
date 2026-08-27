document.addEventListener('DOMContentLoaded', () => {
    // Handle contact form submission
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
  
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
  
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const destination = document.getElementById('destination').value.trim();
  
        if (!name || !email) {
          formStatus.textContent = 'Please fill out all required fields.';
          formStatus.className = 'form-status error';
          return;
        }
  
        // Simulated success state
        formStatus.textContent = `Thank you, ${name}! Your inquiry for ${destination || 'your dream trip'} has been received.`;
        formStatus.className = 'form-status success';
  
        contactForm.reset();
  
        setTimeout(() => {
          formStatus.textContent = '';
          formStatus.className = 'form-status';
        }, 5000);
      });
    }
  
    // Smooth scroll offset handling for sticky navbar
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
  
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }
      });
    });
  });
  
  // Modal / Route info handler
  function openDetails(destinationName) {
    alert(`Detailed itinerary for "${destinationName}" is loaded! You can customize this modal or redirect to a subpage.`);
  }