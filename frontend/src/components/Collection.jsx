import React from "react";
import "../components/Collection.css"


function Collection({player}) {
    const collection = player?.cards || [];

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
                    {collection.filter((card) => card.iconUrls?.evolutionMedium).map((card) => (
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
                    {collection.filter((card) => card.iconUrls?.heroMedium).map((card) => (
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