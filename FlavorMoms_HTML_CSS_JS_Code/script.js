// script.js

function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  // demo credentials (replace with server-side auth in production)
  if (email === "user@example.com" && password === "1234") {
    alert("Login successful");
    window.location.href = "menu.html";
  } else {
    alert("Invalid credentials");
  }
}

function loadDishes() {
  const dishes = [
    { name: "Veg Biryani", cook: "Anita", price: 150, image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/07/veg-biryani.jpg" },
    { name: "Paneer Butter Masala", cook: "Anita", price: 180, image: "https://www.vegrecipesofindia.com/wp-content/uploads/2021/07/paneer-butter-masala-1.jpg" },
    { name: "Masala Dosa", cook: "Radha", price: 60, image: "https://www.cookwithmanali.com/wp-content/uploads/2022/05/Masala-Dosa.jpg" },
    { name: "Onion Uthappam", cook: "Radha", price: 50, image: "https://www.vegrecipesofindia.com/wp-content/uploads/2022/02/onion-uthappam.jpg" },
    { name: "Samosa", cook: "Meera", price: 25, image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2020/08/samosa-recipe-1.jpg" },
    { name: "Kachori", cook: "Meera", price: 30, image: "https://www.indianrecipespedia.com/wp-content/uploads/2019/02/kachori-recipe.jpg" },
    { name: "Gulab Jamun", cook: "Latha", price: 40, image: "https://www.cookwithkushi.com/wp-content/uploads/2021/10/gulab_jamun_11.jpg" },
    { name: "Rasgulla", cook: "Latha", price: 50, image: "https://www.vegrecipesofindia.com/wp-content/uploads/2020/03/rasgulla-recipe.jpg" },
    { name: "Idli Vada", cook: "Sunitha", price: 35, image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/05/idli-vada.jpg" },
    { name: "Pongal", cook: "Sunitha", price: 40, image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/07/ven-pongal-recipe.jpg" },
    { name: "Lemon Rice", cook: "Deepa", price: 45, image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/06/lemon-rice-recipe.jpg" },
    { name: "Tomato Bath", cook: "Deepa", price: 50, image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/05/tomato-rice-recipe.jpg" },
    { name: "Chicken Curry", cook: "Geetha", price: 190, image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/06/chicken-curry-recipe.jpg" },
    { name: "Mutton Biryani", cook: "Geetha", price: 250, image: "https://www.homemade-food-recipes.com/wp-content/uploads/2018/06/mutton-biryani.jpg" },
    { name: "Mango Pickle Jar", cook: "Sangeetha", price: 80, image: "https://www.archanaskitchen.com/images/archanaskitchen/1-Author/Namrata_M/Pickles/Mango_Pickle-1.jpg" },
    { name: "Ginger Pickle", cook: "Sangeetha", price: 70, image: "https://www.picklesandmango.com/wp-content/uploads/2019/03/ginger-pickle.jpg" },
    { name: "Mysore Pak", cook: "Divya", price: 60, image: "https://www.archanaskitchen.com/images/archanaskitchen/1-Author/Nidhi/Mysore_Pak-5.jpg" },
    { name: "Badusha", cook: "Divya", price: 65, image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2019/08/badhusha-recipe.jpg" },
    { name: "Chapathi Kurma", cook: "Bhavani", price: 75, image: "https://www.secondrecipe.com/wp-content/uploads/2021/08/chapati-and-potato-curry.jpg" },
    { name: "Parotta Kurma", cook: "Bhavani", price: 90, image: "https://img-global.cpcdn.com/recipes/8c2a2a3a0a0d6d3d/680x482cq70/parotta-recipe.jpg" },
    { name: "Burger", cook: "Lakshmi", price: 100, image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2020/06/homemade-veg-burger.jpg" },
    { name: "Sandwich", cook: "Lakshmi", price: 80, image: "https://www.saffronstreak.com/wp-content/uploads/2020/11/grilled-sandwich.jpg" },
    { name: "Mini Idli Sambar", cook: "Preethi", price: 40, image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2017/04/mini-idli.jpg" },
    { name: "Rava Upma", cook: "Preethi", price: 35, image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/08/rava-upma-recipe.jpg" },
    { name: "Cutlet", cook: "Saranya", price: 30, image: "https://www.indianveggiedelight.com/wp-content/uploads/2021/09/veggie-cutlet-featured.jpg" },
    { name: "Vada Pav", cook: "Saranya", price: 45, image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2019/09/vada-pav-recipe.jpg" },
    { name: "Bendakaya Curry", cook: "Pushpa", price: 60, image: "https://www.archanaskitchen.com/images/archanaskitchen/1-Author/Pushpa/Bendakaya_Curry.jpg" },
    { name: "Aloo Fry", cook: "Pushpa", price: 50, image: "https://www.indianveggiedelight.com/wp-content/uploads/2021/09/aloo-fry-featured.jpg" },
    { name: "Sambar Rice", cook: "Revathi", price: 70, image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/02/sambar-rice.jpg" },
    { name: "Curd Rice", cook: "Revathi", price: 50, image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/04/curd-rice-thayir-sadam.jpg" }
  ];

  const dishList = document.getElementById("dish-list");
  if (!dishList) return;

  // clear previous content
  dishList.innerHTML = "";

  dishes.forEach(d => {
    const card = document.createElement("div");
    card.className = "dish-card";

    const img = document.createElement("img");
    img.src = d.image;
    img.alt = d.name;

    const title = document.createElement("h3");
    title.textContent = d.name;

    const cook = document.createElement("p");
    cook.textContent = "By " + d.cook;

    const price = document.createElement("p");
    price.textContent = "₹" + d.price;

    card.appendChild(img);
    card.appendChild(title);
    card.appendChild(cook);
    card.appendChild(price);

    dishList.appendChild(card);
  });
}
