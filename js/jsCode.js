

        // ==============================================
        // SISTEMA DE CHISPAS DORADAS
        // ==============================================
        function createSparkles() {
            const container = document.getElementById('sparklesContainer');
            if (!container) return;
            
            // Crear chispas flotantes normales
            function createFloatingSparkle() {
                const sparkle = document.createElement('div');
                sparkle.className = 'sparkle';
                
                // Posición aleatoria horizontal
                const left = Math.random() * 100;
                sparkle.style.left = `${left}%`;
                
                // Tamaño aleatorio
                const size = 3 + Math.random() * 5;
                sparkle.style.width = `${size}px`;
                sparkle.style.height = `${size}px`;
                
                // Color aleatorio (dorado claro/oscuro)
                if (Math.random() > 0.5) {
                    sparkle.style.background = 'var(--dorado-claro)';
                    sparkle.style.boxShadow = '0 0 10px var(--dorado-claro)';
                } else {
                    sparkle.style.background = 'var(--dorado)';
                    sparkle.style.boxShadow = '0 0 8px var(--dorado)';
                }
                
                // Duración y retraso aleatorio
                const duration = 5 + Math.random() * 10;
                const delay = Math.random() * 5;
                
                sparkle.style.animation = `sparkleFloat ${duration}s linear ${delay}s infinite`;
                
                container.appendChild(sparkle);
                
                // Limpiar después de la animación
                setTimeout(() => {
                    if (sparkle.parentNode === container) {
                        container.removeChild(sparkle);
                    }
                }, (duration + delay) * 1000);
            }
            
            // Crear chispas grandes brillantes
            function createLargeSparkle() {
                const sparkle = document.createElement('div');
                sparkle.className = 'sparkle sparkle-large';
                
                // Posición aleatoria
                const left = Math.random() * 100;
                const top = Math.random() * 100;
                sparkle.style.left = `${left}%`;
                sparkle.style.top = `${top}%`;
                
                // Duración aleatoria
                const duration = 8 + Math.random() * 12;
                const delay = Math.random() * 3;
                
                sparkle.style.animation = `sparkleFloat ${duration}s linear ${delay}s infinite, twinkle 2s ease-in-out ${delay}s infinite`;
                
                container.appendChild(sparkle);
                
                // Limpiar después
                setTimeout(() => {
                    if (sparkle.parentNode === container) {
                        container.removeChild(sparkle);
                    }
                }, (duration + delay) * 1000);
            }
            
            // Crear efecto de explosión
            function createSparkleBurst(x, y) {
                const burst = document.createElement('div');
                burst.className = 'sparkle-burst';
                burst.style.left = `${x}%`;
                burst.style.top = `${y}%`;
                
                container.appendChild(burst);
                
                // Crear chispas secundarias
                const sparkleCount = 8 + Math.floor(Math.random() * 8);
                for (let i = 0; i < sparkleCount; i++) {
                    setTimeout(() => {
                        const sparkle = document.createElement('div');
                        sparkle.className = 'sparkle';
                        
                        // Tamaño pequeño para secundarias
                        sparkle.style.width = '3px';
                        sparkle.style.height = '3px';
                        
                        // Posición inicial en el centro de la explosión
                        sparkle.style.left = `${x}%`;
                        sparkle.style.top = `${y}%`;
                        
                        // Color brillante
                        sparkle.style.background = 'var(--dorado-claro)';
                        sparkle.style.boxShadow = '0 0 8px var(--dorado-claro)';
                        
                        container.appendChild(sparkle);
                        
                        // Animación de dispersión
                        const angle = Math.random() * Math.PI * 2;
                        const distance = 20 + Math.random() * 30;
                        const duration = 800 + Math.random() * 1200;
                        
                        sparkle.animate([
                            {
                                transform: 'translate(0, 0) scale(1)',
                                opacity: 1
                            },
                            {
                                transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0.2)`,
                                opacity: 0
                            }
                        ], {
                            duration: duration,
                            easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)'
                        });
                        
                        // Eliminar después
                        setTimeout(() => {
                            if (sparkle.parentNode === container) {
                                container.removeChild(sparkle);
                            }
                        }, duration);
                    }, i * 30);
                }
                
                // Eliminar explosión principal
                setTimeout(() => {
                    if (burst.parentNode === container) {
                        container.removeChild(burst);
                    }
                }, 1500);
            }
            
            // Generar chispas iniciales
            for (let i = 0; i < 30; i++) {
                setTimeout(createFloatingSparkle, i * 200);
            }
            
            for (let i = 0; i < 10; i++) {
                setTimeout(createLargeSparkle, i * 500);
            }
            
            // Generar chispas continuamente
            setInterval(createFloatingSparkle, 300);
            setInterval(createLargeSparkle, 1500);
            
            // Explosión aleatoria cada 3-8 segundos
            setInterval(() => {
                if (Math.random() > 0.7) {
                    const x = 20 + Math.random() * 60;
                    const y = 20 + Math.random() * 60;
                    createSparkleBurst(x, y);
                }
            }, 3000);
            
            // Explosión al hacer clic en el hero
            const hero = document.querySelector('.hero');
            if (hero) {
                hero.addEventListener('click', (e) => {
                    const rect = hero.getBoundingClientRect();
                    const x = ((e.clientX - rect.left) / rect.width) * 100;
                    const y = ((e.clientY - rect.top) / rect.height) * 100;
                    createSparkleBurst(x, y);
                });
            }
        }
        
        // ==============================================
        // BOTÓN WHATSAPP FLOTANTE
        // ==============================================
        function setupWhatsAppButton() {
            const whatsappButton = document.getElementById('whatsappFloat');
            
            if (whatsappButton) {
                whatsappButton.addEventListener('click', () => {
                    // Mensaje predeterminado para WhatsApp
                    let message = "¡Hola! Estoy interesado en los perfumes de Essence Perfumes. ¿Podrían proporcionarme más información sobre la colección?";
                    
                    const encodedMessage = encodeURIComponent(message);
                    const phoneNumber = "5491234567890"; // Reemplazar con número real
                    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
                });
            }
        }
        
        // ==============================================
        // SISTEMA DE PRODUCTOS Y CARRITO (SIN PARPADEO)
        // ==============================================
        
        // Datos de productos
        const products = [
            {
                id: 1,
                name: "Noche Azul",
                description: "Fragancia intensa con notas de sándalo y ámbar. Ideal para ocasiones especiales.",
                price: 89.99,
                imageUrl: "https://images.unsplash.com/photo-1541643600914-78b084683601?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            },
            {
                id: 2,
                name: "Poison Girl",
                description: "Aroma fresco con notas cítricas y florales. Perfecto para el día a día.",
                price: 75.50,
                imageUrl: "https://aromatica.cr/cdn/shop/files/Poison-Girl-Eau-de-Toilette-Aromatica-CR-456562623.jpg?v=1758832985&width=533"
            },
            {
                id: 3,
                name: "Caribe for Women",
                description: "Perfume misterioso con notas de jazmín y pachulí. Duración prolongada.",
                price: 110.00,
                imageUrl: "https://images-na.ssl-images-amazon.com/images/I/81ZQjG+EorL._UL500_.jpg"
            },
            {
                id: 4,
                name: "Dior Sauvage",
                description: "Fragancia fresca con notas acuáticas y de bergamota. Inspirada en el océano.",
                price: 82.75,
                imageUrl: "https://aromatica.cr/cdn/shop/files/Dior-Sauvage-EDP-para-hombre-Aromatica-CR-420674.jpg?v=1757625973&width=1200"
            },
            {
                id: 5,
                name: "Fragancia PERFECT",
                description: "Aroma intenso con notas de citricos. Para personalidades elegantes y finos.",
                price: 125.00,
                imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzFj3v9q4lM3aUQu03eCYxHuV-b05EFjLkTw&s"
            },
            {
                id: 6,
                name: "Nautica Blue",
                description: "Perfume sensual con notas de vainilla y rosa. Creando momentos inolvidables.",
                price: 95.25,
                imageUrl: "https://eclipseperfumes.cr/cdn/shop/products/375x500.913_1_533x.jpg?v=1680162130"
            }
        ];

        // Estado del carrito
        let cart = [];
        let cartCount = 0;
        let cartTotal = 0;

        // Elementos del DOM
        const cartCountElement = document.getElementById('cartCount');
        const cartItemsElement = document.getElementById('cartItems');
        const cartSummaryElement = document.getElementById('cartSummary');
        const emptyCartElement = document.getElementById('emptyCart');
        const cartTotalElement = document.getElementById('cartTotal');
        const productsGridElement = document.getElementById('productsGrid');
        const cartOverlayElement = document.getElementById('cartOverlay');
        const openCartButton = document.getElementById('openCart');
        const closeCartButton = document.getElementById('closeCart');
        const checkoutButton = document.getElementById('checkoutBtn');

        // Inicializar productos
        function initializeProducts() {
            if (!productsGridElement) return;
            
            productsGridElement.innerHTML = '';
            
            products.forEach((product, index) => {
                const productCard = document.createElement('div');
                productCard.className = 'product-card';
                productCard.style.animationDelay = `${index * 0.1}s`;
                
                productCard.innerHTML = `
                    <div class="product-image-container">
                        <img src="${product.imageUrl}" alt="${product.name}" class="product-image">
                    </div>
                    <div class="product-info">
                        <h3 class="product-name">${product.name}</h3>
                        <p class="product-description">${product.description}</p>
                        <div class="product-price">$${product.price.toFixed(2)}</div>
                        <button class="add-to-cart" data-id="${product.id}">
                            <i class="fas fa-cart-plus"></i> Añadir al Carrito
                        </button>
                    </div>
                `;
                
                productsGridElement.appendChild(productCard);
            });
            
            // Event listeners para botones
            setTimeout(() => {
                document.querySelectorAll('.add-to-cart').forEach(button => {
                    button.addEventListener('click', function() {
                        const productId = parseInt(this.dataset.id);
                        addToCart(productId);
                        animateCartIcon();
                    });
                });
                
                // Setup scroll reveal
                setupScrollReveal();
            }, 100);
        }

        // Efecto reveal de frente
        function setupScrollReveal() {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('revealed');
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            });

            document.querySelectorAll('.product-card').forEach(card => {
                observer.observe(card);
            });
        }

        // Funciones del carrito - SIN PARPADEO
        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            if (!product) return;
            
            const existingItem = cart.find(item => item.id === productId);
            
            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    imageUrl: product.imageUrl,
                    quantity: 1
                });
            }
            
            updateCart();
        }

        function updateCart() {
            cartCount = cart.reduce((total, item) => total + item.quantity, 0);
            cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
            
            cartCountElement.textContent = cartCount;
            cartTotalElement.textContent = `$${cartTotal.toFixed(2)}`;
            
            renderCartItems();
            localStorage.setItem('perfumeCart', JSON.stringify(cart));
        }

        function renderCartItems() {
            if (!cartItemsElement) return;
            
            // GUARDAMOS EL SCROLL POSITION ANTES DE ACTUALIZAR
            const scrollPosition = cartItemsElement.scrollTop;
            
            // SOLO ACTUALIZAMOS EL CONTENIDO, NO RECREAMOS TODO EL CONTENEDOR
            if (cart.length === 0) {
                emptyCartElement.style.display = 'block';
                cartSummaryElement.style.display = 'none';
                cartItemsElement.innerHTML = '';
                cartItemsElement.appendChild(emptyCartElement);
            } else {
                emptyCartElement.style.display = 'none';
                cartSummaryElement.style.display = 'block';
                
                // Creamos un contenedor temporal para el nuevo contenido
                const tempContainer = document.createElement('div');
                
                cart.forEach((item) => {
                    const cartItemElement = document.createElement('div');
                    cartItemElement.className = 'cart-item';
                    
                    cartItemElement.innerHTML = `
                        <div class="cart-item-image">
                            <img src="${item.imageUrl}" alt="${item.name}">
                        </div>
                        <div class="cart-item-details">
                            <div class="cart-item-name">${item.name}</div>
                            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                            <div class="cart-item-controls">
                                <button class="quantity-btn decrease-quantity" data-id="${item.id}">
                                    <i class="fas fa-minus"></i>
                                </button>
                                <span class="cart-item-quantity">${item.quantity}</span>
                                <button class="quantity-btn increase-quantity" data-id="${item.id}">
                                    <i class="fas fa-plus"></i>
                                </button>
                                <button class="remove-item" data-id="${item.id}">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        </div>
                    `;
                    
                    tempContainer.appendChild(cartItemElement);
                });
                
                // Reemplazamos el contenido sin perder el estado
                cartItemsElement.innerHTML = '';
                cartItemsElement.appendChild(tempContainer);
                
                // RESTAURAMOS EL SCROLL POSITION
                cartItemsElement.scrollTop = scrollPosition;
                
                // Event listeners para controles del carrito
                document.querySelectorAll('.decrease-quantity').forEach(button => {
                    button.addEventListener('click', function() {
                        const productId = parseInt(this.dataset.id);
                        updateQuantity(productId, -1);
                    });
                });
                
                document.querySelectorAll('.increase-quantity').forEach(button => {
                    button.addEventListener('click', function() {
                        const productId = parseInt(this.dataset.id);
                        updateQuantity(productId, 1);
                    });
                });
                
                document.querySelectorAll('.remove-item').forEach(button => {
                    button.addEventListener('click', function() {
                        const productId = parseInt(this.dataset.id);
                        removeFromCart(productId);
                    });
                });
            }
        }

        function updateQuantity(productId, change) {
            const item = cart.find(item => item.id === productId);
            if (item) {
                item.quantity += change;
                if (item.quantity <= 0) {
                    removeFromCart(productId);
                } else {
                    // ACTUALIZAMOS DIRECTAMENTE LA CANTIDAD EN EL DOM
                    const quantityElement = document.querySelector(`.cart-item-quantity[data-id="${productId}"]`) || 
                                          document.querySelector(`.decrease-quantity[data-id="${productId}"]`)?.parentElement?.querySelector('.cart-item-quantity');
                    
                    if (quantityElement) {
                        quantityElement.textContent = item.quantity;
                    }
                    
                    // Actualizamos el total y el contador SIN RE-RENDERIZAR TODO
                    cartCount = cart.reduce((total, item) => total + item.quantity, 0);
                    cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
                    
                    cartCountElement.textContent = cartCount;
                    cartTotalElement.textContent = `$${cartTotal.toFixed(2)}`;
                    
                    // Guardamos en localStorage
                    localStorage.setItem('perfumeCart', JSON.stringify(cart));
                }
            }
        }

        function removeFromCart(productId) {
            cart = cart.filter(item => item.id !== productId);
            updateCart(); // En este caso sí necesitamos re-renderizar
        }

        function animateCartIcon() {
            cartCountElement.style.transform = 'scale(1.3)';
            setTimeout(() => {
                cartCountElement.style.transform = 'scale(1)';
            }, 300);
        }

        // WhatsApp checkout
        function checkout() {
            if (cart.length === 0) {
                alert('Tu carrito está vacío. Añade productos antes de realizar la compra.');
                return;
            }
            
            let message = "¡Hola! Quiero realizar la siguiente compra:\n\n";
            cart.forEach(item => {
                message += `- ${item.name} x${item.quantity}: $${(item.price * item.quantity).toFixed(2)}\n`;
            });
            message += `\nTotal: $${cartTotal.toFixed(2)}\n\nPor favor, confirmen disponibilidad.`;
            
            const encodedMessage = encodeURIComponent(message);
            const phoneNumber = "5491234567890";
            window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
        }

        // Event listeners
        if (openCartButton) {
            openCartButton.addEventListener('click', () => {
                cartOverlayElement.classList.add('active');
            });
        }
        
        if (closeCartButton) {
            closeCartButton.addEventListener('click', () => {
                cartOverlayElement.classList.remove('active');
            });
        }
        
        if (checkoutButton) {
            checkoutButton.addEventListener('click', checkout);
        }

        // Cargar desde localStorage
        function loadCartFromStorage() {
            const savedCart = localStorage.getItem('perfumeCart');
            if (savedCart) {
                cart = JSON.parse(savedCart);
                updateCart();
            }
        }

        // Inicializar todo cuando el DOM esté listo
        document.addEventListener('DOMContentLoaded', () => {
            console.log("DOM cargado, inicializando...");
            
            // Inicializar chispas
            createSparkles();
            
            // Inicializar botón WhatsApp
            setupWhatsAppButton();
            
            // Inicializar productos y carrito
            initializeProducts();
            loadCartFromStorage();
            
            console.log("Todo inicializado correctamente");
        });
 