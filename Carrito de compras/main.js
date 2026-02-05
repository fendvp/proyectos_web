// Array de objetos
const items = 
	[{
		id: 0,
		title: "Fila Disruptor",
		img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJDhbu8CVBM8zcp8T7LtZA1Bo4fnL-1-MTB_k2xVgx2V0Zt3LZsgXO7w4P1fs1ayYbCCA&usqp=CAU",
		price: 70000,
		quantity: 0

	},
	{
		id:1,
		title: "Nike Air Max",
		img:"https://img.freepik.com/fotos-premium/zapatillas-correr-sobre-fondo-blanco_10541-635.jpg",
		price: 53000,
		quantity: 0
	},
	{
		id:2,
		title: "Adidas Max",
		img:"https://www.worten.es/i/291a14ffd3f98e1263a937c5489fa451ea2fcaad.jpg",
		price: 27000,
		quantity: 0
	},
	{
		id:3,
		title: "Puma Pro Classic",
		img:"https://static.vecteezy.com/system/resources/previews/002/259/775/large_2x/sneakers-on-white-background-free-photo.jpg",
		price: 68000,
		quantity: 0
	},
	{
		id:4,
		title: "Topper Raven",
		img:"https://static.vecteezy.com/system/resources/previews/009/806/986/non_2x/blue-sport-running-shoes-isolated-on-white-background-free-photo.jpg",
		price: 44000,
		quantity: 0
	}]

const cartObject = {
	total: 0
}



const mainCont = document.querySelector(".main");

const addRemove = document.querySelector(".addRemove")
const addCard = document.getElementById("addCard");
const removeCard = document.getElementById("removeCard");
const cardList = document.querySelectorAll(".card");



// Agregar card
addCard.addEventListener("click",()=>{

	// creamos el Node Element para las cards y el fragmento
	const card = document.createElement("div");
	const fragment = document.createDocumentFragment();
	// Le agregamos la clase card
	card.classList.add("card");
	// agregamos las cards al fragmento
	fragment.appendChild(card);
	// agregamos el fragmento al contenedor
	mainCont.appendChild(fragment);
	// creamos una Node List para las cards
	const cardList = document.querySelectorAll(".card");
	

	let random = Math.round(Math.random()*(items.length+1)-1);
	if(random<0){
		random=4;
	}else if(random>4){
		random=2;
	}


	card.innerHTML = `
					<div class="card__img">
						<img src="${items[random].img}" alt="">
					</div>
					<h3 class="card__title">${items[random].title}</h3>
					<p class="card__price">$ ${items[random].price}</p>
					<button class="card__btn" value="${items[random].id}">Añadir al carrito</button>`;
	
	cardList[cardList.length-1] = mainCont.insertBefore(cardList[cardList.length-1], addRemove);
	const addToCart = document.querySelectorAll(".card__btn");


	// Funcionalidad del carrito de compras


	// si es el mismo item identificarlo y sumar a la cantidad
	// Crear funcion para elimiar cart-item



	
	addToCart.forEach((item,i)=>{
		
		addToCart[i].addEventListener("click",()=>{
				



			const cartEmpty = document.querySelector(".cart-empty");
			const cartTotal = document.querySelector(".cart-total");
			cartEmpty.style.display = "none";
			cartTotal.style.display = "block";

			const cartCont = document.querySelector(".cartToggle");
			const cartItem = document.createElement("div");
			const fragment = document.createDocumentFragment();
			cartItem.classList.add("cart-items");
			fragment.appendChild(cartItem);
			cartCont.appendChild(fragment);

			const itemList = document.querySelectorAll(".cart-items");
			console.log(itemList)
			console.log(items)
			

			cartItem.innerHTML = `
				<p class="cart-item quantity">${items[item.value].quantity+= 1 }</p>
				<p class="cart-item name">${items[item.value].title}</p>
				<p class="cart-item price"><b>$${items[item.value].price}</b></p>
				<button class="cart-item delete"><i class="fa-solid fa-x"></i></button>
			`;

			cartCont.insertBefore(cartItem, cartTotal);
			
			cartTotal.innerHTML = `
				Total: <b>$ ${cartObject.total += items[item.value].price}</b>
			`			

			const cartItemDelete = document.querySelectorAll(".delete");
			
			cartItemDelete.forEach((btn,j)=>{
				cartItemDelete[j].addEventListener("click",(e)=>{
					console.log(cartItemDelete)
					cartCont.removeChild(itemList[i])
				})
			})
		})	
	})

})



// Remover card
removeCard.addEventListener("click",()=>{
	const cardImg = document.querySelectorAll(".card__img")
	const cardList = document.querySelectorAll(".card")
	cardList[cardList.length-1].remove()
	const addToCart = document.querySelectorAll(".card__btn");

	console.log(addToCart)
})




// Problema 1
// Al tocar el addToCart varias veces antes de agregar al carrito se ejecuta el forEach