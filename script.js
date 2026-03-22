// Mobile nav toggle
document.querySelector('.nav-toggle').addEventListener('click', function () {
  document.querySelector('.nav-links').classList.toggle('open');
});

// Contact form submission (demo)
document.getElementById('contact-form').addEventListener('submit', function (e) {
  e.preventDefault();
  var status = document.getElementById('form-status');
  status.textContent = 'Thanks! We\'ll be in touch soon.';
  status.hidden = false;
  this.reset();
});
