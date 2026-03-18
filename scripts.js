// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const navLinksMenu = document.getElementById('nav-links');
if(mobileMenuToggle && navLinksMenu) {
  mobileMenuToggle.addEventListener('click', () => {
    mobileMenuToggle.classList.toggle('active');
    navLinksMenu.classList.toggle('active');
  });
  // Close menu when clicking on a link
  const navLinks = navLinksMenu.querySelectorAll('a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenuToggle.classList.remove('active');
      navLinksMenu.classList.remove('active');
    });
  });
  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if(!navLinksMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
      mobileMenuToggle.classList.remove('active');
      navLinksMenu.classList.remove('active');
    }
  });
}

// Smooth scroll navigation
const navLinks = document.querySelectorAll('.nav-links a');
navLinks.forEach(link => {
  link.addEventListener('click', e => {
    const href = link.getAttribute('href');
    if(href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if(target) {
        target.scrollIntoView({behavior: 'smooth'});
      }
    }
  });
});

// Contact form validation
const form = document.querySelector('.contact-form');
if(form) {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = form.name;
    const email = form.email;
    const message = form.message;
    let valid = true;

    [name, email, message].forEach(field => {
      field.style.borderColor = '#e3d5c6';
      if (!field.value.trim()) {
        field.style.borderColor = '#da3833';
        valid = false;
      }
    });

    if(valid) {
      alert('Thank you for your message! I will get back to you soon.');
      form.reset();
    }
  });
}

// Animate project cards on View My Work hover or when scrolled
const viewWorkBtn = document.querySelector('.hero-btn');
const portfolioSection = document.querySelector('.portfolio-section');

if(viewWorkBtn && portfolioSection) {
  viewWorkBtn.addEventListener('mouseenter', () => {
    portfolioSection.classList.add('show-projects');
  });
  viewWorkBtn.addEventListener('mouseleave', () => {
    portfolioSection.classList.remove('show-projects');
  });
}
// Also show when section is scrolled into view
window.addEventListener('scroll', () => {
  const rect = portfolioSection.getBoundingClientRect();
  if(rect.top < window.innerHeight - 100) {
    portfolioSection.classList.add('show-projects');
  }
});

// HERO static background only - slideshow removed
const heroSection = document.getElementById('hero-section');
if(heroSection) {
  const bg = heroSection.querySelector('.hero-bg');
  if(bg) {
    bg.style.backgroundImage = `url('https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80')`;
    bg.style.opacity = '1';
    bg.style.transform = 'none';
  }
}

// -- MY WORK PROJECT GRID/MODAL CAROUSEL --
const projectImages = [
  [ // Project 1
    'mywork/project1/1.jpg', 'mywork/project1/2.jpg', 'mywork/project1/3.jpg', 'mywork/project1/4.jpg', 'mywork/project1/5.jpg', 'mywork/project1/6.jpg', 'mywork/project1/7.jpg'
  ],
  [ // Project 2
    'mywork/project2/1.jpg', 'mywork/project2/2.jpg', 'mywork/project2/3.jpg', 'mywork/project2/4.jpg', 'mywork/project2/5.jpg', 'mywork/project2/6.jpg', 'mywork/project2/7.jpg'
  ],
  [ // Project 3
    'mywork/project3/1.jpg', 'mywork/project3/2.jpg', 'mywork/project3/3.jpg', 'mywork/project3/4.jpg'
  ],
  [ // Project 4
    'mywork/project4/1.jpg', 'mywork/project4/2.jpg', 'mywork/project4/3.jpg'
  ],
  [ // Project 5
    'mywork/project5/1.jpg', 'mywork/project5/2.jpg', 'mywork/project5/3.jpg', 'mywork/project5/4.jpg'
  ],
  [ // Project 6
    'mywork/project6/1.jpg', 'mywork/project6/2.jpg', 'mywork/project6/3.jpg', 'mywork/project6/4.jpg', 'mywork/project6/5.jpg', 'mywork/project6/6.jpg'
  ],
  [ // Project 7
    'mywork/project7/1.jpg'
  ]
];
const myworkCards = document.querySelectorAll('.mywork-card');
const myworkCardLinks = document.querySelectorAll('.mywork-card-link');
const myworkModal = document.getElementById('mywork-modal');
const myworkModalImg = document.getElementById('mywork-modal-img');
const myworkModalClose = document.getElementById('mywork-modal-close');
const myworkModalPrev = document.getElementById('mywork-modal-prev');
const myworkModalNext = document.getElementById('mywork-modal-next');
const myworkModalCount = document.getElementById('mywork-modal-count');
let modalProjectIdx = 0;
let modalImgIdx = 0;

function showModalImg(projectIdx, imgIdx) {
  const images = projectImages[projectIdx] || [];
  modalImgIdx = (imgIdx + images.length) % images.length;
  myworkModalImg.src = images[modalImgIdx];
  myworkModalImg.alt = 'Project ' + (projectIdx + 1) + ' Image ' + (modalImgIdx + 1);
  myworkModalCount.textContent = `${modalImgIdx + 1} / ${images.length}`;
}
if(myworkCards && myworkModal && myworkModalImg && myworkModalClose && myworkModalPrev && myworkModalNext && myworkModalCount) {
  myworkCards.forEach(card => {
    card.addEventListener('click', (e) => {
      // Prevent trigger if clicking the link, see link handler below
      if(e.target.classList && e.target.classList.contains('mywork-card-link')) return;
      modalProjectIdx = parseInt(card.getAttribute('data-project'), 10);
      modalImgIdx = 0;
      showModalImg(modalProjectIdx, modalImgIdx);
      myworkModal.classList.add('open');
    });
  });
  myworkCardLinks.forEach((link, idx) => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      modalProjectIdx = idx;
      modalImgIdx = 0;
      showModalImg(modalProjectIdx, modalImgIdx);
      myworkModal.classList.add('open');
    });
  });
  myworkModalClose.addEventListener('click', () => {
    myworkModal.classList.remove('open');
    myworkModalImg.src = '';
    myworkModalCount.textContent = '';
  });
  myworkModalPrev.addEventListener('click', e => {
    showModalImg(modalProjectIdx, modalImgIdx - 1);
    e.stopPropagation();
  });
  myworkModalNext.addEventListener('click', e => {
    showModalImg(modalProjectIdx, modalImgIdx + 1);
    e.stopPropagation();
  });
  myworkModal.addEventListener('click', (e) => {
    if(e.target === myworkModal) {
      myworkModal.classList.remove('open');
      myworkModalImg.src = '';
      myworkModalCount.textContent = '';
    }
  });
  // Keyboard navigation for modal
  document.addEventListener('keydown', e => {
    if(!myworkModal.classList.contains('open')) return;
    if(e.key === 'ArrowLeft') {
      showModalImg(modalProjectIdx, modalImgIdx - 1);
    } else if(e.key === 'ArrowRight') {
      showModalImg(modalProjectIdx, modalImgIdx + 1);
    } else if(e.key === 'Escape') {
      myworkModal.classList.remove('open');
      myworkModalImg.src = '';
      myworkModalCount.textContent = '';
    }
  });
}
