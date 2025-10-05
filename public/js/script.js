(() => {
  'use strict';

  // Fetch all forms to apply custom Bootstrap validation styles to
  const forms = document.querySelectorAll('.needs-validation');

  Array.prototype.slice.call(forms).forEach(form => {
    form.addEventListener('submit', function(event) {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }
      form.classList.add('was-validated');
    }, false);
  });
})();