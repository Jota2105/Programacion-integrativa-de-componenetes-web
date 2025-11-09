//js carga solo cuando la pagina esta completamente cargada
document.addEventListener('DOMContentLoaded', () => {
  //Año en el footer con date
  const y = document.getElementById('anio'); if(y) y.textContent = new Date().getFullYear();

  //Mostramos y ocultamos secciones, se busca los elementos .toggle
  document.querySelectorAll('.toggle').forEach(btn => {
    btn.addEventListener('click', () => { //cada uno con su evento click
      const id = btn.getAttribute('aria-controls'); //cada boton con su atributo, donde se muestra o se oculta
      const box = document.getElementById(id);
      const open = btn.getAttribute('aria-expanded') === 'true'; //si esta abierta, la oculta, o viceversa
      btn.setAttribute('aria-expanded', String(!open));
      if(box) box.style.display = open ? 'none' : '';
    });
  });

  //Resaltamos habilidades al pasar el mouse, buscando los elementos .hab, es decir, cada habilidad
  document.querySelectorAll('.hab').forEach(hab => {
    const on = (v) => hab.classList.toggle('activa', v); //-cuando se pasa el mouse se activa .activa
    hab.addEventListener('mouseenter', () => on(true));
    hab.addEventListener('mouseleave', () => on(false)); //cuando se sale, la clase se quita
    hab.addEventListener('focus', () => on(true));
    hab.addEventListener('blur', () => on(false));
  });
});