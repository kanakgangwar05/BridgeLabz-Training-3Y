let base = "http://localhost:3004/";

Promise.all([
    fetch(base + "users"),
    fetch(base + "orders"),
    fetch(base + "products")
])
.then(async function (responses) {
    if (responses.some(r => !r.ok)) {
        throw new Error("API failed");
    }

    return Promise.all(responses.map(r => r.json()));
})
.then(function ([users, orders, products]) {
    document.getElementById("users").textContent = users.length;
    document.getElementById("orders").textContent = orders.length;
    document.getElementById("products").textContent = products.length;
})
.catch(function () {
    document.getElementById("msg").textContent =
        "Some data could not be loaded.";
});