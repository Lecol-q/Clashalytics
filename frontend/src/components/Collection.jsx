import React from "react";
import "../components/Collection.css"


function Collection({player}) {
    const collection = player?.cards || [];

    const evoCards = collection.filter((card) => card.iconUrls?.evolutionMedium && (card.evolutionLevel === 1 || card.evolutionLevel === 3));
    const heroCards = collection.filter((card) => card.iconUrls?.heroMedium && (card.evolutionLevel === 2 || card.evolutionLevel === 3));

    return (
        <div className="collection-container">
            <section className="collection-section">
                <div className="section-header">
                    <h2>Standard</h2>
                </div>
                <div className="collection-grid">
                    {collection.map((card) => (
                        <div className="deck-card" key={card.id}>

                            <img
                                src={card.iconUrls?.medium}
                                alt={card.name}
                            />
                        </div>
                    ))}
                </div>
            </section>
            <section className="collection-section">
                <div className="section-header">
                    <h2>Evolutions</h2>
                </div>
                <div className="collection-grid">
                    {evoCards.map((card) => (
                        <div className="deck-card" key={card.id}>

                            <img
                                src={card.iconUrls?.evolutionMedium}
                                alt={card.name}
                            />
                        </div>
                    ))}
                </div>
            </section>
            <section className="collection-section">
                <div className="section-header">
                    <h2>Heros</h2>
                </div>
                <div className="collection-grid">
                    {heroCards.map((card) => (
                        <div className="deck-card" key={card.id}>

                            <img
                                src={card.iconUrls?.heroMedium}
                                alt={card.name}
                            />
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default Collection;