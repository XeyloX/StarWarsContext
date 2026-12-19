import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Character } from "../types";

type ProvidersProps = {
    children: ReactNode
}

type CharactersContextType = {
    characters: Character[],
    loading: boolean
}

export const StarWarsContext = createContext<CharactersContextType>({ characters: [], loading: true });

export default function StarWarsProvider({ children }: ProvidersProps) {

    const [characters, setCharacters] = useState<Character[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    async function fetchCharacters() {
        try {
            const response = await fetch('https://akabab.github.io/starwars-api/api/all.json');
            const data = await response.json();
            setCharacters(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching characters:', error);
        }
    }

    useEffect(() => {
        fetchCharacters()
    }, []);


    const value = { characters, loading }

    return (
        <StarWarsContext.Provider value={value}>
            {children}
        </StarWarsContext.Provider>
    )
}
