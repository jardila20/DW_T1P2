// Array para almacenar los platos del restaurante
let productos = [
    {
        id: 1,
        nombre: "Pizza Napolitana",
        categoria: "Pizzas",
        ingredientes: "Tomate, mozzarella di bufala, albahaca fresca, aceite de oliva extra virgen",
        tamaño: "32cm - Personal",
        imagen: "https://images.pexels.com/photos/10836977/pexels-photo-10836977.jpeg",
        precio: 18500
    },
    {
        id: 2,
        nombre: "Lasaña Bolognesa",
        categoria: "Pastas al Horno",
        ingredientes: "Pasta fresca, ragú bolognese, bechamel, parmesano, mozzarella",
        tamaño: "Porción familiar",
        imagen: "https://images.pexels.com/photos/5949888/pexels-photo-5949888.jpeg",
        precio: 24000
    },
    {
        id: 3,
        nombre: "Ravioli de Ricotta y Espinacas",
        categoria: "Pastas Frescas",
        ingredientes: "Pasta fresca, ricotta, espinacas, mantequilla, salvia, parmesano",
        tamaño: "12 piezas",
        imagen: "https://images.pexels.com/photos/13669035/pexels-photo-13669035.jpeg",
        precio: 22500
    },
    {
        id: 4,
        nombre: "Pasta Carbonara",
        categoria: "Pastas",
        ingredientes: "Spaghetti, guanciale, huevos, pecorino romano, pimienta negra",
        tamaño: "Porción individual",
        imagen: "https://images.pexels.com/photos/17749744/pexels-photo-17749744.jpeg",
        precio: 19500
    },
    {
        id: 6,
        nombre: "Tiramisu de la casa",
        categoria: "Postres",
        ingredientes: "Mascarpone, café espresso, ladyfingers, cacao, amaretto",
        tamaño: "Porción individual",
        imagen: "https://images.pexels.com/photos/2138849/pexels-photo-2138849.jpeg",
        precio: 12500
    },
    {
        id: 7,
        nombre: "Antipasto Italiano",
        categoria: "Antipastos",
        ingredientes: "Prosciutto di Parma, salami, mozzarella, aceitunas, tomates cherry",
        tamaño: "Para compartir (2-3 personas)",
        imagen: "https://industriaslacoruna.com/821-medium_default/antipasto-con-atun.jpg",
        precio: 28000
    },
    {
        id: 8,
        nombre: "Ñoquis Pomodoro",
        categoria: "Pastas",
        ingredientes: "Ñoquis de papa, salsa de tomate San Marzano, albahaca, parmesano",
        tamaño: "Porción individual",
        imagen: "https://images.pexels.com/photos/11889305/pexels-photo-11889305.jpeg",
        precio: 21000
    }
];

// Array para el carrito de compras
let carrito = [];
let nextId = 9; // Para asignar IDs únicos a nuevos productos


//Función para renderizar los productos en el menú

function renderizarProductos() {
    const grid = document.getElementById('productosGrid');
    grid.innerHTML = '';

    productos.forEach(producto => {
        const card = crearTarjetaProducto(producto);
        grid.appendChild(card);
    });
}

//tarjeticass
function crearTarjetaProducto(producto) {
    const card = document.createElement('div');
    card.className = 'producto-card';
    
    card.innerHTML = `
        <img src="${producto.imagen}" alt="${producto.nombre}" onerror="this.src='https://via.placeholder.com/400x300?text=Imagen+No+Disponible&bg=f39c12&color=white'">
        <h3>${producto.nombre}</h3>
        <div class="producto-info"><strong>Categoría:</strong> ${producto.categoria}</div>
        <div class="producto-info"><strong>Ingredientes:</strong> ${producto.ingredientes}</div>
        <div class="producto-info"><strong>Tamaño:</strong> ${producto.tamaño}</div>
        <div class="precio">$${producto.precio.toLocaleString('es-CO')}</div> <<!-- Convierte el número a formato de texto con separadores de miles" -->
        <button class="add-to-cart-btn" onclick="agregarAlCarrito(${producto.id})">
            🍽️ Agregar al pedido
        </button>
    `;
    
    return card;
}

// add prod al carrito
function agregarAlCarrito(productId) {
    const producto = productos.find(p => p.id === productId);
    if (!producto) return;

    // Verificar si el producto ya está en el carrito
    const itemExistente = carrito.find(item => item.id === productId);
    
    if (itemExistente) {
        // Si ya existe, aumentar la cantidad
        itemExistente.cantidad += 1;
    } else {
        // Si no existe, agregarlo con cantidad 1
        carrito.push({
            ...producto,
            cantidad: 1
        });
    }
    
    actualizarCarrito();
    
    // notif
    mostrarNotificacion(`${producto.nombre} agregado al pedido`);
}

/* Función para actualizar la visualización del carrito */
function actualizarCarrito() {
    const cartItems = document.getElementById('cartItems');
    
    //no prod en el carrito
    if (carrito.length === 0) {
        cartItems.innerHTML = '<div class="cart-empty">Tu carrito está vacío</div>';
        return;
    }
    
    cartItems.innerHTML = '';
    let total = 0;
    
    carrito.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        total += subtotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.imagen}" alt="${item.nombre}" onerror="this.src='https://via.placeholder.com/55x55?text=IMG&bg=f39c12&color=white'">
            <div style="flex: 1;">
                <div><strong>${item.nombre}</strong></div>
                <div style="color: #7f8c8d; font-size: 0.9rem;">${item.tamaño}</div>
                <div style="color: #e74c3c; font-weight: bold;">$${item.precio.toLocaleString('es-CO')} x ${item.cantidad} = $${subtotal.toLocaleString('es-CO')}</div>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
    
    // Agregar total
    const totalElement = document.createElement('div');
    totalElement.style.cssText = 'margin-top: 1rem; padding-top: 1rem; border-top: 2px solid #f39c12; text-align: center; font-size: 1.2rem; font-weight: bold; color: #2c5530;';
    totalElement.innerHTML = `Total: $${total.toLocaleString('es-CO')}`;
    cartItems.appendChild(totalElement);
}

// Función para vaciar el carrito
function vaciarCarrito() {
    if (carrito.length === 0) {
        mostrarNotificacion('El carrito ya está vacío', 'info');
        return;
    }
    
    carrito = [];
    actualizarCarrito();
    mostrarNotificacion('Carrito vaciado', 'success');
}

//nuevo producto
function agregarNuevoProducto(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const precio = parseFloat(formData.get('precio'));
    
    // Validar que el precio sea mayor a 1000
    if (precio < 1000) {
        mostrarNotificacion('El precio del plato debe ser mayor a $1,000', 'error');
        return;
    }
    
    const nuevoProducto = {
        id: nextId++,
        nombre: formData.get('nombre'),
        categoria: formData.get('categoria'),
        ingredientes: formData.get('ingredientes'),
        tamaño: formData.get('tamaño'),
        imagen: formData.get('imagen'),
        precio: precio
    };
    
    // Agregar el producto al array
    productos.push(nuevoProducto);
    
    // Re-renderizar la tienda
    renderizarProductos();
    
    // Limpiar el formulario
    event.target.reset();
    
    mostrarNotificacion('¡Nuovo piatto aggiunto al menù!', 'success');
}

//notiffff
function mostrarNotificacion(mensaje, tipo = 'success') {
    // Crear elemento de notificación
    const notificacion = document.createElement('div');
    notificacion.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        color: white;
        font-weight: bold;
        z-index: 9999;
        animation: slideInRight 0.3s ease-out;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        max-width: 300px;
    `;
    
    // Definir colores según el tipo
    switch(tipo) {
        case 'success':
            notificacion.style.background = 'linear-gradient(135deg, #27ae60, #2ecc71)';
            break;
        case 'error':
            notificacion.style.background = 'linear-gradient(135deg, #e74c3c, #c0392b)';
            break;
        case 'info':
            notificacion.style.background = 'linear-gradient(135deg, #3498db, #2980b9)';
            break;
    }
    
    notificacion.textContent = mensaje;
    
    // Agregar al DOM
    document.body.appendChild(notificacion);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notificacion.style.animation = 'slideOutRight 0.3s ease-in forwards';
        setTimeout(() => {
            if (notificacion.parentNode) {
                notificacion.parentNode.removeChild(notificacion);
            }
        }, 300);
    }, 3000);
}


// Event listeners y configuración inicial

document.addEventListener('DOMContentLoaded', function() {
    // Renderizar productos iniciales
    renderizarProductos();
    
    // Agregar animaciones CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    // Configurar el dropdown del carrito
    const cartIcon = document.getElementById('cartIcon');
    const cartDropdown = document.getElementById('cartDropdown');
    
    cartIcon.addEventListener('mouseenter', function() {
        cartDropdown.classList.add('show');
    });
    
    cartIcon.addEventListener('mouseleave', function() {
        setTimeout(() => {
            if (!cartDropdown.matches(':hover')) {
                cartDropdown.classList.remove('show');
            }
        }, 200);
    });
    
    cartDropdown.addEventListener('mouseleave', function() {
        cartDropdown.classList.remove('show');
    });
    
    // Configurar el botón de vaciar carrito
    document.getElementById('clearCartBtn').addEventListener('click', vaciarCarrito);
    
    // Configurar el formulario de agregar producto
    document.getElementById('agregarForm').addEventListener('submit', agregarNuevoProducto);
    
    // Mensaje de bienvenida
    setTimeout(() => {
        mostrarNotificacion('¡Benvenuto al Restaurante Pieruccini!', 'info');
    }, 1000);
});