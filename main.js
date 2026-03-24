document.addEventListener('DOMContentLoaded', function () {
  const navLinks = document.querySelector('.nav-links');
  const toggle = document.querySelector('.nav-toggle');
  if (toggle && navLinks) {
    toggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });
  }

  const dataPage = document.body.dataset.page;
  if (dataPage) {
    document.querySelectorAll('.nav-links a').forEach((link) => {
      const href = link.getAttribute('href');
      if (href && href.includes(dataPage)) {
        link.classList.add('active');
      }
    });
  }
});