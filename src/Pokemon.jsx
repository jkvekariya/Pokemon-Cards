import { useState, useEffect } from "react";
import PokemonCards from "./PokemonCards";
import "./pokemoncards.css";

const API = "https://pokeapi.co/api/v2/pokemon?limit=15";

const Pokemon = () => {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchpokemon = async () => {
      try {
        //* FIRST API REQUEST
        const res = await fetch(API);
        if (!res.ok) {
          throw new Error("Failed to fetch pokemon list:");
        }
        const data = await res.json();
        console.log("First API response:", data.results);
        console.log(data);
        // setPokemon(data);

        //* SECOND API REQUEST
        const pokemondetails = data.results.map(async (curElem) => {
          const res = await fetch(curElem.url);
          if (!res.ok) {
            throw new Error("Failed to fetch Pokemon details");
          }
          const pokemonData = await res.json();
          console.log("Individual Pokemon:", pokemonData.name);
          return pokemonData;
        });

        //* WAIT FOR ALL API REQUESTS
        const detailsresponse = await Promise.all(pokemondetails);
        console.log("FINAL RESPONSE:", detailsresponse);
        console.log("FIRST POKEMON:", detailsresponse[0]);

        setPokemon(detailsresponse);
        setLoading(false);
      } catch (error) {
        console.log(error.message);
        setLoading(false);
        setError(error);
      }
    };
    fetchpokemon();
  }, []);

  //! search functionality
  const searchPokemondata = pokemon.filter((curPokemon) => 
    curPokemon.name.toLowerCase().includes(search.toLowerCase()));

  //! this code is running when site take loading before showing data
  if (loading) {
    return (
      <div>
        <h1>Loading...</h1>
      </div>
    );
  }

  //! this code run when have error in code
  if (error) {
    return (
      <div>
        <h1>{error.message}</h1>
      </div>
    );
  }

  return (
    <>
      <h1>THIS IS POKEMON WEBSITE</h1>
      <div className="pokemon-search">
        <input
          id="pokemon-search"
          name="pokemonsearch"
          type="text"
          placeholder="search pokemon..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          autoComplete="off"
        />
      </div>
      <div className="pokemon-cards">
        {searchPokemondata.map((curElem) => {
          return <PokemonCards key={curElem.id} pokemonData={curElem} />;
        })}
      </div>
    </>
  );
};

export default Pokemon;
