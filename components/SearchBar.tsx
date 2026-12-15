"use client";

import { useState } from "react";

export default function SearchBar() {
    const [value, setValue] = useState("");

    return (
        <input 
            type="search"
            placeholder="Rechercher un pokémon..."
            value={value}
            onChange={(e) => {
                setValue(e.target.value);
            }}
             className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-gray-500"
         />
    );
}