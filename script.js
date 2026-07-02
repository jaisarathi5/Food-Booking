const checkboxes = document.querySelectorAll('.item-checkbox');
const qtyInputs = document.querySelectorAll('.qty');
const themeToggle = document.getElementById('themeToggle');

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        const isDark = document.body.classList.contains('dark');
        themeToggle.textContent = isDark ? '☀️' : '🌙';
    });
}

function updateSummary() {
    const selectedItems = [];
    let total = 0;

    checkboxes.forEach((checkbox, index) => {
        if (checkbox.checked) {
            const qty = parseInt(qtyInputs[index].value) || 1;
            const price = parseInt(checkbox.dataset.price);
            const itemTotal = price * qty;
            total += itemTotal;
            selectedItems.push({
                name: checkbox.dataset.name,
                qty,
                itemTotal
            });
        }
    });

    const summaryBox = document.getElementById('summaryBox');
    if (selectedItems.length === 0) {
        summaryBox.innerHTML = '<p>No items selected.</p>';
    } else {
        summaryBox.innerHTML = selectedItems.map(item => `
            <div class="summary-item">
                <span>${item.name} × ${item.qty}</span>
                <span>₹${item.itemTotal}</span>
            </div>
        `).join('') + `<div class="total">Total: ₹${total}</div>`;
    }
}

checkboxes.forEach((checkbox, index) => {
    checkbox.addEventListener('change', updateSummary);
    qtyInputs[index].addEventListener('input', updateSummary);
});

const carousel = document.querySelector('.menu-carousel');
const carouselButtons = document.querySelectorAll('.carousel-btn');

if (carousel) {
    carouselButtons.forEach(button => {
        button.addEventListener('click', () => {
            const direction = button.dataset.direction === 'next' ? 1 : -1;
            const cardWidth = carousel.querySelector('.menu-item')?.offsetWidth || 260;
            carousel.scrollBy({ left: direction * cardWidth, behavior: 'smooth' });
        });
    });
}

updateSummary();

// Handle form submission: compile customer info and finalize order
const orderForm = document.getElementById('orderForm');
if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        updateSummary();
        const name = orderForm.querySelector('input[type="text"]').value.trim();
        const mobile = orderForm.querySelector('input[type="tel"]').value.trim();
        const address = orderForm.querySelector('textarea').value.trim();
        const summaryBox = document.getElementById('summaryBox');

        // Check if there are selected items
        if (!summaryBox || /No items selected/i.test(summaryBox.textContent)) {
            // simple inline feedback
            alert('Please select at least one menu item before placing the order.');
            return;
        }

        // Append customer details and confirmation
        const customerHtml = `\n            <div class="customer-info">\n                <p><strong>Name:</strong> ${name}</p>\n                <p><strong>Mobile:</strong> ${mobile}</p>\n                <p><strong>Address:</strong> ${address}</p>\n            </div>\n            <div class="order-confirm">Thank you! Your order has been placed.</div>`;

        summaryBox.innerHTML = summaryBox.innerHTML + customerHtml;

        // show thank-you alert
        alert(`Thank you, ${name || 'Customer'}! Your order has been placed.`);

        // reset form and selections
        orderForm.reset();
        checkboxes.forEach(cb => cb.checked = false);
        qtyInputs.forEach(q => q.value = 1);
        // update summary after clearing selections
        setTimeout(updateSummary, 300);
    });
}
