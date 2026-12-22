// menu.js — shared menu popup for all pages

(function () {

    // ---- Build and inject the menu modal markup ----
    const modalHTML = `
    <div class="menu-modal" id="menuModal">
        <div class="menu-modal-content">
            <button class="menu-close" id="menuClose" aria-label="Close menu">&times;</button>

            <div class="menu-header">
                <h1>MEO CAFE</h1>
                <h3>SINCE 2000 – FRESHLY BREWED</h3>
                <h2>OUR MENU</h2>
                <p><em>Good Food • Great Coffee • Happy Vibes</em></p>
            </div>

            <div class="menu-category">
                <h3>☕ 1. COFFEE CLASSICS</h3>
                <table class="menu-table">
                    <thead><tr><th>Select</th><th>Item</th><th>Price</th></tr></thead>
                    <tbody>
                        <tr><td><input type="checkbox" class="menu-check" data-item="Espresso" data-price="120"></td><td>Espresso</td><td>₹120</td></tr>
                        <tr><td><input type="checkbox" class="menu-check" data-item="Americano" data-price="140"></td><td>Americano</td><td>₹140</td></tr>
                        <tr><td><input type="checkbox" class="menu-check" data-item="Cappuccino" data-price="160"></td><td>Cappuccino</td><td>₹160</td></tr>
                        <tr><td><input type="checkbox" class="menu-check" data-item="Café Latte" data-price="170"></td><td>Café Latte</td><td>₹170</td></tr>
                        <tr><td><input type="checkbox" class="menu-check" data-item="Mocha" data-price="180"></td><td>Mocha</td><td>₹180</td></tr>
                        <tr><td><input type="checkbox" class="menu-check" data-item="Caramel Macchiato" data-price="190"></td><td>Caramel Macchiato</td><td>₹190</td></tr>
                        <tr><td><input type="checkbox" class="menu-check" data-item="Cold Coffee" data-price="160"></td><td>Cold Coffee</td><td>₹160</td></tr>
                        <tr><td><input type="checkbox" class="menu-check" data-item="Iced Coffee" data-price="170"></td><td>Iced Coffee</td><td>₹170</td></tr>
                    </tbody>
                </table>
            </div>

            <div class="menu-category">
                <h3>🥤 2. SPECIAL DRINKS</h3>
                <table class="menu-table">
                    <thead><tr><th>Select</th><th>Item</th><th>Price</th></tr></thead>
                    <tbody>
                        <tr><td><input type="checkbox" class="menu-check" data-item="Masala Chai" data-price="120"></td><td>Masala Chai</td><td>₹120</td></tr>
                        <tr><td><input type="checkbox" class="menu-check" data-item="Ginger Lemon Tea" data-price="120"></td><td>Ginger Lemon Tea</td><td>₹120</td></tr>
                        <tr><td><input type="checkbox" class="menu-check" data-item="Green Tea" data-price="110"></td><td>Green Tea</td><td>₹110</td></tr>
                        <tr><td><input type="checkbox" class="menu-check" data-item="Herbal Tea" data-price="110"></td><td>Herbal Tea</td><td>₹110</td></tr>
                        <tr><td><input type="checkbox" class="menu-check" data-item="Chocolate Drink" data-price="170"></td><td>Chocolate Drink</td><td>₹170</td></tr>
                        <tr><td><input type="checkbox" class="menu-check" data-item="Cold Chocolate" data-price="180"></td><td>Cold Chocolate</td><td>₹180</td></tr>
                        <tr><td><input type="checkbox" class="menu-check" data-item="Milkshake (Vanilla)" data-price="190"></td><td>Milkshake (Vanilla)</td><td>₹190</td></tr>
                        <tr><td><input type="checkbox" class="menu-check" data-item="Milkshake (Chocolate)" data-price="190"></td><td>Milkshake (Chocolate)</td><td>₹190</td></tr>
                        <tr><td><input type="checkbox" class="menu-check" data-item="Milkshake (Strawberry)" data-price="190"></td><td>Milkshake (Strawberry)</td><td>₹190</td></tr>
                    </tbody>
                </table>
            </div>

            <div class="menu-category">
                <h3>🍰 3. DESSERTS</h3>
                <table class="menu-table">
                    <thead><tr><th>Select</th><th>Item</th><th>Price</th></tr></thead>
                    <tbody>
                        <tr><td><input type="checkbox" class="menu-check" data-item="Chocolate Brownie" data-price="150"></td><td>Chocolate Brownie</td><td>₹150</td></tr>
                        <tr><td><input type="checkbox" class="menu-check" data-item="Cheesecake" data-price="160"></td><td>Cheesecake</td><td>₹160</td></tr>
                        <tr><td><input type="checkbox" class="menu-check" data-item="Vanilla Ice Cream" data-price="120"></td><td>Vanilla Ice Cream</td><td>₹120</td></tr>
                        <tr><td><input type="checkbox" class="menu-check" data-item="Chocolate Ice Cream" data-price="120"></td><td>Chocolate Ice Cream</td><td>₹120</td></tr>
                        <tr><td><input type="checkbox" class="menu-check" data-item="Fruit Cake" data-price="140"></td><td>Fruit Cake</td><td>₹140</td></tr>
                        <tr><td><input type="checkbox" class="menu-check" data-item="Cupcake" data-price="130"></td><td>Cupcake</td><td>₹130</td></tr>
                    </tbody>
                </table>
            </div>

            <div class="menu-category">
                <h3>🥪 4. SNACKS &amp; BITES</h3>
                <table class="menu-table">
                    <thead><tr><th>Select</th><th>Item</th><th>Price</th></tr></thead>
                    <tbody>
                        <tr><td><input type="checkbox" class="menu-check" data-item="Veg Sandwich" data-price="120"></td><td>Veg Sandwich</td><td>₹120</td></tr>
                        <tr><td><input type="checkbox" class="menu-check" data-item="Cheese Sandwich" data-price="140"></td><td>Cheese Sandwich</td><td>₹140</td></tr>
                        <tr><td><input type="checkbox" class="menu-check" data-item="Club Sandwich" data-price="160"></td><td>Club Sandwich</td><td>₹160</td></tr>
                        <tr><td><input type="checkbox" class="menu-check" data-item="French Fries" data-price="120"></td><td>French Fries</td><td>₹120</td></tr>
                        <tr><td><input type="checkbox" class="menu-check" data-item="Paneer Tikka Sandwich" data-price="150"></td><td>Paneer Tikka Sandwich</td><td>₹150</td></tr>
                        <tr><td><input type="checkbox" class="menu-check" data-item="Nachos with Salsa" data-price="140"></td><td>Nachos with Salsa</td><td>₹140</td></tr>
                    </tbody>
                </table>
            </div>

            <div class="menu-category">
                <h3>🎂 5. CAKES</h3>
                <table class="menu-table">
                    <thead><tr><th>Select</th><th>Item</th><th>Price</th></tr></thead>
                    <tbody>
                        <tr><td><input type="checkbox" class="menu-check" data-item="Chocolate Cake" data-price="150"></td><td>Chocolate Cake</td><td>₹150</td></tr>
                        <tr><td><input type="checkbox" class="menu-check" data-item="Red Velvet Cake" data-price="160"></td><td>Red Velvet Cake</td><td>₹160</td></tr>
                        <tr><td><input type="checkbox" class="menu-check" data-item="Black Forest Cake" data-price="160"></td><td>Black Forest Cake</td><td>₹160</td></tr>
                        <tr><td><input type="checkbox" class="menu-check" data-item="Butterscotch Cake" data-price="150"></td><td>Butterscotch Cake</td><td>₹150</td></tr>
                    </tbody>
                </table>
            </div>

            <div class="order-box">
                <h3>🧾 Your Order</h3>
                <div class="order-fields">
                    <div class="order-field">
                        <label for="tableNo">Table Number</label>
                        <input type="number" id="tableNo" min="1" placeholder="e.g. 5">
                    </div>
                    <div class="order-field">
                        <label for="billNo">Bill Number (auto)</label>
                        <input type="text" id="billNo" readonly>
                    </div>
                </div>
                <div class="order-summary" id="orderSummary">
                    <p class="order-empty">No items selected yet.</p>
                </div>
                <div class="order-total">
                    <span>Total:</span>
                    <strong id="orderTotal">₹0</strong>
                </div>
                <button class="place-order-btn" id="placeOrderBtn">Place Order</button>
            </div>

            <div class="menu-footer-tagline">
                <h3>MEO CAFE</h3>
                <p><strong>More Than Coffee, It's an Experience.</strong></p>
                <p><em>Freshly Brewed, Beautifully Served.</em></p>
            </div>
        </div>
    </div>`;

    // inject the modal into the page
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // ---- References ----
    const menuModal = document.getElementById('menuModal');
    const menuClose = document.getElementById('menuClose');
    const menuLink = document.getElementById('menuLink');
    const openMenuBtns = document.querySelectorAll('.open-menu-btn');
    const orderBtns = document.querySelectorAll('.order-btn');
    const menuChecks = document.querySelectorAll('.menu-check');
    const orderSummary = document.getElementById('orderSummary');
    const orderTotal = document.getElementById('orderTotal');
    const placeOrderBtn = document.getElementById('placeOrderBtn');
    const billNoInput = document.getElementById('billNo');
    const tableNoInput = document.getElementById('tableNo');

    // ---- Bill number logic ----
    function getTodayKey() {
        const d = new Date();
        const dd = String(d.getDate()).padStart(2, '0');
        const mm = String(d.getMonth() + 1).padStart(2, '0');
        const yyyy = d.getFullYear();
        return dd + mm + yyyy;
    }

    function peekOrderNo() {
        const today = getTodayKey();
        const storedDate = localStorage.getItem('meoBillDate');
        const storedCount = parseInt(localStorage.getItem('meoBillCount') || '0', 10);
        if (storedDate !== today) return 1;
        return storedCount + 1;
    }

    function commitOrderNo() {
        const today = getTodayKey();
        const storedDate = localStorage.getItem('meoBillDate');
        const storedCount = parseInt(localStorage.getItem('meoBillCount') || '0', 10);
        let next;
        if (storedDate !== today) {
            next = 1;
            localStorage.setItem('meoBillDate', today);
        } else {
            next = storedCount + 1;
        }
        localStorage.setItem('meoBillCount', String(next));
        return next;
    }

    function formatBillNo(dateKey, orderNo) {
        return dateKey + String(orderNo).padStart(3, '0');
    }

    function refreshBillPreview() {
        billNoInput.value = formatBillNo(getTodayKey(), peekOrderNo());
    }

    // ---- Open / close ----
    function openMenu() {
        refreshBillPreview();
        menuModal.classList.add('open');
        updateOrderSummary();
    }

    function closeMenu() {
        menuModal.classList.remove('open');
    }

    if (menuLink) {
        menuLink.addEventListener('click', (e) => {
            e.preventDefault();
            openMenu();
        });
    }

    openMenuBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openMenu();
        });
    });

    orderBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const itemName = btn.dataset.item;
            menuChecks.forEach(c => c.checked = false);
            menuChecks.forEach(c => {
                if (c.dataset.item === itemName) c.checked = true;
            });
            openMenu();
        });
    });

    menuChecks.forEach(c => {
        c.addEventListener('change', updateOrderSummary);
    });

    function updateOrderSummary() {
        const selected = [];
        let total = 0;
        menuChecks.forEach(c => {
            if (c.checked) {
                selected.push({ name: c.dataset.item, price: parseInt(c.dataset.price, 10) });
                total += parseInt(c.dataset.price, 10);
            }
        });

        if (selected.length === 0) {
            orderSummary.innerHTML = '<p class="order-empty">No items selected yet.</p>';
        } else {
            orderSummary.innerHTML = selected.map(s =>
                `<div class="order-line"><span>${s.name}</span><span>₹${s.price}</span></div>`
            ).join('');
        }
        orderTotal.textContent = '₹' + total;
    }

    menuClose.addEventListener('click', closeMenu);
    menuModal.addEventListener('click', (e) => {
        if (e.target === menuModal) closeMenu();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMenu();
    });

    // ---- Order confirmation popup ----
    let orderConfirmOverlay = null;

    function showOrderConfirmation(details) {
        if (orderConfirmOverlay) orderConfirmOverlay.remove();

        const itemLines = details.items.map(s =>
            `<div class="confirm-row"><span>${s.name}</span><strong>₹${s.price}</strong></div>`
        ).join('');

        orderConfirmOverlay = document.createElement('div');
        orderConfirmOverlay.className = 'confirm-overlay';
        orderConfirmOverlay.innerHTML = `
            <div class="confirm-box">
                <button class="confirm-close" aria-label="Close">&times;</button>
                <div class="confirm-icon"><i class="fas fa-check-circle"></i></div>
                <h2>Order Confirmed!</h2>
                <p class="confirm-sub">Thank you for ordering at MEO Cafe. Here's your bill:</p>

                <div class="confirm-details">
                    <div class="confirm-row"><span>Table No.</span><strong>${details.tableNo}</strong></div>
                    <div class="confirm-row"><span>Bill No.</span><strong>${details.billNo}</strong></div>
                    <div class="confirm-row"><span>Order No. (today)</span><strong>${details.orderNo}</strong></div>
                </div>

                <div class="confirm-details">
                    <div class="confirm-row" style="border-bottom: 2px solid #bf9270;">
                        <span><strong>Items</strong></span><span><strong>Price</strong></span>
                    </div>
                    ${itemLines}
                </div>

                <div class="order-total" style="margin-bottom: 1rem;">
                    <span>Total:</span>
                    <strong>₹${details.total}</strong>
                </div>

                <p class="confirm-note">Your order has been placed. Please wait while we prepare it fresh for you.</p>
                <button class="confirm-ok">Great, Thanks!</button>
            </div>
        `;
        document.body.appendChild(orderConfirmOverlay);

        const closeBtn = orderConfirmOverlay.querySelector('.confirm-close');
        const okBtn = orderConfirmOverlay.querySelector('.confirm-ok');
        closeBtn.addEventListener('click', () => orderConfirmOverlay.remove());
        okBtn.addEventListener('click', () => orderConfirmOverlay.remove());
        orderConfirmOverlay.addEventListener('click', (e) => {
            if (e.target === orderConfirmOverlay) orderConfirmOverlay.remove();
        });
    }

    placeOrderBtn.addEventListener('click', () => {
        const selected = [];
        let total = 0;
        menuChecks.forEach(c => {
            if (c.checked) {
                selected.push({ name: c.dataset.item, price: parseInt(c.dataset.price, 10) });
                total += parseInt(c.dataset.price, 10);
            }
        });

        if (selected.length === 0) {
            alert('Please select at least one item before placing an order.');
            return;
        }

        const tableNo = tableNoInput.value.trim();
        if (!tableNo) {
            alert('Please enter your table number.');
            return;
        }

        const today = getTodayKey();
        const orderNo = commitOrderNo();
        const billNo = formatBillNo(today, orderNo);

        showOrderConfirmation({ tableNo, billNo, orderNo, items: selected, total });

        tableNoInput.value = '';
        menuChecks.forEach(c => c.checked = false);
        updateOrderSummary();
        refreshBillPreview();
        closeMenu();
    });

})();