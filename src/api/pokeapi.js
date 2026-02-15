// PokeAPI base URL — all requests go to this domain
const BASE_URL = "https://pokeapi.co/api/v2";

// Fetch a random Pokemon with its stats and moves
// This is an ASYNC function — it waits for the API to respond
export async function fetchRandomPokemon() {
  // Pick a random ID from gen 1-3 (1-386) for recognizable Pokemon
  const id = Math.floor(Math.random() * 386) + 1;

  // fetch() sends an HTTP request to the URL
  // await pauses execution until the response arrives
  const response = await fetch(`${BASE_URL}/pokemon/${id}`);

  // If something went wrong (404, 500, etc.), throw an error
  if (!response.ok) {
    throw new Error(`Failed to fetch Pokemon #${id}`);
  }

  // Parse the JSON response body
  const data = await response.json();

  // Extract only what we need from the massive API response
  // The raw response has 100+ fields — we pick the ones relevant to our game
  return {
    id: data.id,
    name: data.name,
    sprite: data.sprites.other["official-artwork"].front_default
      || data.sprites.front_default,
    stats: {
      hp: data.stats[0].base_stat,
      attack: data.stats[1].base_stat,
      defense: data.stats[2].base_stat,
      speed: data.stats[5].base_stat,
    },
    types: data.types.map((t) => t.type.name),
    // Pick 4 random moves from the Pokemon's moveset
    moves: getRandomMoves(data.moves),
  };
}

// Pick 4 random moves and give them simple damage values
function getRandomMoves(allMoves) {
  // Shuffle and take first 4
  const shuffled = allMoves.sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, 4);

  return selected.map((m) => ({
    name: m.move.name.replace("-", " "), // "thunder-punch" → "thunder punch"
    power: Math.floor(Math.random() * 40) + 30, // Random power 30-70
  }));
}

// Fetch two Pokemon at once using Promise.all
// This fires BOTH requests simultaneously instead of one after the other
export async function fetchBattlePair() {
  const [pokemon1, pokemon2] = await Promise.all([
    fetchRandomPokemon(),
    fetchRandomPokemon(),
  ]);
  return { pokemon1, pokemon2 };
}
