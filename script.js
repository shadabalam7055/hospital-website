document.addEventListener('DOMContentLoaded', () => {

  // --- 1. Preloader ---
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    preloader.classList.add('hide');
  });
  // Fallback in case load event already fired or delayed
  setTimeout(() => {
    if (!preloader.classList.contains('hide')) {
      preloader.classList.add('hide');
    }
  }, 1500);


  // --- 2. Sticky Header & Back to Top Button ---
  const header = document.getElementById('header');
  const backToTopBtn = document.getElementById('backToTopBtn');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('sticky');
    } else {
      header.classList.remove('sticky');
    }

    if (window.scrollY > 300) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });


  // --- 3. Mobile Menu Toggle ---
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileOverlay = document.getElementById('mobile-overlay');

  function toggleMobileMenu() {
    mobileMenuBtn.classList.toggle('active');
    mobileNav.classList.toggle('active');
    mobileOverlay.classList.toggle('active');
  }

  function closeMobileMenu() {
    mobileMenuBtn.classList.remove('active');
    mobileNav.classList.remove('active');
    mobileOverlay.classList.remove('active');
  }

  mobileMenuBtn.addEventListener('click', toggleMobileMenu);
  mobileOverlay.addEventListener('click', closeMobileMenu);

  // Close mobile nav when link is clicked
  const mobileNavLinks = mobileNav.querySelectorAll('a');
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });


  // --- 4. Active Link Highlight on Scroll ---
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-nav a');

  function highlightNavOnScroll() {
    const scrollY = window.scrollY;
    
    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120; // offset for sticky navbar
      const sectionId = section.getAttribute('id');
      
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightNavOnScroll);


  // --- 5. FAQ Accordion ---
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const headerElement = item.querySelector('.faq-header');
    const bodyElement = item.querySelector('.faq-body');

    headerElement.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close other open FAQ items for cleaner layout
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
          otherItem.querySelector('.faq-body').style.maxHeight = null;
        }
      });

      // Toggle current FAQ item
      if (isActive) {
        item.classList.remove('active');
        bodyElement.style.maxHeight = null;
      } else {
        item.classList.add('active');
        bodyElement.style.maxHeight = bodyElement.scrollHeight + 'px';
      }
    });
  });


  // --- 6. Form Submission & Custom Success Popup ---
  const appointmentForm = document.getElementById('appointmentForm');
  const successModal = document.getElementById('successModal');
  const closeModalBtn = document.getElementById('closeModalBtn');

  // Modal detail elements
  const summaryName = document.getElementById('summaryName');
  const summaryDept = document.getElementById('summaryDept');
  const summaryDoc = document.getElementById('summaryDoc');
  const summaryDate = document.getElementById('summaryDate');
  const summaryTime = document.getElementById('summaryTime');
  const summaryType = document.getElementById('summaryType');

  appointmentForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Collect values
    const name = document.getElementById('patientName').value;
    const phone = document.getElementById('patientPhone').value;
    const email = document.getElementById('patientEmail').value;
    const department = document.getElementById('departmentSelect').value;
    const doctor = document.getElementById('doctorSelect').value;
    const date = document.getElementById('appointmentDate').value;
    const time = document.getElementById('appointmentTime').value;

    // Determine type
    const isOnlineConsult = (department === 'OnlineConsultation' || doctor === 'Online Consultation');
    const consultTypeText = isOnlineConsult ? 'Virtual (Video Call)' : 'In-Person Visit';

    // Populate modal summary
    summaryName.textContent = name;
    summaryDept.textContent = department;
    summaryDoc.textContent = doctor;
    summaryDate.textContent = date;
    summaryTime.textContent = time;
    summaryType.textContent = consultTypeText;

    // Show custom modal
    successModal.classList.add('active');

    // Reset Form
    appointmentForm.reset();
  });

  closeModalBtn.addEventListener('click', () => {
    successModal.classList.remove('active');
  });

  // Close modal when clicking outside content area
  successModal.addEventListener('click', (e) => {
    if (e.target === successModal) {
      successModal.classList.remove('active');
    }
  });

  // Set min date for datepicker to today
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('appointmentDate').setAttribute('min', today);
});

// --- 7. Global Form Helper Functions ---
// These are called from inline elements (e.g. Doctor card buttons)

function selectDoctor(doctorName, departmentName) {
  const deptSelect = document.getElementById('departmentSelect');
  const docSelect = document.getElementById('doctorSelect');

  if (deptSelect && docSelect) {
    // Wait for DOM or apply immediately
    deptSelect.value = departmentName;
    docSelect.value = doctorName;
  }
}

function selectOnlineConsultation() {
  const deptSelect = document.getElementById('departmentSelect');
  const docSelect = document.getElementById('doctorSelect');

  if (deptSelect && docSelect) {
    deptSelect.value = 'Online Consultation';
    docSelect.value = 'Any Available';
  }
}
