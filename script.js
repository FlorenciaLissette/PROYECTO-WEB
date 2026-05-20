// abrir/cerrar menu en mobile
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

// cerrar menu al hacer click en un link
document.querySelectorAll('.nav-links a').forEach(function(link) {
  link.addEventListener('click', function() {
    document.getElementById('navLinks').classList.remove('open');
  });
});

// observer para animar elementos al entrar en pantalla
var reveals = document.querySelectorAll('.reveal');
var observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry, i) {
    if (entry.isIntersecting) {
      setTimeout(function() {
        entry.target.classList.add('visible');
      }, i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

reveals.forEach(function(el) {
  observer.observe(el);
});

// fechas minimas en el formulario
var hoy = new Date().toISOString().split('T')[0];
document.getElementById('checkin').min = hoy;
document.getElementById('checkout').min = hoy;

document.getElementById('checkin').addEventListener('change', function() {
  document.getElementById('checkout').min = this.value;
});

// envio del formulario
function enviarReserva() {
  var nombre = document.getElementById('nombre').value.trim();
  var email  = document.getElementById('email').value.trim();
  var hab    = document.getElementById('habitacion').value;
  var ci     = document.getElementById('checkin').value;
  var co     = document.getElementById('checkout').value;

  if (!nombre || !email || !hab || !ci || !co) {
    alert('Por favor completa todos los campos obligatorios (*).');
    return;
  }

  if (co <= ci) {
    alert('La fecha de salida debe ser posterior a la de llegada.');
    return;
  }

  var msg = document.getElementById('form-msg');
  msg.style.display = 'block';
  msg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  // limpiar campos
  document.getElementById('nombre').value   = '';
  document.getElementById('email').value    = '';
  document.getElementById('telefono').value = '';
  document.getElementById('mensaje').value  = '';
  document.getElementById('habitacion').selectedIndex = 0;
  document.getElementById('checkin').value  = '';
  document.getElementById('checkout').value = '';
  document.getElementById('adultos').selectedIndex = 0;
  document.getElementById('ninos').selectedIndex   = 0;
}