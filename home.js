/* =============================================
   SKYGATE AIRPORT — HOME PAGE JAVASCRIPT
============================================= */

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  const backTop = document.getElementById('backTop');

  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  if (window.scrollY > 500) {
    backTop.classList.add('visible');
  } else {
    backTop.classList.remove('visible');
  }
});

// Set Today's Date as Default
document.addEventListener('DOMContentLoaded', () => {
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('depDate').value = today;

  // Initialize Stats Counter
  initStats();
});

// Mobile Menu Toggle
function toggleMenu() {
  const navLinks = document.getElementById('navLinks');
  if (navLinks.style.display === 'flex') {
    navLinks.style.display = 'none';
  } else {
    navLinks.style.display = 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '100%';
    navLinks.style.left = '0';
    navLinks.style.width = '100%';
    navLinks.style.background = '#ffffff';
    navLinks.style.padding = '20px';
    navLinks.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';

    // Fix color for links in mobile menu
    const links = navLinks.querySelectorAll('.nav-a');
    links.forEach(link => {
      link.style.color = '#0f172a'; // dark-900
      link.style.display = 'block';
      link.style.padding = '12px 0';
      link.style.borderBottom = '1px solid #f1f5f9';
    });
  }
}

// Search Widget Tabs
function setTrip(type) {
  // Update Active Tab
  document.querySelectorAll('.trip-tab').forEach(t => t.classList.remove('active'));

  const retDate = document.getElementById('retDateField');

  if (type === 'one') {
    document.getElementById('tabOne').classList.add('active');
    retDate.style.display = 'none';
  } else if (type === 'round') {
    document.getElementById('tabRound').classList.add('active');
    retDate.style.display = 'flex';
  } else {
    document.getElementById('tabMulti').classList.add('active');
    retDate.style.display = 'none';
    showToast('Multi-city routing added to search options');
  }
}

// Swap Cities
function swapCities() {
  const from = document.getElementById('fromCity');
  const to = document.getElementById('toCity');
  const temp = from.value;
  from.value = to.value;
  to.value = temp;

  // Animation
  from.parentElement.style.transform = 'scale(0.95)';
  to.parentElement.style.transform = 'scale(0.95)';
  setTimeout(() => {
    from.parentElement.style.transform = 'scale(1)';
    to.parentElement.style.transform = 'scale(1)';
  }, 150);
}

// Passenger Dropdown
let pax = { adult: 1, child: 0, infant: 0 };

function togglePassengers() {
  const drop = document.getElementById('paxDropdown');
  drop.classList.toggle('show');
  updatePaxDisplay();
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
  const drop = document.getElementById('paxDropdown');
  const trigger = document.getElementById('paxDisplay').parentElement;

  if (drop.classList.contains('show') && !drop.contains(e.target) && !trigger.contains(e.target)) {
    drop.classList.remove('show');
  }
});

function changePax(type, change) {
  const newVal = pax[type] + change;

  // Limits
  if (type === 'adult' && newVal < 1) return; // Min 1 adult
  if (newVal < 0) return; // Cannot be negative
  if (type === 'infant' && newVal > pax.adult) {
    showToast('Cannot have more infants than adults');
    return;
  }

  const total = pax.adult + pax.child + pax.infant + change;
  if (total > 9) {
    showToast('Maximum 9 passengers allowed per booking');
    return;
  }

  pax[type] = newVal;
  document.getElementById(`${type}Count`).textContent = pax[type];
  updatePaxDisplay();
}

function updatePaxDisplay() {
  const total = pax.adult + pax.child + pax.infant;
  const label = total === 1 ? '1 Passenger' : `${total} Passengers`;
  document.getElementById('paxDisplay').textContent = label;
}

// Search Flight Action
function searchFlights() {
  const from = document.getElementById('fromCity').value;
  const to = document.getElementById('toCity').value;
  const date = document.getElementById('depDate').value;

  if (!from || !to) {
    showToast('Please select both origin and destination');
    return;
  }

  const btn = document.querySelector('.search-btn');
  const ogText = btn.innerHTML;

  btn.innerHTML = '<span>⏳ Searching 85+ Airlines...</span>';
  btn.style.opacity = '0.8';

  setTimeout(() => {
    btn.innerHTML = ogText;
    btn.style.opacity = '1';
    showToast(`Found 42 flights from ${from.split(' ')[0]} to ${to.split(' ')[0]}!`);
  }, 1500);
}

// Book Deal
function bookDeal(card) {
  const route = card.querySelector('.deal-route').textContent.replace(/[^A-Z]/g, '');
  const price = card.querySelector('.deal-price').textContent;
  showToast(`Starting booking for ${route.slice(0, 3)} to ${route.slice(3, 6)} at ${price}`);
}

// Select Destination
function selectDest(city) {
  document.getElementById('toCity').value = city;
  window.scrollTo({ top: 0, behavior: 'smooth' });
  showToast(`${city} selected as destination. Choose dates to fly!`);
}

// Newsletter
function subscribeNewsletter(e) {
  e.preventDefault();
  const input = e.target.querySelector('input');

  if (input.value) {
    const btn = e.target.querySelector('button');
    const ogText = btn.innerHTML;

    btn.innerHTML = 'Subscribing...';

    setTimeout(() => {
      btn.innerHTML = 'Subscribed! ✓';
      btn.style.background = '#10b981'; // success color
      input.value = '';
      showToast('Thanks for subscribing! Check your email for a 10% welcome discount.');

      setTimeout(() => {
        btn.innerHTML = ogText;
        btn.style.background = '';
      }, 3000);
    }, 1000);
  }
}

// Stats Counter Animation
function initStats() {
  const stats = document.querySelectorAll('.stat-num');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.getAttribute('data-target'));
        animateValue(entry.target, 0, target, 2000);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  stats.forEach(stat => observer.observe(stat));
}

function animateValue(obj, start, end, duration) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);

    // Easing Out
    const easeProgress = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(easeProgress * (end - start) + start);

    // Format number with commas
    obj.innerHTML = current.toLocaleString() + (end > 1000000 ? '+' : '');

    if (progress < 1) {
      window.requestAnimationFrame(step);
    } else {
      // Final format
      if (end === 99) obj.innerHTML = '99%';
      else obj.innerHTML = end.toLocaleString() + '+';
    }
  };
  window.requestAnimationFrame(step);
}

// Toast Notification System
function showToast(message) {
  const toast = document.getElementById('homeToast');
  const msg = document.getElementById('homeToastMsg');

  msg.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
}
