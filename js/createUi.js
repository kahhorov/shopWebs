const lists = document.querySelector(".lists");
export function createUi(products) {
  lists.innerHTML = "";
  products.forEach(
    ({ thumbnail, title, price, stock, category, description }) => {
      let shortText =
        description.length > 20
          ? description.slice(0, 20) + "..."
          : description;
      let fullText = description;
      let isShort = true;
      const item = document.createElement("div");
      item.classList.add("item");
      const img = document.createElement("img");
      img.src = thumbnail;
      const aksiya = document.createElement("span");
      aksiya.innerHTML = `<span style="font-size:15px; color:#000999">Aksiya: ${stock}</span>`;
      const narx = document.createElement("del");
      narx.style.color = "#C8C8C8";
      narx.style.display = "block";
      narx.textContent = `$${price}`;
      const name = document.createElement("p");
      name.textContent = title;
      name.style.fontSize = "15px";
      const malumot = document.createElement("p");
      malumot.innerHTML = shortText;
      malumot.style.fontWeight = "200";
      malumot.style.color = "#676767";
      const showMore = document.createElement("button");
      showMore.textContent = "Show More Description";
      showMore.classList.add("showMore");
      showMore.addEventListener("click", () => {
        isShort = !isShort;
        malumot.innerHTML = isShort ? shortText : fullText;
      });
      const turi = document.createElement("p");
      turi.textContent = "Category: " + category;
      turi.style.color = "#333";
      item.append(img, aksiya, narx, name, malumot, showMore, turi);
      lists.append(item);
    }
  );
}
