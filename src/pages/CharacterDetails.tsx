import { useParams, Link } from 'react-router';
import { useContext } from "react";
import { StarWarsContext } from "../context/StarWarsContext";

export default function CharacterDetails() {
    const { id } = useParams<'id'>();
    const { characters, loading } = useContext(StarWarsContext);

    if (loading)
        return <p>טוען נתונים...</p>
        
    const character = characters.find((c) => c.id === Number(id));

    if (!character) {
        return (
            <div className="not-found-container">
                <h2>שגיאה</h2>
                <p>דמות לא נמצאה.</p>
                <Link to="/characters" className="back-btn">חזרה לרשימה</Link>
            </div>
        );
    }

    const isDark = character.affiliations?.includes("Sith") || character.affiliations?.includes("Galactic Empire");
    return (
        <div className="details-card">
            <h1 className={isDark ? "side-dark" : "side-light"}>
                {character.name}
            </h1>
            <img src={character.image} />
            <p>גובה: {character.height}</p>
            <p>משקל: {character.mass}</p>
            <p>עולם: {character.homeworld}</p>
            <ul>
                {character.affiliations?.map(a => (
                    <li key={a}>{a}</li>
                ))}
            </ul>
            <Link to="/characters" className="back-btn">
                חזרה לרשימה
            </Link>
        </div>
    );
}
