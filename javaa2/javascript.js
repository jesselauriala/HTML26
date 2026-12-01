const button = document.querySelector("#addBtn");
const list = document.querySelector("#list");


button.addEventListener("click", function() {
  const listItem = document.createElement("li");
  const removeButton = document.createElement("button");

  listItem.textContent = "Uusi esine";
  removeButton.textContent = "Poista";

  removeButton.addEventListener("click", function() {
        listItem.remove();
    });


listItem.appendChild(removeButton);
    list.appendChild(listItem);
});
