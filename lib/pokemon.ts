export type Pokemon =  {
    name: string;
    url: string;
}

export async function getPokemons(): Promise<Pokemon[]> {
    "use cache";
    const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=100');
    const data = await response.json();

    return data.results;
}

export function getIndex(pokemon:Pokemon) {
    return pokemon.url.split("/")[6];
}