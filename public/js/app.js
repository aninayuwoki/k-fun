// Variables globales
let catalogoData = null;
let currentSection = null;

// Iconos SVG Limpios (Sin colores hardcodeados)
const iconos = {
    gift: '🎁',
    star: '⭐',
    heart: '💖',
    sparkles: '✨',
    cake: '🎂'
};

// Cargar catálogo al iniciar
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        // Añadimos una clase al body para indicar que terminó
        document.body.classList.add('intro-finished');
        // Opcional: eliminar el elemento del DOM completamente
        const overlay = document.getElementById('intro-overlay');
        if (overlay) {
            overlay.remove();
        }
    }, 5500); // 5500ms = 5.5 segundos (debe coincidir con la duración total en CSS)
    cargarCatalogo();
    // No cargamos globos automáticamente
});

// Navegación
function mostrarCatalogo() {
    document.getElementById('landing-view').style.display = 'none';
    document.getElementById('catalog-view').style.display = 'block';
    document.getElementById('catalog-view').classList.remove('hidden-view');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function irAHome() {
    document.getElementById('catalog-view').style.display = 'none';
    document.getElementById('landing-view').style.display = 'block';
    
    // Resetear vistas internas del catálogo
    document.getElementById('categories-view').style.display = 'block';
    document.getElementById('products-view').style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Configurar botón "Volver a categorías"
document.getElementById('back-to-categories').addEventListener('click', () => {
    document.getElementById('products-view').style.display = 'none';
    document.getElementById('categories-view').style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Cargar datos del catálogo
async function cargarCatalogo() {
    try {
        const response = await fetch('/api/catalogo');
        catalogoData = await response.json();
        
        // Actualizar Links de Redes
        const whatsappNum = catalogoData.whatsapp.replace(/\+/g, '');
        document.getElementById('whatsapp-header').href = `https://wa.me/${whatsappNum}`;
        document.getElementById('instagram-link').href = `https://instagram.com/${catalogoData.redes_sociales.instagram}`;
        document.getElementById('facebook-link').href = `https://facebook.com/${catalogoData.redes_sociales.facebook}`;
        
        renderizarSecciones();
    } catch (error) {
        console.error('Error al cargar el catálogo:', error);
    }
}

// Renderizar secciones (Categorías)
function renderizarSecciones() {
    const container = document.getElementById('secciones-container');
    container.innerHTML = '';
    
    catalogoData.secciones.forEach((seccion, index) => {
        const card = document.createElement('div');
        card.className = 'section-card';
        card.style.animationDelay = `${index * 0.1}s`;
        
        // Usamos el icono del JSON o un emoji por defecto
        const iconoDisplay = iconos[seccion.icono] || '🎈';
        
        card.innerHTML = `
            <div class="section-icon">${iconoDisplay}</div>
            <h3 class="section-name">${seccion.nombre}</h3>
            <p style="color: #888; font-size: 0.9rem;">${seccion.cantidad_productos} productos</p>
        `;
        
        card.addEventListener('click', () => {
            mostrarProductos(seccion);
        });
        
        container.appendChild(card);
    });
}

// Mostrar productos de una sección
function mostrarProductos(seccion) {
    currentSection = seccion;
    document.getElementById('categories-view').style.display = 'none';
    document.getElementById('products-view').style.display = 'block';
    document.getElementById('section-title').textContent = seccion.nombre;
    
    const container = document.getElementById('productos-container');
    container.innerHTML = '';
    
    for (let i = 1; i <= seccion.cantidad_productos; i++) {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        productCard.innerHTML = `
            <div class="product-image">
                <img src="/images/${seccion.directorio}/${i}.jpg" 
                     alt="${seccion.nombre}"
                     onerror="this.style.display='none'; this.parentElement.innerHTML='<div style=\'color:#ccc\'>Imagen no disponible</div>';">
            </div>
            <div class="product-info">
                <h4 class="product-name">${seccion.nombre} #${i}</h4>
                <button class="product-whatsapp-btn" onclick="enviarWhatsApp('${seccion.nombre}', ${i})">
                    Consultar Precio
                </button>
            </div>
        `;
        container.appendChild(productCard);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Enviar mensaje por WhatsApp
function enviarWhatsApp(nombreSeccion, numeroProducto) {
    const mensaje = `Hola K-Fun Fiesta, me interesa información sobre el *${nombreSeccion} #${numeroProducto}* que vi en su web.`;
    const numero = catalogoData.whatsapp.replace(/\+/g, '');
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
}