import { useEffect } from "react";
import { usePokemon } from "./store/pokemon";
import "./App.css";

function App() {
    const pokemons = usePokemon(state => state.pokemons);
    const setPokemons = usePokemon(state => state.setPokemons);

    useEffect(() => {
        async function getPokemons() {
            const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
            const data = await res.json();

            const fullData = await Promise.all(
                data.results.map(async (item) => {
                    const resp = await fetch(item.url);
                    return await resp.json();
                })
            );

            setPokemons(fullData);
        }

        getPokemons();
    }, [setPokemons]);

    return (
        <div className="wrapper">
            <h1>Pokemon List</h1>

            <div className="cards">
                {pokemons.map((poke) => (
                    <div className="card" key={poke.id}>
                        <img src={poke.sprites.front_default} alt={poke.name} />
                        <p>{poke.name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;