# Pokédex — Shiny Check

A small browser-based Pokédex that uses the [PokéAPI](https://pokeapi.co/) to search for a Pokémon and display its standard and shiny sprites.

The project focuses on consuming a public REST API with **vanilla JavaScript**, HTML and CSS.

## Features

- Search for a Pokémon by name or Pokédex identifier.
- Retrieve Pokémon data from PokéAPI.
- Display the Pokémon's standard sprite.
- Open a modal to view its shiny sprite.
- Show an ability from the returned Pokémon data.

## Tech stack

- JavaScript (vanilla)
- HTML5
- CSS3
- Bootstrap 4
- [PokéAPI](https://pokeapi.co/)

## Run locally

No build step is required.

1. Clone this repository.
2. Open `index.html` in a browser. For the most reliable local development experience, serve the folder with a simple local HTTP server.
3. Enter a Pokémon name or ID and submit the search.

## Project structure

- `index.html` — page structure and search form.
- `main.js` — API request and DOM interactions.
- `estilos.css` — custom styles.

## Possible improvements

- Add loading and API error states.
- Improve input validation and accessibility.
- Avoid registering modal event listeners repeatedly after each search.

---

Developed by [mojial](https://github.com/mojial).