import type { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[]): Promise<void> {
  if (args.length === 0) {
    console.log("Please provide a location area name.");
    return;
  }

  const locationName = args[0];
  console.log(`Exploring ${locationName}...`);

  try {
    const data = await state.pokeapi.fetchLocation(locationName);
    console.log("Found Pokemon:");
    data.pokemon_encounters.forEach((encounter) => {
      console.log(` - ${encounter.pokemon.name}`);
    });
  } catch (error) {
    console.log("Error: Could not find that location.");
  }
}
