// Foto grande al tocarla: se abre en pantalla completa y se cierra tocándola
document.addEventListener('click', function (e) {
  if (e.target.tagName !== 'IMG') return;
  if (e.target.closest('.visor')) return;

  var visor = document.createElement('div');
  visor.className = 'visor';

  var grande = document.createElement('img');
  // Usa la imagen de mayor resolución disponible (srcset) si existe
  grande.src = e.target.currentSrc || e.target.src;
  grande.alt = e.target.alt || '';

  // Botón de cerrar
  var boton = document.createElement('button');
  boton.className = 'visor-cerrar';
  boton.setAttribute('aria-label', 'Cerrar');
  boton.innerHTML = '&times;';

  visor.appendChild(boton);
  visor.appendChild(grande);

  // Bloquea el scroll del fondo
  document.body.style.overflow = 'hidden';

  function cerrar() {
    visor.remove();
    document.body.style.overflow = '';
  }

  // Cierra al tocar el fondo o el botón (pero no al tocar la imagen)
  visor.addEventListener('click', function (ev) {
    if (ev.target === grande) return; // tocar la imagen no cierra
    cerrar();
  });

  // Cierra con Escape
  visor._cerrar = cerrar;

  document.body.appendChild(visor);
});

document.addEventListener('keydown', function (e) {
  if (e.key !== 'Escape') return;
  var visor = document.querySelector('.visor');
  if (visor) {
    if (visor._cerrar) visor._cerrar();
    else visor.remove();
  }
});