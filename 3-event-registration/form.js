document.getElementById('registration-form').addEventListener('submit', function (e) {
  e.preventDefault();

  let valid = true;

  // Bootstrap validation
  this.classList.add('was-validated');

  // Check workshop radio
  const workshopSelected = document.querySelector('input[name="workshop"]:checked');
  const workshopError = document.getElementById('workshop-error');
  if (!workshopSelected) {
    workshopError.textContent = 'Please select a workshop session.';
    workshopError.style.setProperty('display', 'block', 'important');
    valid = false;
  } else {
    workshopError.style.setProperty('display', 'none', 'important');
  }

  if (!this.checkValidity() || !valid) return;

  // Show success message
  document.getElementById('success-msg').classList.remove('d-none');
  document.getElementById('submit-btn').textContent = 'Registered ✓';
  document.getElementById('submit-btn').disabled = true;
  window.scrollTo({ top: document.getElementById('success-msg').offsetTop - 20, behavior: 'smooth' });
});
