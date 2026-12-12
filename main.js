const API_URL = "https://pokeapi.co/api/v2/pokemon/";
const form = document.querySelector("#search-form");
const searchInput = document.querySelector("#pokemon-search");
const searchButton = document.querySelector("#search-button");
const feedback = document.querySelector("#feedback");
const card = document.querySelector("#pokemon-card");
const pokemonImage = document.querySelector("#pokemon-image");
const pokemonNumber = document.querySelector("#pokemon-number");
const pokemonName = document.querySelector("#pokemon-name");
const pokemonAbility = document.querySelector("#pokemon-ability");
const shinyButton = document.querySelector("#shiny-button");
const shinyDialog = document.querySelector("#shiny-dialog");
const shinyImage = document.querySelector("#shiny-image");
const dialogTitle = document.querySelector("#dialog-title");
const shinyCaption = document.querySelector("#shiny-caption");

let currentPokemon = null;

function setFeedback(message, state = "info") {
  feedback.textContent = message;
  feedback.dataset.state = state;
}

function formatPokemonName(name) {
  return name.replace(/-/g, " ");
}

function getSprite(pokemon, shiny = false) {
  const sprites = pokemon.sprites;
  return shiny
    ? sprites.front_shiny || sprites.other?.["official-artwork"]?.front_shiny
    : sprites.front_default || sprites.other?.["official-artwork"]?.front_default;
}

function renderPokemon(pokemon) {
  const normalSprite = getSprite(pokemon);
  currentPokemon = pokemon;
  card.hidden = false;
  pokemonName.textContent = formatPokemonName(pokemon.name);
  pokemonNumber.textContent = `N.º ${String(pokemon.id).padStart(3, "0")}`;
  pokemonAbility.textContent = pokemon.abilities[0]
    ? formatPokemonName(pokemon.abilities[0].ability.name)
    : "No disponible";
  pokemonImage.src = normalSprite || "";
  pokemonImage.alt = normalSprite ? `Sprite de ${pokemon.name}` : "Sprite no disponible";
  shinyButton.disabled = !getSprite(pokemon, true);
  shinyButton.textContent = shinyButton.disabled
    ? "Sprite shiny no disponible"
    : "Ver versión shiny ✦";
}

async function searchPokemon(query) {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) {
    setFeedback("Introduce un nombre o número de Pokédex.", "error");
    return;
  }

  searchButton.disabled = true;
  searchButton.querySelector("span").textContent = "Buscando…";
  setFeedback("Consultando PokéAPI…");
  card.hidden = true;

  try {
    const response = await fetch(`${API_URL}${encodeURIComponent(normalizedQuery)}`);
    if (response.status === 404) {
      throw new Error("No hemos encontrado ese Pokémon. Comprueba el nombre o número.");
    }
    if (!response.ok) {
      throw new Error("PokéAPI no está disponible en este momento. Inténtalo de nuevo.");
    }

    const pokemon = await response.json();
    renderPokemon(pokemon);
    setFeedback(`Resultado encontrado: ${formatPokemonName(pokemon.name)}.`);
  } catch (error) {
    setFeedback(error instanceof TypeError
      ? "No se ha podido conectar con PokéAPI. Revisa tu conexión e inténtalo de nuevo."
      : error.message, "error");
  } finally {
    searchButton.disabled = false;
    searchButton.querySelector("span").textContent = "Buscar";
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  searchPokemon(searchInput.value);
});

shinyButton.addEventListener("click", () => {
  if (!currentPokemon) return;
  const sprite = getSprite(currentPokemon, true);
  if (!sprite) return;

  dialogTitle.textContent = `${formatPokemonName(currentPokemon.name)} · shiny`;
  shinyImage.src = sprite;
  shinyImage.alt = `Sprite shiny de ${currentPokemon.name}`;
  shinyCaption.textContent = `N.º ${String(currentPokemon.id).padStart(3, "0")} · Forma variocolor`;
  shinyDialog.showModal();
});
