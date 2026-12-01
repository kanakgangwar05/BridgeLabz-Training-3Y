$("#search").on("input", function () {
    let value = $(this).val();

    $("#loading").text("Loading...");
    $("#result").empty();

    $.get("http://localhost:3001/products", { q: value })
        .done(function (data) {
            $("#loading").text("");

            if (data.length === 0) {
                $("#result").text("No products found");
                return;
            }

            data.forEach(function (p) {
                $("#result").append(`
                    <div>
                        <img src="${p.image}" width="100">
                        <h3>${p.name}</h3>
                        <p>Price: ₹${p.price}</p>
                    </div>
                `);
            });
        })
        .fail(function () {
            $("#loading").text("Failed to load products.");
        });
});
