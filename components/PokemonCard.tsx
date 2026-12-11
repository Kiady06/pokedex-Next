import { Pokemon } from "@/lib/pokemon";
import Image from "next/image";

type Props = {
  pokemon: Pokemon;
  id: number;
  eager?: boolean;
};

export default function PokemonCard({ pokemon, id, eager = false }: Props) {
  return (
    <li className="flex flex-col items-center rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
      <span className="self-end text-sm font-semibold text-gray-400">
        #{String(id).padStart(3, "0")}
      </span>
      <Image
        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
        alt={pokemon.name}
        width={96}
        height={96}
        loading={eager ? "eager" : "lazy"}
        className="my-2"
      />
      <span className="text-lg font-semibold capitalize text-gray-800">
        {pokemon.name}
      </span>
    </li>
  );
}