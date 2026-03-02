import type { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]): Promise<void> {
  if (args.length === 0) {
    console.log("Please provide a pokemon name.");
    return;
  }

  const pokemonName = args[0];
  console.log(`Throwing a Pokeball at ${pokemonName}...`);

  try {
    const pokemon = await state.pokeapi.fetchPokemon(pokemonName);
    
    // منطق الصيد: كلما كان الـ base_experience أعلى، كان الصيد أصعب
    // سنستخدم نسبة عشوائية من 0 إلى base_experience
    const threshold = 50; // يمكنك تعديل الرقم لجعل الصيد أسهل أو أصعب
    const catchChance = Math.random() * pokemon.base_experience;

    if (catchChance < threshold) {
      console.log(`${pokemonName} was caught!`);
      state.pokedex[pokemonName] = pokemon;
    } else {
      console.log(`${pokemonName} escaped!`);
    }
  } catch (error) {
    console.log("Error: Could not find that pokemon.");
  }
}
