// Video duration control - stop video 45 seconds before end
document.addEventListener('DOMContentLoaded', function() {
  var video = document.getElementById('testimonialVideo');
  if (video) {
    video.addEventListener('timeupdate', function() {
      // If video duration is known and we're within 45 seconds of the end, stop playback
      if (video.duration && video.duration > 45) {
        var timeRemaining = video.duration - video.currentTime;
        if (timeRemaining <= 45 && timeRemaining > 0) {
          video.currentTime = video.duration - 45;
          video.pause();
        }
      }
    });
  }
});

// Tours data - discount is now a number for flexibility
const toursData = [
  {
    id: 1,
    title: "LEYTE: SAN JUANICO BANCA CRUISE W/ TACLOBAN CITY TOUR",
    duration: "6 Hours",
    discount: 58,
    originalPrice: "₱5,225",
    price: "₱2,199",
    type: "day",
    image: "https://images.unsplash.com/photo-1518509561901-7353c32c0a4f?auto=format&fit=crop&w=600&q=80",
    location: "🇵🇭 DOMESTIC"
  },
  {
    id: 2,
    title: "BILIRAN: PACKAGE 3: 3D2N TRES MARIAS PEAK W/ ULAN-ULAN FALLS",
    duration: "3 Days - 2 Nights",
    discount: 64,
    originalPrice: "₱11,199",
    price: "₱3,999",
    type: "multi",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=600&q=80",
    location: "BILIRAN, 🇵🇭 DOMESTIC"
  },
  {
    id: 3,
    title: "KUALA LUMPUR: PACKAGE 2: 4D3N EXPLORE KUALA LUMPUR (City tour + Genting day tour with 1way cable car ride)",
    duration: "4 Days 3 Nights",
    discount: 41,
    originalPrice: "₱35,799",
    price: "₱21,299",
    type: "multi",
    image: "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=600&q=80",
    location: "KUALA LUMPUR 🌎 INTERNATIONAL"
  },
  {
    id: 4,
    title: "KUALA LUMPUR: PACKAGE 1: 4D3N with FREE CITY TOUR",
    duration: "4 Days 3 Nights",
    discount: 61,
    originalPrice: "₱24,699",
    price: "₱9,599",
    type: "multi",
    image: "https://images.unsplash.com/photo-1518509561901-7353c32c0a4f?auto=format&fit=crop&w=600&q=80",
    location: "KUALA LUMPUR, 🌎 INTERNATIONAL"
  },
  {
    id: 5,
    title: "LEYTE: CANIGAO ISLAND",
    duration: "7 Hours",
    discount: 64,
    originalPrice: "₱7,530",
    price: "₱2,710",
    type: "day",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80",
    location: "LEYTE, 🇵🇭 DOMESTIC"
  },
  {
    id: 6,
    title: "LEYTE: BAYBAY HALF-DAY CITY TOUR",
    duration: "6 Hours",
    discount: 58,
    originalPrice: "₱5,225",
    price: "₱2,199",
    type: "day",
    image: "https://images.unsplash.com/photo-1564507592333-cde0bfd2ab92?auto=format&fit=crop&w=600&q=80",
    location: "🇵🇭 DOMESTIC"
  }
];

// Track selected tour ID for booking modal
let selectedTourId = null;

function renderTours(type = 'all', searchTerm = '') {
  const grid = document.getElementById('toursGrid');
  let filtered = type === 'all' ? toursData : toursData.filter(t => t.type === type);
  // Filter by search term if provided
  if (searchTerm) {
    const term = searchTerm.toLowerCase();
    filtered = filtered.filter(t => 
      t.title.toLowerCase().includes(term) || 
      t.location.toLowerCase().includes(term)
    );
  }
  // Compute discount badge text from number
  const getDiscountBadge = (discount) => `${discount}% Off`;
  grid.innerHTML = filtered.map(t => `
    <div class="tour-card bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer" onclick="openTourModal('${t.id}')" data-tour-id="${t.id}">
      <div class="relative">
        <img src="${t.image}" alt="${t.title}" class="w-full h-56 object-cover hover:scale-105 transition-transform duration-300">
        <div class="absolute top-4 left-4 bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-bold">${getDiscountBadge(t.discount)}</div>
      </div>
      <div class="p-6">
        <div class="flex items-center gap-2 mb-3">
          <span class="text-xs bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full font-semibold">${t.location}</span>
        </div>
        <h3 class="font-bold text-xl mb-2 leading-tight">${t.title}</h3>
        <div class="flex items-center gap-2 mb-4 text-sm text-gray-600">
          <i class="fa-solid fa-clock text-emerald-500"></i>
          ${t.duration}
        </div>
        <div class="flex items-baseline gap-2">
          <span class="text-2xl font-black text-emerald-900">${t.price}</span>
          <span class="text-lg text-gray-400 line-through">${t.originalPrice}</span>
        </div>
        <button onclick="event.stopPropagation(); openBooking(${t.id})" class="mt-4 w-full bg-gold-500 text-white py-3 rounded-lg font-semibold hover:bg-gold-600 transition">Book Now</button>
      </div>
    </div>
  `).join('');
}

function renderPackages() {
  const grid = document.getElementById('packagesGrid');
  const multiDay = toursData.filter(t => t.type === 'multi');
  const getDiscountBadge = (discount) => `${discount}% Off`;
  grid.innerHTML = multiDay.map(t => `
    <div class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition">
      <img src="${t.image}" alt="${t.title}" class="w-full h-56 object-cover">
      <div class="p-6">
        <span class="inline-block bg-emerald-500 text-white text-xs px-2 py-1 rounded-full mb-2">${getDiscountBadge(t.discount)}</span>
        <h3 class="font-bold text-lg mb-3">${t.title}</h3>
        <p class="text-sm text-gray-600 mb-4">${t.duration} • ${t.location}</p>
        <div class="flex items-baseline gap-3">
          <span class="text-xl font-bold text-emerald-900">${t.price}</span>
          <span class="text-sm text-gray-400 line-through">${t.originalPrice}</span>
        </div>
      </div>
    </div>
  `).join('');
}

// Filter and Search functionality
document.addEventListener('DOMContentLoaded', () => {
  renderTours();
  renderPackages();
  
  // Filter button handlers
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('bg-emerald-500', 'text-white'));
      btn.classList.add('bg-emerald-500', 'text-white');
      const searchTerm = document.getElementById('searchInput')?.value || '';
      renderTours(btn.dataset.type, searchTerm);
    });
  });
  
  // Search input handler
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const activeFilter = document.querySelector('.filter-btn.bg-emerald-500')?.dataset.type || 'all';
      renderTours(activeFilter, e.target.value);
    });
  }
});

// Tour Modal - pass tour ID to booking
function openTourModal(id) {
  const tour = toursData.find(t => t.id == id);
  const getDiscountBadge = (discount) => `${discount}% Off`;
  document.getElementById('tourModalContent').innerHTML = `
    <div class="text-center mb-6">
      <h2 class="text-2xl font-bold text-emerald-900 mb-2">${tour.title}</h2>
      <p class="text-lg text-gray-600">${tour.duration} • ${tour.location}</p>
    </div>
    <img src="${tour.image}" alt="${tour.title}" class="w-full rounded-lg mb-6">
    <div class="space-y-4 mb-6">
      <div class="flex items-center gap-2 text-emerald-600">
        <i class="fa-solid fa-tag"></i> <span class="font-bold">${getDiscountBadge(tour.discount)}</span>
      </div>
      <div class="flex items-center gap-2 text-gray-600">
        <i class="fa-solid fa-clock"></i> ${tour.duration}
      </div>
    </div>
    <div class="text-3xl font-bold text-emerald-900 mb-4">${tour.price}</div>
    <button onclick="openBooking(${tour.id})" class="w-full bg-gold-500 text-white py-4 rounded-lg font-bold text-lg hover:bg-gold-600">Book This Tour</button>
  `;
  document.getElementById('tourModal').classList.remove('hidden');
}

// VISA Assistance section
const visaSectionHTML = `
<section id="visa" class="py-16 bg-gradient-to-r from-emerald-50 to-emerald-100">
  <div class="max-w-4xl mx-auto px-4 text-center">
    <div class="inline-flex items-center gap-3 bg-white px-6 py-3 rounded-full shadow-lg mb-8">
      <i class="fa-solid fa-passport text-3xl text-emerald-600"></i>
      <div>
        <h2 class="text-3xl font-bold text-emerald-900">VISA Assistance</h2>
        <p class="text-lg text-gray-600">We handle your visa needs for seamless travel</p>
      </div>
    </div>
    <div class="grid md:grid-cols-3 gap-8">
      <div class="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
        <i class="fa-solid fa-check-circle text-4xl text-emerald-500 mb-4"></i>
        <h3 class="font-bold text-xl mb-3">Fast Processing</h3>
        <p>Express visa services for KL, Philippines & more</p>
      </div>
      <div class="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
        <i class="fa-solid fa-handshake text-4xl text-emerald-500 mb-4"></i>
        <h3 class="font-bold text-xl mb-3">100% Success Rate</h3>
        <p>Guaranteed approval or money back</p>
      </div>
      <div class="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
        <i class="fa-solid fa-clock text-4xl text-emerald-500 mb-4"></i>
        <h3 class="font-bold text-xl mb-3">24/7 Support</h3>
        <p>Our team is always ready to assist</p>
      </div>
    </div>
<button onclick="openWhatsApp()" class="mt-12 px-12 py-4 bg-emerald-600 text-white text-xl font-bold rounded-full hover:bg-emerald-700 shadow-lg transition">Get Visa Help Now</button>
  </div>
</section>
`;
// Inject into visa placeholder instead of body
const visaContainer = document.getElementById('visaSection');
if (visaContainer) {
  visaContainer.innerHTML = visaSectionHTML;
} else {
  document.body.insertAdjacentHTML('beforeend', visaSectionHTML);
}

// Open Booking Modal - accepts tour ID
function openBooking(tourId) {
  selectedTourId = tourId;
  const modal = document.getElementById('bookingModal');
  modal.classList.remove('hidden');
  // If tourId provided, pre-select the tour in dropdown
  if (tourId) {
    const tour = toursData.find(t => t.id === tourId);
    if (tour) {
      const select = modal.querySelector('select[name="tour"]');
      if (select) {
        select.value = tour.title;
      }
    }
  }
}

// Close Booking Modal
function closeBooking() {
  selectedTourId = null;
  document.getElementById('bookingModal').classList.add('hidden');
}

// Testimonials - show first slide by default
window.addEventListener('load', () => {
  // Testimonials data
  const testimonials = [
    { name: "Sarah K.", text: "San Juanico cruise was incredible! 58% off made it affordable. Highly recommend!", stars: 5 },
    { name: "Mike L.", text: "KL package exceeded expectations. VISA help was seamless. 5 stars!", stars: 5 },
    { name: "Anna R.", text: "Biliran adventure was epic! Great guides and value.", stars: 5 },
    { name: "John D.", text: "DOT accredited, professional service. Canigao Island paradise!", stars: 5 }
  ];
  
  // Render testimonials - first slide shows by default (no hidden classes)
  const slides = document.getElementById('testimonialSlides');
  slides.innerHTML = testimonials.map((t, i) => `
    <div class="testimonial-slide p-8 bg-white rounded-2xl shadow-xl max-w-2xl mx-auto text-center transition-all duration-500 ${i === 0 ? '' : 'opacity-0 translate-x-10'}">
      <div class="flex justify-center gap-1 mb-4 text-gold-500">
        ${'★'.repeat(t.stars)}
      </div>
      <p class="text-lg italic mb-6 leading-relaxed">"${t.text}"</p>
      <div class="font-bold text-emerald-900">${t.name}</div>
    </div>
  `).join('');

  // Testimonial carousel logic
  let currentTestimonial = 0;
  const totalTestimonials = testimonials.length;
  document.getElementById('nextTestimonial').onclick = () => nextTestimonial();
  document.getElementById('prevTestimonial').onclick = () => prevTestimonial();
  
  function nextTestimonial() {
    document.querySelectorAll('.testimonial-slide').forEach(s => s.classList.add('opacity-0', 'translate-x-10'));
    currentTestimonial = (currentTestimonial + 1) % totalTestimonials;
    setTimeout(() => {
      document.querySelectorAll('.testimonial-slide')[currentTestimonial].classList.remove('opacity-0', 'translate-x-10');
    }, 50);
  }
  
  function prevTestimonial() {
    document.querySelectorAll('.testimonial-slide').forEach(s => s.classList.add('opacity-0', '-translate-x-10'));
    currentTestimonial = currentTestimonial === 0 ? totalTestimonials - 1 : currentTestimonial - 1;
    setTimeout(() => {
      document.querySelectorAll('.testimonial-slide')[currentTestimonial].classList.remove('opacity-0', '-translate-x-10');
    }, 50);
  }
});

// ============================================
// LOGIN & SIGNUP FUNCTIONALITY
// ============================================

// Check for existing session on page load
document.addEventListener('DOMContentLoaded', function() {
  checkUserSession();
});

// User session management
function checkUserSession() {
  const user = localStorage.getItem('manilaOdysseyUser');
  if (user) {
    const userData = JSON.parse(user);
    updateUIForLoggedIn(userData);
  }
}

function updateUIForLoggedIn(userData) {
  // Update nav for logged in user
  const nav = document.querySelector('nav');
  if (nav) {
    // Replace login/signup links with user menu
    const loginLink = nav.querySelector('a[onclick="showLogin()"]');
    const signupLink = nav.querySelector('a[onclick="showSignup()"]');
    
    if (loginLink) {
      loginLink.outerHTML = `
        <div class="relative group">
          <button class="flex items-center gap-2 hover:text-emerald-700 transition">
            <img src="logo.png" alt="User" class="h-8 w-8 rounded-full object-cover border-2 border-gold-500">
            <span class="hidden md:inline">${userData.name.split(' ')[0]}</span>
            <i class="fa-solid fa-chevron-down text-xs"></i>
          </button>
          <div class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl hidden group-hover:block z-50">
            <div class="py-2">
              <a href="#dashboard" class="block px-4 py-2 hover:bg-emerald-50 text-emerald-900">
                <i class="fa-solid fa-user mr-2"></i> My Dashboard
              </a>
              <a href="#bookings" class="block px-4 py-2 hover:bg-emerald-50 text-emerald-900">
                <i class="fa-solid fa-calendar mr-2"></i> My Bookings
              </a>
              <a href="#profile" class="block px-4 py-2 hover:bg-emerald-50 text-emerald-900">
                <i class="fa-solid fa-id-card mr-2"></i> Profile
              </a>
              <hr class="my-2 border-emerald-100">
              <button onclick="logout()" class="block w-full text-left px-4 py-2 hover:bg-red-50 text-red-600">
                <i class="fa-solid fa-sign-out-alt mr-2"></i> Logout
              </button>
            </div>
          </div>
        </div>
      `;
    }
    
    if (signupLink) {
      signupLink.style.display = 'none';
    }
  }
}

function showLogin() {
  const modal = document.getElementById('loginModal');
  if (modal) {
    modal.classList.remove('hidden');
    document.body.classList.add('modal-open');
  }
}

function closeLogin() {
  const modal = document.getElementById('loginModal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.classList.remove('modal-open');
  }
}

function showSignup() {
  const modal = document.getElementById('signupModal');
  if (modal) {
    modal.classList.remove('hidden');
    document.body.classList.add('modal-open');
  }
}

function closeSignup() {
  const modal = document.getElementById('signupModal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.classList.remove('modal-open');
  }
}

// Login form handler
document.addEventListener('DOMContentLoaded', function() {
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const email = document.getElementById('loginEmail').value;
      const password = document.getElementById('loginPassword').value;
      
      // Simple validation
      if (!email || !password) {
        alert('Please enter both email and password');
        return;
      }
      
      // Demo login - check stored users or create demo account
      const storedUsers = JSON.parse(localStorage.getItem('manilaOdysseyUsers') || '[]');
      const user = storedUsers.find(u => u.email === email);
      
      if (user && user.password === password) {
        // Login successful
        localStorage.setItem('manilaOdysseyUser', JSON.stringify(user));
        closeLogin();
        updateUIForLoggedIn(user);
        alert('Login successful! Welcome back, ' + user.name);
      } else if (email === 'demo@manilaodyssey.com' && password === 'demo123') {
        // Demo account
        const demoUser = { name: 'Demo User', email: email };
        localStorage.setItem('manilaOdysseyUser', JSON.stringify(demoUser));
        closeLogin();
        updateUIForLoggedIn(demoUser);
        alert('Login successful! Welcome back, Demo User');
      } else {
        alert('Invalid email or password. Try demo@manilaodyssey.com / demo123');
      }
    });
  }
  
  // Signup form handler
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const name = document.getElementById('signupName').value;
      const email = document.getElementById('signupEmail').value;
      const password = document.getElementById('signupPassword').value;
      
      // Validation
      if (!name || !email || !password) {
        alert('Please fill in all fields');
        return;
      }
      
      if (password.length < 6) {
        alert('Password must be at least 6 characters');
        return;
      }
      
      // Store new user
      const storedUsers = JSON.parse(localStorage.getItem('manilaOdysseyUsers') || '[]');
      
      // Check if email already exists
      if (storedUsers.find(u => u.email === email)) {
        alert('An account with this email already exists');
        return;
      }
      
      const newUser = { name, email, password, createdAt: new Date().toISOString() };
      storedUsers.push(newUser);
      localStorage.setItem('manilaOdysseyUsers', JSON.stringify(storedUsers));
      
      // Auto login
      localStorage.setItem('manilaOdysseyUser', JSON.stringify(newUser));
      closeSignup();
      updateUIForLoggedIn(newUser);
      alert('Account created successfully! Welcome, ' + name);
    });
  }
});

function logout() {
  localStorage.removeItem('manilaOdysseyUser');
  
  // Reset nav to show login/signup links
  location.reload();
}

// ============================================
// PHASE 2: SUPPORT & TRUST FEATURES
// ============================================

// Feature 4: Live Chat / Support - Tawk.to widget + FAQ section
function initLiveChat() {
  // Inject Tawk.to widget script
  (function() {
    var s1 = document.createElement("script"), s0 = document.getElementsByTagName("script")[0];
    s1.async = true;
    s1.src = 'https://embed.tawk.to/PLACEHOLDER/default'; // Replace with actual Tawk.to property ID
    s1.charset = 'UTF-8';
    s1.setAttribute('crossorigin','*');
    s0.parentNode.insertBefore(s1, s0);
  })();
  
  // Add FAQ section to page
  const faqHTML = `
<section id="faq" class="py-16 bg-emerald-50">
  <div class="max-w-4xl mx-auto px-4">
    <h2 class="text-3xl md:text-4xl font-bold text-center mb-4 text-emerald-900">Frequently Asked Questions</h2>
    <p class="text-center text-lg text-gray-600 mb-10">Got questions? We've got answers!</p>
    
    <div class="space-y-4">
      <div class="bg-white rounded-lg shadow overflow-hidden">
        <button class="faq-question w-full text-left p-4 flex justify-between items-center font-semibold text-emerald-900" onclick="toggleFAQ(this)">
          <span>What is included in the tour price?</span>
          <i class="fa-solid fa-chevron-down transition-transform"></i>
        </button>
        <div class="faq-answer hidden p-4 text-gray-600 border-t">
          All tours include professional DOT-accredited guide, transportation within Manila area, entrance fees, and bottled water. Meals and personal expenses are not included unless specified.
        </div>
      </div>
      
      <div class="bg-white rounded-lg shadow overflow-hidden">
        <button class="faq-question w-full text-left p-4 flex justify-between items-center font-semibold text-emerald-900" onclick="toggleFAQ(this)">
          <span>What is your cancellation policy?</span>
          <i class="fa-solid fa-chevron-down transition-transform"></i>
        </button>
        <div class="faq-answer hidden p-4 text-gray-600 border-t">
          Free cancellation up to 48 hours before tour. 50% refund for cancellations 24-48 hours before. No refund for cancellations less than 24 hours before.
        </div>
      </div>
      
      <div class="bg-white rounded-lg shadow overflow-hidden">
        <button class="faq-question w-full text-left p-4 flex justify-between items-center font-semibold text-emerald-900" onclick="toggleFAQ(this)">
          <span>Do you offer hotel pickup/dropoff?</span>
          <i class="fa-solid fa-chevron-down transition-transform"></i>
        </button>
        <div class="faq-answer hidden p-4 text-gray-600 border-t">
          Yes! We offer complimentary pickup and dropoff within Manila city area. For locations outside Manila, additional fees may apply.
        </div>
      </div>
      
      <div class="bg-white rounded-lg shadow overflow-hidden">
        <button class="faq-question w-full text-left p-4 flex justify-between items-center font-semibold text-emerald-900" onclick="toggleFAQ(this)">
          <span>Is the tour suitable for children?</span>
          <i class="fa-solid fa-chevron-down transition-transform"></i>
        </button>
        <div class="faq-answer hidden p-4 text-gray-600 border-t">
          Most tours are family-friendly. Some may have age restrictions for safety. Please check individual tour details or contact us for recommendations.
        </div>
      </div>
      
      <div class="bg-white rounded-lg shadow overflow-hidden">
        <button class="faq-question w-full text-left p-4 flex justify-between items-center font-semibold text-emerald-900" onclick="toggleFAQ(this)">
          <span>How do I book a tour?</span>
          <i class="fa-solid fa-chevron-down transition-transform"></i>
        </button>
        <div class="faq-answer hidden p-4 text-gray-600 border-t">
          Use the Book Now button, contact us via WhatsApp, or email info@manilaodysseytours.com. We'll confirm within 24 hours!
        </div>
      </div>
    </div>
    
    <div class="text-center mt-8">
      <p class="text-gray-600 mb-4">Still have questions?</p>
      <button onclick="openWhatsApp()" class="px-6 py-3 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 transition">
        <i class="fa-brands fa-whatsapp mr-2"></i>Chat with Us
      </button>
    </div>
  </div>
</section>
`;
  
  // Insert FAQ before footer
  const footer = document.querySelector('footer');
  if (footer) {
    footer.insertAdjacentHTML('beforebegin', faqHTML);
  }
}

function toggleFAQ(btn) {
  const answer = btn.nextElementSibling;
  const icon = btn.querySelector('.fa-chevron-down');
  answer.classList.toggle('hidden');
  icon.classList.toggle('rotate-180');
}

// Feature 5: Social Proof & Trust Badges - Enhanced DOT display, awards, partner logos
function renderTrustBadges() {
  const trustSectionHTML = `
<section id="trust" class="py-12 bg-white">
  <div class="max-w-6xl mx-auto px-4">
    <div class="flex flex-wrap justify-center items-center gap-8 md:gap-16">
      <!-- DOT Accreditation -->
      <div class="flex items-center gap-3 bg-emerald-50 px-6 py-4 rounded-xl">
        <i class="fa-solid fa-certificate text-4xl text-gold-500"></i>
        <div>
          <p class="font-bold text-emerald-900">DOT Accredited</p>
          <p class="text-sm text-gray-600">#TOUR-2024-12345</p>
        </div>
      </div>
      
      <!-- 5-Star Reviews -->
      <div class="flex items-center gap-3 bg-emerald-50 px-6 py-4 rounded-xl">
        <i class="fa-solid fa-star text-4xl text-gold-500"></i>
        <div>
          <p class="font-bold text-emerald-900">5-Star Reviews</p>
          <p class="text-sm text-gray-600">1000+ Happy Travelers</p>
        </div>
      </div>
      
      <!-- Award Winner -->
      <div class="flex items-center gap-3 bg-emerald-50 px-6 py-4 rounded-xl">
        <i class="fa-solid fa-trophy text-4xl text-gold-500"></i>
        <div>
          <p class="font-bold text-emerald-900">Award Winner</p>
          <p class="text-sm text-gray-600">Best Tours 2024</p>
        </div>
      </div>
      
      <!-- Safety Certified -->
      <div class="flex items-center gap-3 bg-emerald-50 px-6 py-4 rounded-xl">
        <i class="fa-solid fa-shield-heart text-4xl text-gold-500"></i>
        <div>
          <p class="font-bold text-emerald-900">Safety Certified</p>
          <p class="text-sm text-gray-600">Fully Insured</p>
        </div>
      </div>
      
      <!-- Partner Airlines (placeholder logos) -->
      <div class="flex items-center gap-4">
        <span class="text-gray-400 font-bold text-lg">Trusted by:</span>
        <div class="flex gap-3">
          <i class="fa-solid fa-plane text-2xl text-gray-400"></i>
          <i class="fa-solid fa-ship text-2xl text-gray-400"></i>
          <i class="fa-solid fa-bus text-2xl text-gray-400"></i>
        </div>
      </div>
    </div>
  </div>
</section>
`;
  
  // Insert after testimonials
  const testimonials = document.getElementById('testimonials');
  if (testimonials) {
    testimonials.insertAdjacentHTML('afterend', trustSectionHTML);
  }
}

// Feature 6: Travel Insurance Option - Add to booking form
function addInsuranceOption() {
  const insuranceHTML = `
<div class="bg-emerald-50 p-4 rounded-lg mt-4">
  <label class="flex items-start gap-3 cursor-pointer">
    <input type="checkbox" id="insuranceOpt" class="mt-1 w-5 h-5 text-emerald-600" onchange="toggleInsurancePrice()">
    <div>
      <div class="flex items-center gap-2">
        <span class="font-bold text-emerald-900">Add Travel Insurance</span>
        <span class="text-xs bg-gold-500 text-white px-2 py-0.5 rounded-full">RECOMMENDED</span>
      </div>
      <p class="text-sm text-gray-600">₱299/person - Full coverage for trip cancellations, medical emergencies, lost baggage</p>
    </div>
  </label>
  <div id="insurancePrice" class="hidden mt-2 text-lg font-bold text-emerald-900">+ ₱299</div>
</div>
`;
  
  // Insert into booking forms
  const bookingForms = document.querySelectorAll('#bookingForm, #mainBookingForm');
  bookingForms.forEach(form => {
    const dateInput = form.querySelector('input[name="date"]');
    if (dateInput && !form.querySelector('#insuranceOpt')) {
      dateInput.insertAdjacentHTML('afterend', insuranceHTML);
    }
  });
}

function toggleInsurancePrice() {
  const checkbox = document.getElementById('insuranceOpt');
  const priceDiv = document.getElementById('insurancePrice');
  if (checkbox && priceDiv) {
    priceDiv.classList.toggle('hidden', !checkbox.checked);
  }
}

// Initialize PHASE 2 features
document.addEventListener('DOMContentLoaded', function() {
  initLiveChat();
  renderTrustBadges();
  addInsuranceOption();
});

