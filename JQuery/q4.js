$(document).ready(function () {
    let banners = $(".banner");
    let current = 0;

    $("#hide").click(function () { banners.eq(current).hide(); });
    $("#show").click(function () { banners.eq(current).show(); });

    // Slide effects
    $("#slideUp").click(function () { banners.eq(current).slideUp(); });
    $("#slideDown").click(function () { banners.eq(current).slideDown(); });

    // Fade effects
    $("#fadeIn").click(function () { banners.eq(current).fadeIn(); });
    $("#fadeOut").click(function () { banners.eq(current).fadeOut(); });

    setInterval(function () {
        banners.eq(current).fadeOut();
        current = (current + 1) % banners.length;
        banners.eq(current).fadeIn();
    }, 5000);
});