// script.js
document.addEventListener('DOMContentLoaded', () => {
    // --- Cart Drawer Logic ---
    const cartToggleBtn = document.querySelector('.cart-toggle');
    const closeCartBtn = document.querySelector('.close-cart-btn');
    const cartDrawer = document.querySelector('.cart-drawer');
    const cartOverlay = document.querySelector('.cart-drawer-overlay');

    const openCart = () => {
        cartDrawer.classList.add('open');
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeCart = () => {
        cartDrawer.classList.remove('open');
        cartOverlay.classList.remove('active');
        document.body.style.overflow = '';
    };

    if (cartToggleBtn) cartToggleBtn.addEventListener('click', openCart);
    if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

    // --- Modal Logic ---
    const searchToggleBtn = document.querySelector('.search-toggle');
    const accountToggleBtn = document.querySelector('.account-toggle');
    const searchModal = document.getElementById('searchModal');
    const accountModal = document.getElementById('accountModal');
    const closeModals = document.querySelectorAll('.close-modal-btn');

    const openModal = (modal) => {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        const input = modal.querySelector('input');
        if (input) setTimeout(() => input.focus(), 100);
    };

    const closeModal = (modal) => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    if (searchToggleBtn && searchModal) {
        searchToggleBtn.addEventListener('click', () => openModal(searchModal));
    }

    if (accountToggleBtn && accountModal) {
        accountToggleBtn.addEventListener('click', () => openModal(accountModal));
    }

    closeModals.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modal = e.target.closest('.modal-overlay');
            if (modal) closeModal(modal);
        });
    });

    // Close modal on clicking outside content
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                closeModal(overlay);
            }
        });
    });

    // --- Header scroll effect ---
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        if (currentScroll <= 0) {
            header.style.transform = 'translateY(0)';
            return;
        }
        if (currentScroll > lastScroll && currentScroll > 80) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        lastScroll = currentScroll;
    });

    // --- Cart Item Logic ---
    const updateCartTotals = () => {
        const items = document.querySelectorAll('.cart-item');
        let totalItems = 0;
        let totalPrice = 0;

        items.forEach(item => {
            const priceEl = item.querySelector('.cart-item-price');
            const qtyEl = item.querySelector('.qty-val');
            if (priceEl && qtyEl) {
                const price = parseFloat(priceEl.getAttribute('data-price'));
                const qty = parseInt(qtyEl.textContent);
                totalItems += qty;
                totalPrice += price * qty;
            }
        });

        // Update badge
        const badge = document.querySelector('.cart-badge');
        if (badge) badge.textContent = totalItems;

        // Update total price and header text
        const totalEl = document.querySelector('.cart-total span:last-child');
        const headerTitle = document.querySelector('.cart-header h3');
        if (totalEl) totalEl.textContent = `€${totalPrice.toFixed(2)}`;
        if (headerTitle) headerTitle.textContent = `Tu Carrito (${totalItems})`;
    };

    // Initialize cart events
    const cartContainer = document.querySelector('.cart-items');
    if (cartContainer) {
        cartContainer.addEventListener('click', (e) => {
            const btn = e.target.closest('button');
            if (!btn) return;

            const item = btn.closest('.cart-item');
            if (!item) return;

            // Remove item
            if (btn.classList.contains('remove-item-btn')) {
                item.remove();
                updateCartTotals();
            }

            // Qty changes
            if (btn.classList.contains('qty-btn')) {
                const qtySpan = item.querySelector('.qty-val');
                let currentQty = parseInt(qtySpan.textContent);

                if (btn.classList.contains('plus')) {
                    currentQty++;
                } else if (btn.classList.contains('minus')) {
                    if (currentQty > 1) {
                        currentQty--;
                    }
                }
                qtySpan.textContent = currentQty;
                updateCartTotals();
            }
        });
    }

    // Quick add to cart simulation
    const addBtns = document.querySelectorAll('.btn-quick-add');
    addBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Extract product info
            const card = btn.closest('.product-card');
            if (!card) return;
            
            const title = card.querySelector('h3').textContent;
            const priceStr = card.querySelector('.price').textContent;
            const price = parseFloat(priceStr.replace('€', ''));
            const imgSrc = card.querySelector('img').getAttribute('src');

            // Create new cart item HTML
            const cartItemsContainer = document.querySelector('.cart-items');
            if (cartItemsContainer) {
                const newItem = document.createElement('div');
                newItem.classList.add('cart-item');
                newItem.innerHTML = `
                    <img src="${imgSrc}" alt="${title}" class="cart-item-img">
                    <div class="cart-item-details">
                        <div class="cart-item-header">
                            <h4>${title}</h4>
                            <button class="remove-item-btn" aria-label="Eliminar producto"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button>
                        </div>
                        <p class="cart-item-price" data-price="${price}">€${price.toFixed(2)}</p>
                        <div class="qty-selector">
                            <button class="qty-btn minus">-</button><span class="qty-val">1</span><button class="qty-btn plus">+</button>
                        </div>
                    </div>
                `;
                cartItemsContainer.appendChild(newItem);
            }

            // Recalculate totals
            updateCartTotals();

            // Animate badge
            const badge = document.querySelector('.cart-badge');
            if (badge) {
                badge.style.transform = 'scale(1.5)';
                setTimeout(() => { badge.style.transform = 'scale(1)'; }, 200);
            }
            openCart();
        });
    });
});
