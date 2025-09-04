
const tovars = [
    { name: "Монітор", price: 7200 },
    { name: "Клавіатура", price: 1300 },
    { name: "Планшет", price: 8700 },
    { name: "Ноутбук", price: 21000 },
    { name: "Кулер", price: 600 },
    { name: "Накопичувач", price: 2700 }
];

let sortAsc = true;

function filterTovara() {
    const searchTerm = document.getElementById("searchOfName").value.toLowerCase();
    const minPrice = parseFloat(document.getElementById("minPrice").value) || 0;

    let filtered = tovars
        .map(tovar => ({
            name: tovar.name,
            price: tovar.price,
            pricePDV: tovar.price * 1.2
        }))
        .filter(tovar =>
            tovar.name.toLowerCase().includes(searchTerm) &&
            tovar.pricePDV >= minPrice
        );

    if (!sortAsc) {
        filtered.sort((a, b) => b.pricePDV - a.pricePDV);
    } else {
        filtered.sort((a, b) => a.pricePDV - b.pricePDV);
    }

    showResults(filtered);
}

function showResults(data) {
    const tbody = document.querySelector("#resultTable tbody");
    tbody.innerHTML = "";

    if (data.length === 0) {
        tbody.innerHTML = "<tr><td colspan='3'>Нічого не знайдено</td></tr>";
        return;
    }

    data.forEach(tovar => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${tovar.name}</td>
          <td>${tovar.pricePDV.toFixed(2)} грн</td>
          <td>${tovar.price.toFixed(2)} грн</td>
        `;
        tbody.appendChild(row);
    });
}

function Clining() {
    document.getElementById("searchOfName").value = "";
    document.getElementById("minPrice").value = "";
    showResults([]);
}

function toggleSort() {
    sortAsc = !sortAsc;
    filterProducts();
}