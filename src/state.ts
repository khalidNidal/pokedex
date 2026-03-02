import { type Interface, createInterface } from "readline";
import { PokeAPI, type Pokemon } from "./pokeapi.js";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMap, commandMapB } from "./command_map.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  rl: Interface;
  commands: Record<string, CLICommand>;
  pokeapi: PokeAPI;
  nextLocationsURL: string | null;
  prevLocationsURL: string | null;
  pokedex: Record<string, Pokemon>;
};

export function initState(): State {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  const state: State = {
    rl,
    commands: {},
    pokeapi: new PokeAPI(5 * 60 * 1000),
    nextLocationsURL: null,
    prevLocationsURL: null,
    pokedex: {},
  };

  state.commands = {
    help: { name: "help", description: "Displays a help message", callback: commandHelp },
    exit: { name: "exit", description: "Exits the pokedex", callback: commandExit },
    map: { name: "map", description: "Display the next 20 location areas", callback: commandMap },
    mapb: { name: "mapb", description: "Display the previous 20 location areas", callback: commandMapB },
    explore: { name: "explore", description: "List the pokemon in a location area", callback: commandExplore },
    catch: { name: "catch", description: "Try to catch a pokemon", callback: commandCatch },
    inspect: { name: "inspect", description: "View details of a caught pokemon", callback: commandInspect },
  };

  return state;
}
