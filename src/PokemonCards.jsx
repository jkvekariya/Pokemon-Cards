import "./pokemoncards.css";

const PokemonCards = ({ pokemonData }) => {
  return (
    <>
      <div className="card">
        <div className="card-overlay"></div>
        <div className="card-inner">
          <figure>
            <div className="pokemon_images">
              <img
                src={pokemonData.sprites.other.dream_world.front_default}
                alt={pokemonData.name}
              />
            </div>
          </figure>
          <ul className="header">
            <li>{pokemonData.name}</li>
          </ul>
          <div className="pokemon-types">
            <p>
              {pokemonData.types.map((curType) => curType.type.name).join(", ")}
            </p>
          </div>

         {/* //! THREE COLUMNS FOR HEIGHT, WEIGHT AND SPEED */}
          <div className="three-colums">
            <p className="pokemon-info">
              <span>Height:</span>{pokemonData.height}
            </p> 
            <p className="pokemon-info">
              <span>Weight:</span>{pokemonData.weight}
            </p>
            <p className="pokemon-info">
              <span>Speed:</span>{pokemonData.stats[5].base_stat}
            </p>

        {/* //! THREE COLUMNS FOR EXPERIENCE, ATTACK AND ABILITIES */}
            <p className="pokemon-info">
              <span>Experience:</span>{pokemonData.base_experience}
            </p> 
            <p className="pokemon-info">
              <span>Defence:</span>{pokemonData.stats[2].base_stat}
            </p>
            <p className="pokemon-info">
              <span>Ability:</span>
              {pokemonData.abilities.map((curAbility) => curAbility.ability.name)
              .slice(0,1)
              .join(", ")}
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default PokemonCards;
