import { getPokemons } from "@/lib/Pokemon";

export default async function Home() {
  const pokemons = await getPokemons();

  return (
  <main>
    <h1>Pokedex</h1>
    <ul>
      {pokemons.map((pokemon) => (
      <li key={pokemon.name}>{pokemon.name}</li>
      ))}
    </ul>
  </main>
);
}