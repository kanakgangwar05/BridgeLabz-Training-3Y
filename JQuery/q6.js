$(document).ready(function () {
    let subscribed = false;
    let count = 1;

    function message(text) {
        $("#message").remove();
        $("<p>").attr("id", "message").text(text).appendTo("main");
    }

    $("#subscribe").click(function () {
        subscribed = true;
        message("Subscribed successfully!");
    });

    $("#unsubscribe").click(function () {
        subscribed = false;
        message("Unsubscribed successfully!");
    });

    function attachEvent(topic) {
        topic.on("click", function () {
            if (subscribed) {
                message("Notification enabled for " + $(this).text());
            } else {
                message("Please subscribe first.");
            }
        });
    }

    $(".topic").each(function () {
        attachEvent($(this));
    });

    $("#add").click(function () {
        let topic = $("<button>").addClass("topic").text("New Topic " + count++);
        $("#topics").append($("<li>").append(topic));
        attachEvent(topic);
        message("Topic added successfully!");
    });

    $("#remove").click(function () {
        let topic = $(".topic").last();
        if (topic.length) {
            topic.off("click");
            topic.parent().remove();
            message("Topic removed successfully!");
        }
    });
});