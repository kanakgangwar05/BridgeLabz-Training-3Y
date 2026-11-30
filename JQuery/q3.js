$(document).ready(function () {
   
    $(".question").click(function () {
        $(this).next(".answer").toggle();
    });

    
    $(".question").hover(
        function () { $(this).css("color", "blue"); },
        function () { $(this).css("color", "black"); }
    );

    $(".question").dblclick(function () {
        $(".answer").hide();
    });

    $("input").focus(function () {
        $(this).closest(".faq").css("background", "lightyellow");
    });

    $("input").blur(function () {
        $(this).closest(".faq").css("background", "");
    });
});