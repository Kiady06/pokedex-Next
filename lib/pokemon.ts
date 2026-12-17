export type Pokemon =  {
    name: string;
    url: string;
}

export type PokemonDetails = {
  id: number;
  name: string;
  height: number;
  weight: number;
  types: { type: { name: string } }[];
  stats: { base_stat: number; stat: { name: string } }[];
};

export async function getPokemons(): Promise<Pokemon[]> {
    const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=100');
    const data = await response.json();

    return data.results;
}

export function getPokemonId(pokemon:Pokemon) : number {
    return Number(pokemon.url.split("/")[6]);
}

export async function getPokemon(name: string): Promise<PokemonDetails | null> {
  "use cache";

  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);

  if (!response.ok) {
    return null;
  }

  return response.json();
}