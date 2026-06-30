document.addEventListener('DOMContentLoaded', () => {
    const imagenPrincipal = document.getElementById('imagen-principal');
    const miniaturas = document.querySelectorAll('.miniatura');

    miniaturas.forEach(miniatura => {
        miniatura.addEventListener('click', function() {
            if (!imagenPrincipal) return;
            
            imagenPrincipal.style.opacity = '0.3';
            
            setTimeout(() => {
                imagenPrincipal.src = this.src;
                imagenPrincipal.alt = this.alt;
                imagenPrincipal.style.opacity = '1';
            }, 200);

            miniaturas.forEach(m => m.style.opacity = '0.6');
            this.style.opacity = '1';
        });
    });
});



window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }

});



document.addEventListener('DOMContentLoaded', () => {
    
    const url = '../data/noticias.json';

    fetch(url)
      .then(response => {
        if (!response.ok) {
          throw new Error('No se pudo cargar el archivo JSON');
        }
        return response.json();
      })
      .then(noticias => {
        const contenedor = document.getElementById('contenedor-noticias');
        
        if (!contenedor) return;


        noticias.forEach(noticia => {
          const elementoNoticia = document.createElement('article');
          elementoNoticia.className = 'noticia-card';
          
          elementoNoticia.innerHTML = `
            <h3>${noticia.titulo}</h3>
            <small>${noticia.fecha}</small>
            <p>${noticia.contenido}</p>
            <hr>
          `;
          
          contenedor.appendChild(elementoNoticia);
        });
    })
      .catch(error => console.error('Error al cargar las noticias:', error))

});



    document.querySelectorAll('.faq-question').forEach(button => {
        button.addEventListener('click', () => {
            const currentItem = button.parentElement;
            const isOpen = currentItem.classList.contains('active');
            
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.icon').textContent = '+';
            });

            if (!isOpen) {
                currentItem.classList.add('active');
                button.querySelector('.icon').textContent = '—';
            }
        });
    });