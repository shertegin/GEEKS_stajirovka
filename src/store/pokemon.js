import { create } from "zustand";

export const usePokemon = create((set) => ({
    pokemons: [],
    setPokemons: (data) => set({ pokemons: data }),
}));