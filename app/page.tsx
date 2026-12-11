import PokemonCard from "@/components/PokemonCard";
import { getPokemons } from "@/lib/pokemon";

export default async function Home() {
  const pokemons = await getPokemons();

  return (
    <main>
      <h1>Pokedex</h1>
      <ul>
        {pokemons.map((pokemon, index) => (
          <PokemonCard key={index + 1} pokemon={pokemon} id={index + 1} />
        ))}
      </ul>
    </main>
  );
}
