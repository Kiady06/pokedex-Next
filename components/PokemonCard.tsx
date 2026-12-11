import { Pokemon } from "@/lib/pokemon";

type Props = {
    pokemon: Pokemon;
    id: number;
};

export default function PokemonCard({ pokemon, id }: Props) {
  return (
    <li><span>{pokemon.name}</span><span>{id}</span></li>
);
}