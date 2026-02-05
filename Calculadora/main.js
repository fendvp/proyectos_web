const operation = document.getElementById("operation");
const resultText = document.getElementById("result")
const btns = document.querySelectorAll(".btn");
const del = document.getElementById("del")
const deleteAll = document.getElementById("deleteAll")

let text = "";
let restart;


btns.forEach(myFunction);

function myFunction(btn){
	btn.addEventListener("click",()=>{
		let valor = btn.value;
		let resultado = "";
		if(restart){
			text="";
			operation.innerText ="";
			result.innerText ="";
			operation.style.fontSize = "1em"
			operation.style.color = "#fff"
			restart =false;		
		}


		text = operation.innerText+=`${valor}`
		
		console.log(text)

		if(btn.id==="="){

			resultado = eval(text)
			result.innerText+= `${resultado}`
			console.log(resultado)
			operation.style.fontSize = ".65em"
			operation.style.color="#ddd"
			restart = true;
		}
		
	});
};

del.addEventListener("click",(e)=>{
	text = text.substring(0,text.length-1);
	operation.innerText = `${text}`
})

deleteAll.addEventListener("click",(e)=>{
	operation.innerText = "";
	result.innerText = "";
	console.clear()
})