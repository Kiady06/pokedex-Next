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

export function getPokenonId(pokemon:Pokemon) : number {
    return Number(pokemon.url.split("/")[6]);
}