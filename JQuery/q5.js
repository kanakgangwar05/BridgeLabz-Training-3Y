$(document).ready(function () {
    
    $(".manager").click(function () {
        $(".employee").removeClass("highlight");
        $(this).next(".reports").children(".employee").addClass("highlight");
    });

    $(".employee").hover(
        function () { $(this).next(".contact").show(); },
        function () { $(this).next(".contact").hide(); }
    );

    $(".dept").click(function () {
        $(this).parent().children(".team").css("background", "lightblue");
    });

   
    $("#random").click(function () {
        $(".employee").removeClass("highlight");
        let employees = $(".employee");
        let random = employees.eq(Math.floor(Math.random() * employees.length));
        random.siblings(".employee").addClass("highlight");
    });

   
    $("#collapse").click(function () {
        $(".dept").each(function () {
            $(this).parent().find(".reports").toggle();
        });
    });
});