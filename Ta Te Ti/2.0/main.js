//Screens
const screenStart = document.querySelector(".screen0");
const screenGame = document.querySelector(".screen1");
const screenWin = document.querySelector(".screen2");

//Buttons
const btnStart = document.querySelector(".btnStart")
const btnTabla = document.querySelectorAll(".btnTabla")
const btnRestart = document.querySelector(".btnRestart")
const btnAtras = document.querySelector(".btnAtras")
const btnX = document.querySelectorAll(".btnX")
const btnO = document.querySelectorAll(".btnO")
const btnWin = document.querySelector(".btnWin")
const winner = document.querySelector(".win-winner")

//Buttons Events

btnStart.addEventListener("click",()=>{
	screenStart.style.display ="none";
	screenGame.style.display = "grid";
	screenWin.style.display ="none";
})

btnAtras.addEventListener("click",()=>{
	screenStart.style.display = "flex";
	screenGame.style.display = "none";
	screenWin.style.display= "none";
})



btnRestart.addEventListener("click",()=>{
	for(i=0;i<9;i++){
		btnX[i].style.opacity="0";
		btnO[i].style.opacity="0";
	}
	turno=0;
	for(i=0;i<9;i++){
		x[i] = false;
		o[i] = false;
	}
})

btnWin.addEventListener("click",()=>{
	screenWin.style.display="none";
	screenGame.style.display="none";
	screenStart.style.display="flex";
})


//Game Function

let turno = 0;
const tablero = [];
const x=[];
const o=[];

const btnPulsado = (e, pos) =>{
	turno++;
	const btn = e.target;
	let resto = turno % 2

	if(resto==1){
		btnX[pos].style.opacity="1";
		btnO[pos].style.opacity="0";
		x[pos]=true;
		o[pos]=false;

	} else if(resto==0){
		btnX[pos].style.opacity="0";
		btnO[pos].style.opacity="1";
		x[pos]=false;
		o[pos]=true;
	}

	if(x[0] && x[1] && x[2] ||
		x[3] && x[4] && x[5] ||
		x[6] && x[7] && x[8] ||
		x[0] && x[3] && x[6] ||
		x[1] && x[4] && x[7] ||
		x[2] && x[5] && x[8] ||
		x[0] && x[4] && x[8] ||
		x[2] && x[4] && x[6]){
		screenWin.style.display="flex";
		screenGame.style.display="none";
		winner.innerHTML="Ah ganado el Jugador 1"
			for(i=0;i<9;i++){
		btnX[i].style.opacity="0";
		btnO[i].style.opacity="0";
		}
		turno=0;
		for(i=0;i<9;i++){
			x[i] = false;
			o[i] = false;
		}
	} else if(o[0] && o[1] && o[2] ||
		o[3] && o[4] && o[5] ||
		o[6] && o[7] && o[8] ||
		o[0] && o[3] && o[6] ||
		o[1] && o[4] && o[7] ||
		o[2] && o[5] && o[8] ||
		o[0] && o[4] && o[8] ||
		o[2] && o[4] && o[6]){
		screenWin.style.display="flex";
		screenGame.style.display="none";
		winner.innerHTML="Ah ganado el Jugador 2 "
			for(i=0;i<9;i++){
		btnX[i].style.opacity="0";
		btnO[i].style.opacity="0";
		}
		turno=0;
		for(i=0;i<9;i++){
			x[i] = false;
			o[i] = false;
		}

	}


	console.group(`Turno ${turno}`)
	


	console.groupEnd(`Turno ${turno}`)

}



btnTabla.forEach(
	(obj, i) =>obj.addEventListener("click", (e) =>btnPulsado(e,i)))


console.log(btnTabla)



