let cart = [];

/* LOAD CART FROM LOCAL STORAGE */

function loadCart(){

let storedCart = localStorage.getItem("cart");

if(storedCart){
cart = JSON.parse(storedCart);
}else{
cart = [];
}

updateCartCount();

}


/* SAVE CART */

function saveCart(){

localStorage.setItem("cart", JSON.stringify(cart));

updateCartCount();

}


/* UPDATE CART COUNT (Navbar) */

function updateCartCount(){

let count = 0;

for(let i=0;i<cart.length;i++){
count += cart[i].quantity;
}

let cartCount = document.getElementById("cart-count");

if(cartCount){
cartCount.innerText = count;
}

}


/* ADD ITEM TO CART */

function addToCart(name,price){

loadCart();

let found = false;

for(let i=0;i<cart.length;i++){

if(cart[i].name === name){

cart[i].quantity += 1;
found = true;

}

}

if(!found){

cart.push({
name:name,
price:price,
quantity:1
});

}

saveCart();

showToast(name + " added to cart");

}


/* TOAST POPUP (Zomato style) */

function showToast(message){

let toast = document.createElement("div");

toast.innerText = message;

toast.style.position = "fixed";
toast.style.bottom = "30px";
toast.style.right = "30px";
toast.style.background = "#333";
toast.style.color = "white";
toast.style.padding = "12px 18px";
toast.style.borderRadius = "6px";
toast.style.zIndex = "999";
toast.style.fontSize = "14px";
toast.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";

document.body.appendChild(toast);

setTimeout(function(){
toast.remove();
},2000);

}


/* DISPLAY CART */

function displayCart(){

loadCart();

let table = document.getElementById("cart-table");

if(!table) return;

table.innerHTML = "";

let total = 0;

for(let i=0;i<cart.length;i++){

let row = document.createElement("tr");


/* ITEM NAME */

let nameCell = document.createElement("td");
nameCell.innerText = cart[i].name;


/* PRICE */

let priceCell = document.createElement("td");
priceCell.innerText = "₹" + cart[i].price;


/* QUANTITY CONTROLS */

let quantityCell = document.createElement("td");

let minus = document.createElement("button");
minus.innerText = "-";

minus.onclick = function(){
decreaseQty(i);
};

let qty = document.createElement("span");
qty.innerText = " " + cart[i].quantity + " ";

let plus = document.createElement("button");
plus.innerText = "+";

plus.onclick = function(){
increaseQty(i);
};

quantityCell.appendChild(minus);
quantityCell.appendChild(qty);
quantityCell.appendChild(plus);


/* REMOVE BUTTON */

let actionCell = document.createElement("td");

let removeBtn = document.createElement("button");
removeBtn.innerText = "Remove";

removeBtn.onclick = function(){
removeItem(i);
};

actionCell.appendChild(removeBtn);


/* APPEND ROW */

row.appendChild(nameCell);
row.appendChild(priceCell);
row.appendChild(quantityCell);
row.appendChild(actionCell);

table.appendChild(row);


/* TOTAL PRICE */

total += cart[i].price * cart[i].quantity;

}

let totalElement = document.getElementById("cart-total");

if(totalElement){
totalElement.innerText = "Total: ₹" + total;
}

}


/* INCREASE QUANTITY */

function increaseQty(index){

cart[index].quantity += 1;

saveCart();

displayCart();

}


/* DECREASE QUANTITY */

function decreaseQty(index){

if(cart[index].quantity > 1){

cart[index].quantity -= 1;

}else{

cart.splice(index,1);

}

saveCart();

displayCart();

}


/* REMOVE ITEM */

function removeItem(index){

cart.splice(index,1);

saveCart();

displayCart();

}


/* CLEAR CART */

function clearCart(){

cart = [];

localStorage.removeItem("cart");

displayCart();

updateCartCount();

}


/* SEND CART DATA TO CHECKOUT */

function prepareCheckout(){

let cartData = document.getElementById("cart-data");

if(cartData){

cartData.value = JSON.stringify(cart);

}

}


/* PAGE LOAD */

document.addEventListener("DOMContentLoaded",function(){

loadCart();

displayCart();

});