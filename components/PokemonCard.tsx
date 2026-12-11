import { Pokemon } from "@/lib/pokemon";
import Image from "next/image";

type Props = {
    pokemon: Pokemon;
    id: number;
};

export default function PokemonCard({ pokemon, id }: Props) {
  return (
     <li key={id}>
        <span>{pokemon.name}</span>
        <span>{id}</span>
        <Image
            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
            alt={pokemon.name}
            width={96}
            height={96}
        />
    </li>
);
}