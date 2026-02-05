//Codigo de Discord
const input = document.querySelector(".input");
const range = document.querySelector(".range");
const rangeNum = document.querySelector(".rangeNum");
const output = document.querySelector(".output");

const alphabet = [
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z"
];

//Creamo una funcion para cifrar el caracter segun su indice en el alfabeto
function cypherChar(char) {
  //Indice del caracter en el alfabeto
  const oldIndex = alphabet.indexOf(char);
  //El segundo argumento es la base de valor con la que inicia
  const valueRange = parseInt(range.value, 10);

  //Indice nuevo
  const newIndex = oldIndex + valueRange;
  //retornamos un valor y condicionamos si se pasa de la longitud del alfabeto
  return (newIndex < alphabet.length) ? alphabet[newIndex] : alphabet[newIndex - oldIndex - 1];
}

function cypherText(text) {
	
  return text.toLowerCase().split("").map(char => cypherChar(char)).join("")
}

input.addEventListener("input", (event) => {
  output.innerText = cypherText(input.value);
});

range.addEventListener("input", (event) => {
  rangeNum.innerText = event.currentTarget.value;
  
  output.innerText = cypherText(input.value);
})




































/* MI CODIGO


const input = document.querySelector(".input")
const range = document.querySelector(".range")
const rangeNum = document.querySelector(".rangeNum")
let output = document.querySelector(".output")
let valueRange = document.querySelector(".range").value
let valueInput = document.querySelector(".input").value

const abc = ['a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z']
valueRange = parseInt(valueRange)

let textoCifrado,res

function iterador(x,i){

	res = abc.indexOf(x)+valueRange
	if(res>abc.length){
		res = res-abc.indexOf(x)-1
	}
	textoCifrado = abc[res]

}

//Funcion de conversor
const conversor = ()=>{

	arrayCodigo = valueInput.split("")

	arrayCodigo.forEach(iterador)
}

function updateValue(e){
	input.textContent = e.srcElement.value
	

}

//Evento de input
input.addEventListener('input',()=>{
	valueInput = document.querySelector(".input").value
	valueInput = valueInput.toLowerCase()
	conversor()


	console.group("Datos")
	console.log(`Input = ${valueInput}
abcIndex = ${abc.indexOf(valueInput)}
rango = ${valueRange}
resultado = ${res}
Cifrado = ${abc[res]}`)
	console.groupEnd("Datos")


	output.innerText += `${textoCifrado}`

})


//Evento de rango
range.addEventListener("input",()=>{
	valueRange = document.querySelector(".range").value
	rangeNum.innerText = `${valueRange}`
	valueRange = parseInt(valueRange)


})


*/