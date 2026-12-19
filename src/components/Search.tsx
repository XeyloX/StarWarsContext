import { useState, useContext } from "react"
import { useNavigate } from "react-router"
import { StarWarsContext } from "../context/StarWarsContext"

export default function Search() {

    const { characters, loading } = useContext(StarWarsContext)
    const [query, setQuery] = useState<string>("")
    const navigate = useNavigate()

    const character = characters.find(c => c.name.toLowerCase().includes(query.toLowerCase()))

    function goToCharacter() {
        if (character && query !== "")
            navigate(`/characters/${character.id}`)
    }

    return (
        <form className="tw:mx-auto tw:mb-4 tw:max-w-lg tw:flex tw:flex-wrap tw:items-center tw:gap-3" onSubmit={(event) => {event.preventDefault(); goToCharacter()}}>
            <label>שם:</label>
            <input className="tw:min-w-0 tw:flex-1 tw:rounded tw:border tw:border-solid tw:border-[#333] tw:bg-(--sw-dark-gray) tw:text-(--sw-text) tw:p-2 tw:text-base tw:focus:outline-(--sw-yellow)" type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
            <button className="tw:cursor-pointer tw:rounded tw:border-0 tw:bg-(--sw-yellow) tw:text-(--sw-black) tw:px-4 tw:py-2 tw:text-base tw:font-semibold tw:hover:brightness-110" type="submit">שלח</button>
            {query !== "" && (character ? (
                <div className="character-card tw:w-full" onClick={goToCharacter}>
                    <img className="tw:size-24 tw:rounded-lg tw:object-cover tw:object-top" src={character.image}/>
                    <h3>{character.name}</h3>
                </div>
            )
            :( <p className="tw:w-full tw:text-center">לא נמצא</p> ))}
        </form>
    )
}
