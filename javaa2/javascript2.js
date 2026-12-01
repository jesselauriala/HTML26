const loadButton = document.querySelector("#loadBtn");

loadButton.addEventListener("click", loadItems);

async function loadItems() {
    setLoading(true);

    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Verkkopyyntö epäonnistui");
        }

        const items = await response.json();

        if (items.length === 0) {
            renderStatus("empty", "Tietoja ei löytynyt");
            return;
        }

        renderStatus("success", "Tiedot haettu onnistuneesti");

        const list = document.querySelector("#list");
        list.innerHTML = "";

        items.forEach(function (item) {
            const listItem = document.createElement("li");
            listItem.textContent = item.name;
            list.appendChild(listItem);
        });

    } catch (error) {
        renderStatus("error", "Virhe: " + error.message);

    } finally {
        setLoading(false);
    }
}

function setLoading(isLoading) {
    const status = document.querySelector("#status");

    if (isLoading) {
        status.textContent = "Loading...";
        status.dataset.status = "loading";
    }
}

function renderStatus(type, message) {
    const status = document.querySelector("#status");

    status.textContent = message;
    status.dataset.status = type;
}
