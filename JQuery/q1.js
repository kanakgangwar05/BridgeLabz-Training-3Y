$(document).ready(function () {
    let hour = new Date().getHours();

    if (hour < 12) {
        $("#greeting").text("Good Morning, Visitor!");
    } else if (hour < 17) {
        $("#greeting").text("Good Afternoon, Visitor!");
    } else {
        $("#greeting").text("Good Evening, Visitor!");
    }

  
    $("#change").click(function () {
        $("#greeting").text("Believe in yourself and keep moving!");
    });

    $("#toggle").click(function () {
        $("#welcome").toggle();
    });

    $("#greeting").click(function () {
        alert("Thank you for visiting!");
    });
});