const pokemonList = document.getElementById('pokemonList')
const loadMoreButton = document.getElementById('loadMoreButton')

const maxRecords = 151
const limit = 10
let offset = 0;

function convertPokemonToLi(pokemon) {
    return `
        <li class="pokemon ${pokemon.type}" onclick="openPokemonModal(${pokemon.number})">
            <span class="number">#${pokemon.number}</span>
            <span class="name">${pokemon.name}</span>

            <div class="detail">
                <ol class="types">
                    ${pokemon.types.map((type) => `<li class="type ${type}">${type}</li>`).join('')}
                </ol>

                <img src="${pokemon.photo}" alt="${pokemon.name}">
            </div>
        </li>
    `
}

function loadPokemonItens(offset, limit) {
    pokeApi.getPokemons(offset, limit).then((pokemons = []) => {
        const newHtml = pokemons.map(convertPokemonToLi).join('')
        pokemonList.innerHTML += newHtml
    })
}

loadPokemonItens(offset, limit)

loadMoreButton.addEventListener('click', () => {
    offset += limit
    const qtdRecordsWithNexPage = offset + limit

    if (qtdRecordsWithNexPage >= maxRecords) {
        const newLimit = maxRecords - offset
        loadPokemonItens(offset, newLimit)

        loadMoreButton.parentElement.removeChild(loadMoreButton)
    } else {
        loadPokemonItens(offset, limit)
    }
})


async function showPokemonDescription(id) {

    const response = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`)
    const data = await response.json()

    const entry = data.flavor_text_entries.find(
        item => item.language.name === "en"
    )

    const description = entry ? entry.flavor_text : "Descrição não encontrada"

    const box = document.getElementById("pokemonDescription")

    box.innerHTML = `
        <h2>${data.name}</h2>
        <p>${description}</p>
    `
}

async function openPokemonModal(id){

    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
    const pokemon = await response.json()

    const name = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)

    const modal = document.getElementById("pokemonModal")
    const modalBody = document.getElementById("modalBody")

    modalBody.innerHTML = `
        <h2>${name}</h2>
        <img src="${pokemon.sprites.other.dream_world.front_default}" width="120">
        <p>Experiência: ${pokemon.base_experience}</p>
        <p>Altura: ${pokemon.height/10} m</p>
        <p>Peso: ${pokemon.weight/10} kg</p>
    `

    modal.style.display = "flex"
}

document.getElementById("closeModal").onclick = function(){
    document.getElementById("pokemonModal").style.display = "none"
}