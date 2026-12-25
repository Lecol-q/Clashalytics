import {useEffect, useState} from "react";
import "../components/Collection.css"

function CardsPage() {
    const [cards, setCards] = useState([])
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCards = async() => {
            try {
                // loading will go here

                // fetching
                const url = `${import.meta.env.VITE_API_URL}/cards`;
                const response = await fetch(url);

                if (!response.ok) {
                    throw new Error(`HTTP error: ${response.status}`);
                }

                const data = await response.json();

                setCards(data.items)
                console.log(data);
            } catch (err) {
                console.error(`Fetch problem: ${err.message}`);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchCards()
    }, []);

    const evoCards = cards.filter((card) => card.iconUrls?.evolutionMedium);
    const heroCards = cards.filter((card) => card.iconUrls?.heroMedium);

    return (
        <div className="collection-container">
            {/* Standard Cards Section */}
            <section className="collection-section">
                <div className="section-header">
                    <h2>Standard Cards</h2>
                </div>
                <div className="collection-grid">
                    {cards.map((card) => (
                        <div className="deck-card" key={card.id}>
                            <img
                                src={card.iconUrls?.medium}
                                alt={card.name}
                            />
                        </div>
                    ))}
                </div>
            </section>

            {/* Evolutions Section */}
            <section className="collection-section">
                <div className="section-header">
                    <h2>Evolutions</h2>
                </div>
                <div className="collection-grid">
                    {evoCards.map((card) => (
                        <div className="deck-card" key={`evo-${card.id}`}>
                            <img
                                src={card.iconUrls?.evolutionMedium}
                                alt={`${card.name} Evolution`}
                            />
                        </div>
                    ))}
                </div>
            </section>

            {/* Heroes Section */}
            <section className="collection-section">
                <div className="section-header">
                    <h2>Heroes</h2>
                </div>
                <div className="collection-grid">
                    {heroCards.map((card) => (
                        <div className="deck-card" key={`hero-${card.id}`}>
                            <img
                                src={card.iconUrls?.heroMedium}
                                alt={`${card.name} Hero`}
                            />
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default CardsPage;