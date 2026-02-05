const URL = "https://pokeapi.co/api/v2/pokemon/";

const searchInput = document.querySelector("#search");
const pokedexContainer = document.querySelector("#pokedex")

//Funcion para mostrar los tipos de errores
function showError(msg){
	pokedexContainer.innerHTML = `<p>${msg}</p>`
}


/*
FUNCION PRINCIPAL
*/
async function searchPokemon() {

	// Valor de input en minusculas 
	const searchedPokemon = searchInput.value.toLowerCase()

	try {
		//Hacemos la peticion
		//Conectamos la API con el valor del input
		const response = await fetch(URL + searchedPokemon)

		//error de coincidencia antes de convertir promesa en JSON
		if(!response.ok){
			showError(`No se encontro ningun pokemon llamado: ${searchedPokemon}`)

			//retornamos para que no continue ejecutando y evite mostrar el catch
			return;
		}

		//Convertimos la promesa en JSON
		const data = await response.json()
		


		//Agregamos codigo html dentro del container
		pokedexContainer.innerHTML =
		`
			<h2>${data.name.toUpperCase()}</h2>
			<img src="${data.sprites.front_default}" alt="${data.name.toLowerCase()}">
			<p>Numero: ${data.id}</p>
			<p>Altura: ${data.height/10}m</p> 
			<p>Peso: ${data.weight/10}kg</p>
		`

	} catch(e) {
		console.log(e)
		showError(`Ha ocurrido un error al buscar el Pokemon`)

	}

}



document.querySelector("#btn-search").addEventListener("click",searchPokemon)