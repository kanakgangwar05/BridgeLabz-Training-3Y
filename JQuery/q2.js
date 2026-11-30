$(document).ready(function () {
    // Highlight product and check stock
    $(".product").click(function () {
        $(".product").removeClass("highlight");
        $(this).addClass("highlight");

        if ($(this).data("stock") === 0) {
            alert("Product is out of stock!");
        }
    });

    // Show details on hover
    $(".product").hover(
        function () { $(this).find(".details").show(); },
        function () { $(this).find(".details").hide(); }
    );

    // Toggle favorite without triggering product click
    $(".favorite").click(function (event) {
        event.stopPropagation();
        $(this).toggleClass("selected");
    });
});