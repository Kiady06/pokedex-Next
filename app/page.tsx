type Pokemon =  {
    name: string;
    url: string;
}

export default async function Home() {
  const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=100');
  const data = await response.json();

  console.log(data);
  return (
  <main>
    <h1>Pokedex</h1>
    <ul>
      {data.results.map((pokemon:Pokemon) => (
      <li key={pokemon.name}>{pokemon.name}</li>
      ))}
    </ul>
  </main>
);
}