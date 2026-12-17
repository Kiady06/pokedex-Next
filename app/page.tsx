import PokemonList from "@/components/PokemonList";
import { getPokemons } from "@/lib/pokemon";

export default async function Home() {
  const pokemons = await getPokemons();

  return (
    <main className="flex-1 bg-gray-50 px-6 py-10 text-gray-900">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-8 text-center text-4xl font-bold tracking-tight">
          Pokédex
        </h1>
        <PokemonList pokemons={pokemons} />
      </div>
    </main>
  );
}