import { createUi } from "./createUi.js";

const inputEl = document.querySelector(".input");
const btnsWrapper = document.querySelector(".btns-wrapper");

function UpdateUi() {
  let limit = 194;
  let products = [];
  let categories = [];

  // ma'lumotlarni olish
  async function getProducts(limit) {
    try {
      const response = await fetch(
        "https://dummyjson.com/products?limit=" + limit
      );
      if (!response.ok) throw new Error("Xatolik: " + response.status);

      const data = await response.json();
      data.products.forEach((p) => {
        products.push(p);
      });
      categories = [...new Set(products.map((p) => p.category))];
      createBtn(categories, products);
      createUi(products);
    } catch (error) {
      console.log(error.message);
    }
  }

  function createBtn(categories, products) {
    categories.forEach((category) => {
      const option = document.createElement("option");
      option.textContent = category;
      option.value = category;
      btnsWrapper.append(option);
    });
    btnsWrapper.addEventListener("change", (e) => {
      const newProducts = products.filter((p) => p.category === e.target.value);
      createUi(newProducts);
      if (e.target.value === "all") {
        createUi(products);
      }
    });
    // Input qidiruv
    let time;
    inputEl.addEventListener("input", (e) => {
      clearTimeout(time);
      time = setTimeout(() => {
        const searchInp = products.filter((p) =>
          p.title.toLowerCase().includes(e.target.value.toLowerCase())
        );
        createUi(searchInp);
      }, 500);
    });
  }

  getProducts(limit);
}

UpdateUi();
