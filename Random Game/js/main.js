//VARIABLES Y ARRAYS

const start = document.querySelector(".start");
const startBtn = document.querySelector(".startBtn")
const game = document.querySelector(".game")
const backBtn = document.querySelector(".backBtn")
const submit = document.querySelector(".submit")
const input = document.querySelector(".input")
const intentosBox = document.querySelector(".intentosBox")
const fragment = document.createDocumentFragment()
const gamePista = document.querySelector(".gamePista")
const registros = document.querySelector(".registros")
const p1 = document.querySelector(".p1")
const p2 = document.querySelector(".p2")
const gameOver = document.querySelector(".gameOver")
const gameForm = document.querySelector(".gameForm")
const restartBtn = document.querySelector(".restartBtn")

let numbers = [];
let back,ps;
let randomNumber = generarRandom();
let intentos = 0;

//Creacion de intentosBox

for(i=0;i<7;i++){
	const box = document.createElement('div')
	box.classList.add("box")
	fragment.appendChild(box)
}

intentosBox.appendChild(fragment)

const boxs = document.querySelectorAll(".box");
	
//FUNCIONES
function generarRandom(){
	return parseInt(Math.random()*100);
}

function resetear(){
	intentos = 0;
	randomNumber = generarRandom();
	for(i=0;i<boxs.length;i++){
		boxs[i].style.backgroundColor ="transparent";
	}

	ps = document.querySelectorAll(".ps")
	for(i=0;i<ps.length;i++){
		ps[i].remove;
		console.log(ps)
	}

}


//EVENTOS

// Boton de inicio
startBtn.addEventListener("click",(e)=>{
	start.classList.add("startOut")
	game.classList.add("gameIn")
})


//Boton de salida
backBtn.addEventListener("click",(e)=>{
	back = confirm("Estas seguro que deseas salir, tu progreso se perederá")
	if(back){
		resetear()
		start.classList.remove("startOut");
		game.classList.remove("gameIn")
	}
})


//Boton submit
submit.addEventListener("click",(e)=>{
	e.preventDefault()
	if(intentos<=6){
		numbers[intentos] = input.value;
		if(randomNumber!=numbers[intentos]){
			boxs[intentos].style.backgroundColor = "var(--primary-color)"

			p = document.createElement('div')
			p.classList.add("ps")



			if(randomNumber<numbers[intentos]){
				gamePista.innerHTML = "Menos"
				p.innerHTML = `El numero random es <b>MENOR</b> que ${numbers[intentos]}`

			}else{
				gamePista.innerHTML = "Mas"
				p.innerHTML = `El numero random es <b>MAYOR</b> que ${numbers[intentos]}`
			}
			registros.appendChild(p)
			intentos++;
		}else{
			p1.innerHTML = "Ganaste Campeon";
			p2.innerHTML = `El numero random era ${randomNumber} y lo conseguiste en el intento numero ${intentos+1}`
			gameForm.classList.add("formOut")
			gameOver.classList.add("overIn")
		}
	}else{		
		p1.innerHTML = "Perdiste Fracasado";
		p2.innerHTML = `El numero random era ${randomNumber}`
		gameForm.classList.add("formOut")
		gameOver.classList.add("overIn")
	}

})

restartBtn.addEventListener("click",(e)=>{
	resetear();
	gameForm.classList.remove("formOut")
	gameOver.classList.remove("overIn")

})