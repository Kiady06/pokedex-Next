import PokemonCard from "@/components/PokemonCard";
import SearchBar from "@/components/SearchBar";
import { getPokemons } from "@/lib/pokemon";

export default async function Home() {
  const pokemons = await getPokemons();

  return (
    <main className="flex-1 bg-gray-50 px-6 py-10 text-gray-900">
      <SearchBar/>
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-8 text-center text-4xl font-bold tracking-tight">
          Pokédex
        </h1>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {pokemons.map((pokemon, index) => (
            <PokemonCard
              key={pokemon.name}
              pokemon={pokemon}
              id={index + 1}
              eager={index <= 20}
            />
          ))}
        </ul>
      </div>
    </main>
  );
}
