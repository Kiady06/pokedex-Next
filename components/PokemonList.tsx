"use client";

import { useState } from "react";
import { getPokemonId, Pokemon } from "@/lib/pokemon";
import PokemonCard from "@/components/PokemonCard";
import SearchBar from "@/components/SearchBar";

type Props = {
  pokemons: Pokemon[];
};

export default function PokemonList({ pokemons }: Props) {
  const [search, setSearch] = useState("");

  const filtered = pokemons.filter((pokemon) =>
  pokemon.name.toLowerCase().includes(search.toLowerCase())
);

  return (
    <>
      <SearchBar value={search} onChange={setSearch} />
      <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {filtered.map((pokemon) => (
                    <PokemonCard
                      key={pokemon.name}
                      pokemon={pokemon}
                      id={getPokemonId(pokemon)}
                      eager={getPokemonId(pokemon) <= 20}
                    />
                  ))}
      </ul>
    </>
  );
}