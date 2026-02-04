function loadEstimation() {
    const data = JSON.parse(localStorage.getItem("estimation")) || [];
    const table = document.getElementById("estimationTable");
    const totalEl = document.getElementById("total");

    table.innerHTML = "";
    let total = 0;

    data.forEach((item, index) => {
        if (!item.qty) item.qty = 1;

        const amount = item.sell * item.qty;
        total += amount;

        table.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>
                    <input type="number" min="0" value="${item.sell}"
                        onkeydown="handleSellEnter(event, ${index})">
                </td>
                <td>
                    <input type="number" min="1" value="${item.qty}"
                        onchange="updateQty(${index}, this.value)">
                </td>
                <td>${amount}</td>
                <td class="action-col">
                    <button onclick="removeItem(${index})">✖</button>
                </td>
            </tr>
        `;
    });

    totalEl.innerText = total;
}

// ===== UPDATE QUANTITY =====
function updateQty(index, qty) {
    const data = JSON.parse(localStorage.getItem("estimation"));
    data[index].qty = parseInt(qty) || 1;
    localStorage.setItem("estimation", JSON.stringify(data));
    loadEstimation();
}

// ===== UPDATE SELLING PRICE =====
function handleSellEnter(event, index) {
    if (event.key === "Enter") {
        const newVal = parseFloat(event.target.value);
        if (isNaN(newVal) || newVal < 0) {
            alert("Invalid selling price");
            return;
        }
        const data = JSON.parse(localStorage.getItem("estimation"));
        data[index].sell = newVal;
        localStorage.setItem("estimation", JSON.stringify(data));
        loadEstimation();
    }
}

// ===== REMOVE ITEM =====
function removeItem(index) {
    const data = JSON.parse(localStorage.getItem("estimation"));
    data.splice(index, 1);
    localStorage.setItem("estimation", JSON.stringify(data));
    loadEstimation();
}

// ===== CLEAR ALL PRODUCTS =====
function clearEstimation() {
    if(confirm("Are you sure you want to clear all products from the bill?")) {
        localStorage.removeItem("estimation");
        loadEstimation();
    }
}

// ===== PRINT =====
function printBill() {
    window.print();
}

// ===== BACK =====
function goBack() {
    window.location.href = "index.html";
}

loadEstimation();
