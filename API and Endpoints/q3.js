let url = "http://localhost:3003/tasks";

function loadTasks() {
    let value = $("#filter").val();
    let params = {};

    if (value === "Completed") {
        params.completed = true;
    } else if (value) {
        params.priority = value;
    }

    $.get(url, params).done(function (data) {
        $("#tasks").empty();

        data.forEach(function (t) {
            let checkbox = $("<input type='checkbox'>")
                .prop("checked", t.completed);

            checkbox.change(function () {
                $.ajax({
                    url: url + "/" + t.id,
                    method: "PATCH",
                    contentType: "application/json",
                    data: JSON.stringify({
                        completed: checkbox.prop("checked")
                    })
                }).done(loadTasks)
                  .fail(function () {
                      $("#msg").text("Update failed!");
                  });
            });

            $("#tasks").append(
                $("<li>").append(checkbox)
                .append(" " + t.title + " - " + t.priority)
            );
        });
    }).fail(function () {
        $("#msg").text("Could not load tasks.");
    });
}

$("#filter").change(loadTasks);
loadTasks();