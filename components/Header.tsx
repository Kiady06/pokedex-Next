import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold tracking-tight">
          Pokédex
        </Link>
        <span className="text-sm text-gray-500">Les 100 premiers pokémons</span>
      </div>
    </header>
  );
}