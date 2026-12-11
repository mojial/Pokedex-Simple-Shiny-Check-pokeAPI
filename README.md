# Pokédex — Shiny Check

A lightweight Pokédex that searches the [PokéAPI](https://pokeapi.co/) and displays a Pokémon's standard sprite and first listed ability, with an option to view its shiny sprite.

## Features

- Search by Pokémon name or Pokédex ID.
- Retrieve Pokémon data from the public PokéAPI.
- Display the Pokémon's name, default sprite and first ability.
- Open a modal to view the corresponding shiny sprite.

## Tech stack

- HTML5
- CSS3
- Vanilla JavaScript
- Bootstrap 4
- jQuery and Popper.js
- [PokéAPI](https://pokeapi.co/)

## Run locally

No package installation or build step is required.

1. Clone this repository.
2. Start a local static server from the project directory:

   ```bash
   python -m http.server 8000
   ```

3. Open [http://localhost:8000](http://localhost:8000).
4. Enter a Pokémon name or ID and submit the search.

The application uses the public PokéAPI and does not require an API key. An internet connection is needed to retrieve Pokémon data and load the external Bootstrap, jQuery and Popper.js resources.

---

[GitHub profile](https://github.com/mojial)