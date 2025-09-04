let products = [];

// Завантажити дані з localStorage
function loadProducts() {
    const saved = localStorage.getItem("products");
    if (saved) {
        products = JSON.parse(saved);
    }
    renderTable();
}

// Зберегти масив у localStorage
function saveProducts() {
    localStorage.setItem("products", JSON.stringify(products));
}

function addProduct() {
    const name = document.getElementById("nameInput").value.trim();
    const price = parseFloat(document.getElementById("priceInput").value);

    // Перевірка введення
    if (!name || isNaN(price) || price <= 0) {
        alert("Будь ласка, введи коректну назву та ціну.");
        return;
    }

    // Створюємо об’єкт нового товару
    const product = {
        name: name,
        price: price,
        pricePDV: price * 1.2
    };

    // Додаємо до масиву
    products.push(product);

    // зберігаємо
    saveProducts();

    // Оновлюємо таблицю
    renderTable();

    // Очищаємо поля вводу
    document.getElementById("nameInput").value = "";
    document.getElementById("priceInput").value = "";
}

function renderTable() {
    const tbody = document.getElementById("productList");
    tbody.innerHTML = "";

    products.forEach(product => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${product.name}</td>
          <td>${product.price.toFixed(2)} грн</td>
          <td>${product.pricePDV.toFixed(2)} грн</td>
        `;
        tbody.appendChild(row);
    });
}

// 3. При запуску сторінки — завантажуємо
window.onload = loadProducts;