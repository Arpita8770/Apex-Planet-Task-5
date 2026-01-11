
/* ===== TO-DO LIST WITH LOCAL STORAGE ===== */
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function displayTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";
    tasks.forEach((task, index) => {
        list.innerHTML += `
            <li>
                ${task}
                <button onclick="deleteTask(${index})">X</button>
            </li>
        `;
    });
}

function addTask() {
    let input = document.getElementById("taskInput");
    if (input.value !== "") {
        tasks.push(input.value);
        localStorage.setItem("tasks", JSON.stringify(tasks));
        input.value = "";
        displayTasks();
    }
}

function deleteTask(index) {
    tasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}

displayTasks();

/* ===== PRODUCT LIST FILTER & SORT ===== */
let products = [
    { name: "Laptop", category: "electronics", price: 50000 },
    { name: "Mobile", category: "electronics", price: 20000 },
    { name: "Book", category: "books", price: 500 }
];

let filteredProducts = [...products];

function displayProducts(list) {
    let div = document.getElementById("productList");
    div.innerHTML = "";
    list.forEach(p => {
        div.innerHTML += `
            <div>
                <h3>${p.name}</h3>
                <p>Category: ${p.category}</p>
                <p>Price: ₹${p.price}</p>
            </div>
        `;
    });
}

function filterProducts(category) {
    filteredProducts = category === "all"
        ? products
        : products.filter(p => p.category === category);
    displayProducts(filteredProducts);
}

function sortProducts(type) {
    if (type === "low") {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (type === "high") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }
    displayProducts(filteredProducts);
}

displayProducts(products);
