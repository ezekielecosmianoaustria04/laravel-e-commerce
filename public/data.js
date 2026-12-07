/* ==========================================================
   DATA VIEWER: shows the rows of each table from the Laravel API.
   Admin only. The server refuses everyone else.
========================================================== */
(function () {
    const API = "/laravel-e-commerce/public/api/data/";

    const tableList = document.getElementById("tableList");
    const status = document.getElementById("dataStatus");
    const wrap = document.getElementById("dataWrap");
    const title = document.getElementById("dataTitle");
    const head = document.getElementById("dataHead");
    const body = document.getElementById("dataBody");

    function esc(value) {
        if (value === null || value === undefined) return "";
        return String(value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    async function getJson(url) {
        const res = await fetch(url, { cache: "no-store" });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.message || "Request failed.");
        return data;
    }

    async function loadTables() {
        try {
            const data = await getJson(API + "tables");
            tableList.innerHTML = "";

            data.tables.forEach((t) => {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "data-table-btn";
                btn.innerHTML =
                    esc(t.name) +
                    ' <span class="data-count">' +
                    esc(t.count) +
                    "</span>";
                btn.addEventListener("click", () => {
                    document
                        .querySelectorAll(".data-table-btn")
                        .forEach((b) => b.classList.remove("active"));
                    btn.classList.add("active");
                    showTable(t.name);
                });
                tableList.appendChild(btn);
            });
        } catch (err) {
            tableList.innerHTML = "";
            status.textContent = err.message + " Log in as admin first.";
            status.innerHTML += ' <a href="login.html">Go to login</a>';
        }
    }

    async function showTable(name) {
        status.textContent = "Loading " + name + "...";
        status.hidden = false;
        wrap.hidden = true;

        try {
            const data = await getJson(API + encodeURIComponent(name));

            title.textContent = data.table + " (" + data.rows.length + " rows)";

            head.innerHTML =
                "<tr>" +
                data.columns.map((c) => "<th>" + esc(c) + "</th>").join("") +
                "</tr>";

            body.innerHTML = data.rows.length
                ? data.rows
                      .map(
                          (row) =>
                              "<tr>" +
                              data.columns
                                  .map((c) => "<td>" + esc(row[c]) + "</td>")
                                  .join("") +
                              "</tr>",
                      )
                      .join("")
                : '<tr><td colspan="' +
                  data.columns.length +
                  '">No rows yet.</td></tr>';

            status.hidden = true;
            wrap.hidden = false;
        } catch (err) {
            status.textContent = err.message;
        }
    }

    loadTables();
})();
