const input = document.getElementById("input");
const add = document.getElementById("add");
const order = document.getElementById("order");
const tareasCont = document.querySelector(".tareas");
const tareasCompletadas = document.querySelector(".tareasCompletadas");
const fragmento = document.createDocumentFragment();
const dateCont = document.querySelector(".date")
const date = new Date()
const dia = date.getDate()
let mes = date.getMonth() + 1;
const año = date.getFullYear()


switch(mes){
	case 1:
		mes = "Enero";
		break; 
	case 2:
		mes = "Febrero";
		break; 
	case 3:
		mes = "Marzo";
		break; 
	case 4:
		mes = "Abril";
		break; 
	case 5:
		mes = "Mayo";
		break; 
	case 6:
		mes = "Junio";
		break; 
	case 7:
		mes = "Julio";
		break; 
	case 8:
		mes = "Agosto";
		break; 
	case 9:
		mes = "Septiembre";
		break; 
	case 10:
		mes = "Octubre";
		break; 
	case 11:
		mes = "Noviembre";
		break; 
	case 12:
		mes = "Diciembre";
		break; 
}

dateCont.innerHTML = 
	`
	<span class="dia">${dia}</span>
	<div class="saltoLinea">
		<span class="mes">${mes}</span>
		<span class="año">${año}</span>
	</div>
	`





add.addEventListener("click",()=>{
	const tarea = document.createElement("div");
	const tareaText = input.value;
	tarea.classList.add("tarea");
	tarea.innerHTML=`${tareaText}`;
	fragmento.appendChild(tarea);
	tareasCont.appendChild(fragmento);
	console.log(tareaText);
	input.setAttribute("value","0")
	tarea.addEventListener("click",()=>{
		tarea.classList.toggle("toggle");
	});


	order.addEventListener("click",()=>{
		const completadas = document.querySelectorAll(".toggle");
		completadas.forEach(item =>{
			tareasCompletadas.appendChild(item)
		})
		console.log(completadas)
		
	});


});

