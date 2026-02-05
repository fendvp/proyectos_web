// Array de objetos
const items = [
  {
    id: 0,
    title: "Fila Disruptor",
    img:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJDhbu8CVBM8zcp8T7LtZA1Bo4fnL-1-MTB_k2xVgx2V0Zt3LZsgXO7w4P1fs1ayYbCCA&usqp=CAU",
    price: 70000,
    quantity: 0
  },
  {
    id: 1,
    title: "Nike Air Max",
    img:
      "https://img.freepik.com/fotos-premium/zapatillas-correr-sobre-fondo-blanco_10541-635.jpg",
    price: 53000,
    quantity: 0
  },
  {
    id: 2,
    title: "Adidas Max",
    img: "https://www.worten.es/i/291a14ffd3f98e1263a937c5489fa451ea2fcaad.jpg",
    price: 27000,
    quantity: 0
  },
  {
    id: 3,
    title: "Puma Pro Classic",
    img:
      "https://static.vecteezy.com/system/resources/previews/002/259/775/large_2x/sneakers-on-white-background-free-photo.jpg",
    price: 68000,
    quantity: 0
  },
  {
    id: 4,
    title: "Topper Raven",
    img:
      "https://static.vecteezy.com/system/resources/previews/009/806/986/non_2x/blue-sport-running-shoes-isolated-on-white-background-free-photo.jpg",
    price: 44000,
    quantity: 0
  }
];

const cartObject = {
  total: 0
};

const mainCont = document.querySelector(".main");
const addRemove = document.querySelector(".addRemove");
const addCard = document.getElementById("addCard");
const removeCard = document.getElementById("removeCard");
const cardList = document.querySelectorAll(".card");
const cartEmpty = document.querySelector(".cart-empty");
const cartTotal = document.querySelector(".cart-total");
const cartCont = document.querySelector(".cartToggle");

addCard.addEventListener("click", () => {
  const item = getRandomItem();
  const cardItem = createItemCard(item);

  // insertamos cardItem antes de los botones +/-
  mainCont.insertBefore(cardItem, addRemove);
});

function getRandomItem() {
  // al usar floor, piso, nos aseguramos de elegir un nro entero
  // entre 0 y 4 inclusive
  const random = Math.floor(Math.random() * items.length);

  return items[random];
}

function createItemCard(item) {
  const card = document.createElement("div");

  card.classList.add("card");

  card.innerHTML = `
    <div class="card__img">
      <img src="${item.img}" alt="">
		</div>
		<h3 class="card__title">${item.title}</h3>
		<p class="card__price">$ ${item.price}</p>`;
  
  // como crear el botón tiene bastante complejidad (su propio event listener
  // por ejemplo) lo separo en su propia función
  const addToCartButton = createAddToCartButton(item);
  card.appendChild(addToCartButton);

  return card;
}

function createAddToCartButton(item) {
  const addToCartButton = document.createElement("button");

  addToCartButton.innerText = "Añadir al carrito";
  addToCartButton.classList.add("card__btn");

  addToCartButton.addEventListener("click", () => {
    cartEmpty.style.display = "none";
    cartTotal.style.display = "block";

    const selectedItem = items.find(
      (currentItem) => currentItem.id === item.id
    );
    
    const cartItem = addItemToCart(selectedItem);

    cartCont.insertBefore(cartItem, cartTotal);

    cartTotal.innerHTML = `Total: <b>$ ${cartObject.total}</b>`;
  });
  
  return addToCartButton;
}

function addItemToCart(item) {
  const cartItemId = `cart-item-${item.id}`;
  
  const total = cartObject.total + item.price;
  updateTotal(total);
  
  if (item.quantity > 0) {
    item.quantity += 1;
    
    const cartItem = document.getElementById(cartItemId);

    const cartItemQuantity = cartItem.querySelector(".quantity");
    cartItemQuantity.innerText = item.quantity;
    
    const cartItemPrice = cartItem.querySelector(".price");
    cartItemPrice.innerText = item.quantity * item.price;
    
    return cartItem;
  }
  
  const cartItem = document.createElement("div");
  
  cartItem.setAttribute("id", cartItemId);

  cartItem.classList.add("cart-items");

  item.quantity = 1;

  cartItem.innerHTML = `
	  <p class="cart-item quantity">${item.quantity}</p>
		<p class="cart-item name">${item.title}</p>
		<p class="cart-item price"><b>$${item.price}</b></p>
	`;
  
  cartItem.appendChild(createDeleteButton(item));

  return cartItem;
}

function updateTotal(total) {
  cartObject.total = total;
  cartTotal.innerHTML = `Total: <b>$ ${total}</b>`;
}

function createDeleteButton(item) {
  const button = document.createElement("button");
  
  button.classList.add("cart-item");
  button.classList.add("delete");
  
  button.innerHTML = `<i class="fa-solid fa-x"></i>`;
  
  button.addEventListener("click", () => {
    const cartItem = document.getElementById(`cart-item-${item.id}`);
    const total = cartObject.total - (item.quantity * item.price);
    updateTotal(total);
    item.quantity = 0;
    cartItem.parentNode.removeChild(cartItem);
  });
  
  return button;
}