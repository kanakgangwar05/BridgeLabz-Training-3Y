let url = "http://localhost:3002/employees";

let xhr = new XMLHttpRequest();
xhr.open("GET", url);

xhr.onload = function () {
    let employees = JSON.parse(xhr.responseText);

    employees.forEach(function (e) {
        let div = document.createElement("div");
        let btn = document.createElement("button");

        function display() {
            div.textContent = e.name + " - " + e.status + " ";
            div.appendChild(btn);
            btn.textContent = "Toggle Status";
        }

        btn.onclick = function () {
            let old = e.status;
            e.status = old === "active" ? "inactive" : "active";
            display();

            let patch = new XMLHttpRequest();
            patch.open("PATCH", url + "/" + e.id);
            patch.setRequestHeader("Content-Type", "application/json");

            patch.onload = function () {
                if (patch.status < 200 || patch.status >= 300) {
                    e.status = old;
                    display();
                    document.getElementById("msg").textContent = "Update failed!";
                }
            };

            patch.onerror = function () {
                e.status = old;
                display();
                document.getElementById("msg").textContent = "Update failed!";
            };

            patch.send(JSON.stringify({ status: e.status }));
        };

        display();
        document.getElementById("employees").appendChild(div);
    });
};

xhr.send();