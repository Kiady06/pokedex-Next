import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPokemon, getPokemons } from "@/lib/pokemon";

type Props = {
  params: Promise<{ name: string }>;
};

export async function generateStaticParams() {
  const pokemons = await getPokemons();
  return pokemons.map((pokemon) => ({ name: pokemon.name }));
}

export default async function PokemonPage({ params }: Props) {
  const { name } = await params;
  const pokemon = await getPokemon(name);

  if (!pokemon) {
    notFound();
  }

  return (
    <main className="flex-1 bg-gray-50 px-6 py-10 text-gray-900">
      <div className="mx-auto max-w-xl">
        <Link href="/" className="text-sm text-gray-500 hover:text-gray-800">
          ← Retour à la liste
        </Link>

        <div className="mt-6 flex flex-col items-center rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <span className="self-end text-sm font-semibold text-gray-400">
            #{String(pokemon.id).padStart(3, "0")}
          </span>
          <Image
            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`}
            alt={pokemon.name}
            width={192}
            height={192}
            loading="eager"
          />
          <h1 className="mt-2 text-3xl font-bold capitalize">{pokemon.name}</h1>

          <ul className="mt-3 flex gap-2">
            {pokemon.types.map(({ type }) => (
              <li
                key={type.name}
                className="rounded-full bg-gray-100 px-3 py-1 text-sm capitalize"
              >
                {type.name}
              </li>
            ))}
          </ul>

          <dl className="mt-6 grid w-full grid-cols-2 gap-4 text-center">
            <div>
              <dt className="text-sm text-gray-500">Taille</dt>
              <dd className="font-semibold">{pokemon.height / 10} m</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Poids</dt>
              <dd className="font-semibold">{pokemon.weight / 10} kg</dd>
            </div>
          </dl>

          <ul className="mt-6 w-full space-y-2">
            {pokemon.stats.map(({ stat, base_stat }) => (
              <li key={stat.name} className="flex justify-between text-sm">
                <span className="capitalize text-gray-600">{stat.name}</span>
                <span className="font-semibold">{base_stat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}