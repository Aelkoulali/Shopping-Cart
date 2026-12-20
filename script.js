// Declare variables
const cartContainer = document.getElementById("cart-container");
const productsContainer = document.getElementById("products-container");
const dessertCards = document.getElementById("dessert-card-container");
const cartBtn = document.getElementById("cart-btn");
const clearCartBtn = document.getElementById("clear-cart-btn");
const totalNumberOfItems = document.getElementById("total-items");
const cartSubTotal = document.getElementById("subtotal");
const cartTaxes = document.getElementById("taxes");
const cartTotal = document.getElementById("total");

const showHideCartSpan = document.getElementById("show-hide-cart");
let isCartShowing = false;

// Products array
const products = [
    {
      id: 1,
      name: "Vanilla Cupcakes",
      price: 12.99,
      category: "Cupcake", 
      image: "images/Vanilla_Cupcakes.png"     
    },
    {
      id: 2,
      name: "French Macarons",
      price: 23.99,
      category: "Macaron",
      image: "images/French_Macarons.png"
    },
    {
      id: 3,
      name: "Pumpkin Cupcakes",
      price: 11.99,
      category: "Cupcake",
      image: "images/Pumpkin_Cupcakes.png"
    },
    {
      id: 4,
      name: "Chocolate Cupcakes",
      price: 12.99,
      category: "Cupcake",
      image: "images/Chocolate_Cupcakes.png"
    },
    {
      id: 5,
      name: "Chocolate Pretzels",
      price: 10.99,
      category: "Pretzel",
      image: "images/Chocolate_Pretzels.png"
    },
    {
      id: 6,
      name: "Strawberry Ice Cream",
      price: 5.99,
      category: "Ice Cream",
      image: "images/Strawberry_Ice_Cream.png"
    },
    {
      id: 7,
      name: "Chocolate Macarons",
      price: 19.99,
      category: "Macaron",
      image: "images/Chocolate_Macarons.png"
    },
    {
      id: 8,
      name: "Strawberry Pretzels",
      price: 4.99,
      category: "Pretzel",
      image: "images/Strawberry_Pretzels.png"
    },
    {
      id: 9,
      name: "Butter Pecan Ice Cream",
      price: 5.99,
      category: "Ice Cream",
      image: "images/Butter_Pecan_Ice_Cream.png"
    },
    {
      id: 10,
      name: "Rocky Road Ice Cream",
      price: 5.99,
      category: "Ice Cream",
      image: "images/Rocky_Road_Ice_Cream.png"
    },
    {
      id: 11,
      name: "Vanilla Macarons",
      price: 18.99,
      category: "Macaron",
      image: "images/Vanilla_Macarons.png"
    },
    {
      id: 12,
      name: "Lemon Cupcakes",
      price: 12.99,
      category: "Cupcake",
      image: "images/Lemon_Cupcakes.png"
    },
  ];

// Loop forEach () over products array
products.forEach(
    ({name, id, price, category, image}) => {
        dessertCards.innerHTML+= 
        `
        <div class="dessert-card">
        <div class="dessert-image">
        <img src="${image}" alt="${name}">        
        </div>
        <div>
        <h2>${name}</h2>
        <p class="dessert-price">$${price}</p>
        <p class="product-category">${"Category: " }${category}</p>
        <button id="${id}" class="btn add-to-cart-btn">${"Add to cart"}</button>
        </div>
        </div>
        `;
    }
);
  
// Declare ShoppingCar class 
class ShoppingCart {
    constructor(){
        this.items = [];
        this.total = 0;
        this.taxRate = 8.25;
    }

    addItem(id, products) {
        const product = products.find(item => item.id === id); //id property of item === id parameter passed to addItem
        const {name, price} = product;
        this.items.push(product);
        const totalCountPerProduct = {};
        this.items.forEach((dessert) => {
          totalCountPerProduct[dessert.id] = (totalCountPerProduct[dessert.id] || 0) + 1; 
        });
        const currentProductCount = totalCountPerProduct[product.id];
        const currentProductCountSpan = document.getElementById(`product-count-for-id${id}`);
        currentProductCount > 1 ? currentProductCountSpan.textContent = `${currentProductCount}x`
        : productsContainer.innerHTML += 
        `<div class="product" id="dessert${id}">
        <div class="product-image">
        <img src="${image}" alt="${name}">
        </div>
        <div>
         <p><span class="product-count" id="product-count-for-id${id}"></span>${name}</p>
         <p>${price}</p>         
         </div>
        </div>
        `;
    }

// Access the total number of items in the cart
getCounts(){
  return this.items.length;
  }
// Clear cart
clearCart(){
  if(!this.items.length){
    alert("Your shopping cart is already empty");
    return; // to stop the execution
  }
  const isCartCleared = confirm("Are you sure you want to clear all items from your shopping cart?");
  if(isCartCleared){
    this.items = [];
    this.total = 0;
    productsContainer.innerHTML = "";
    totalNumberOfItems.textContent = 0;
    cartSubTotal.textContent = 0;
    cartTaxes.textContent = 0;
    cartTotal.textContent = 0;
  }

}

// calculate the total of taxes
calculateTaxes(amount){
  return parseFloat(((this.taxRate / 100) * amount).toFixed(2));
}

// Calculate total price of the cart 
calculateTotal(){
  const subTotal = this.items.reduce((total, item) => total + item.price,0); // initial value = 0
  const tax = this.calculateTaxes(subTotal);
  this.total = subTotal + tax;
  cartSubTotal.textContent = `$${subTotal.toFixed(2)}`;
  cartTaxes.textContent = `$${tax.toFixed(2)}`; 
  cartTotal.textContent = `$${this.total.toFixed(2)}`;
  return this.total;
}

};

// Add item to cart
const cart = new ShoppingCart();
const addToCartBtns = document.getElementsByClassName("add-to-cart-btn");
[...addToCartBtns].forEach((btn) => { btn.addEventListener("click", event => {
  cart.addItem(Number(event.target.id), products); // Number() convert String id to number
  totalNumberOfItems.textContent = cart.getCounts(); //update the total number of items 
  cart.calculateTotal();
  })
 }
);

// cartBtn event
cartBtn.addEventListener("click", () =>{
  isCartShowing = !isCartShowing;
  showHideCartSpan.textContent = isCartShowing ? "Hide" : "Show";
  cartContainer.style.display = isCartShowing ? "block" : "none";
});

// clearCartBtn event
clearCartBtn.addEventListener("click", cart.clearCart.bind(cart));