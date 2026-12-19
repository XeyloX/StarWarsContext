import { useContext, useState } from "react"
import { StarWarsContext } from "../context/StarWarsContext"
import { Link } from 'react-router'
import Search from '../components/Search'

export default function Characters() {

    const { characters, loading } = useContext(StarWarsContext)
    const [gender, setGender] = useState("")
    const [species, setSpecies] = useState("")
    const [homeworld, setHomeworld] = useState("")

    if (loading)
        return <p>טוען נתונים...</p>
    const speciesList = [...new Set(characters.map(c => c.species))]
    const homeworldList = [... new Set(characters.map(c => c.homeworld))]
    const filteredCharacters = characters.filter(c => (gender === "" || c.gender === gender) && (species === "" || c.species === species) && (homeworld === "" || c.homeworld === homeworld))


    return (
        <div>
            <h1>רשימת הדמויות</h1>

            <div className="tw:grid tw:gap-6 tw:items-start tw:md:grid-cols-[13rem_minmax(0,1fr)]">
                <aside className="tw:grid tw:gap-4 tw:bg-(--sw-dark-gray) tw:p-5 tw:rounded-lg tw:border tw:border-solid tw:border-[#333] tw:md:sticky tw:md:top-24">
                    <label className="tw:text-(--sw-yellow) tw:font-semibold">מגדר
                        <select className="tw:block tw:w-full tw:mt-1 tw:p-2 tw:rounded tw:border tw:border-solid tw:border-[#444] tw:bg-(--sw-black) tw:text-(--sw-text) tw:text-base tw:focus:outline-(--sw-yellow)" onChange={(event) => setGender(event.target.value)}>
                            <option value="">הכל</option>
                            <option value="male">זכר</option>
                            <option value="female">נקבה</option>
                        </select>
                    </label>
                    <label className="tw:text-(--sw-yellow) tw:font-semibold">זן
                        <select className="tw:block tw:w-full tw:mt-1 tw:p-2 tw:rounded tw:border tw:border-solid tw:border-[#444] tw:bg-(--sw-black) tw:text-(--sw-text) tw:text-base tw:focus:outline-(--sw-yellow)" onChange={(event) => setSpecies(event.target.value)}>
                            <option value="">הכל</option>
                            {speciesList.map(s => (
                                <option key={s} value={s}>{s}</option>
                            ))}
                        </select>
                    </label>
                    <label className="tw:text-(--sw-yellow) tw:font-semibold">עולם
                        <select className="tw:block tw:w-full tw:mt-1 tw:p-2 tw:rounded tw:border tw:border-solid tw:border-[#444] tw:bg-(--sw-black) tw:text-(--sw-text) tw:text-base tw:focus:outline-(--sw-yellow)" onChange={(event) => setHomeworld(event.target.value)}>
                            <option value="">הכל</option>
                            {homeworldList.map(s => (
                                <option key={s} value={s}>{s}</option>
                            ))}
                        </select>
                    </label>
                </aside>
                <section className="tw:min-w-0">
                    <Search />

                    <div className="characters-grid">
                        {filteredCharacters.map((char) => (
                            <Link key={char.id} to={`/characters/${char.id}`} className="character-card">
                                <img src={char.image} />
                                <h3>{char.name}</h3>
                            </Link>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    )
}
