import type { State } from "./state.js";

export function cleanInput(input: string): string[] {
  return input.trim().toLowerCase().split(/\s+/).filter((word) => word !== "");
}

export function startREPL(state: State) {
  state.rl.prompt();

  state.rl.on("line", async (line) => {
    const cleaned = cleanInput(line);
    if (cleaned.length === 0) {
      state.rl.prompt();
      return;
    }

    const commandName = cleaned[0];
    const args = cleaned.slice(1); // استخراج الوسائط بعد اسم الأمر
    const command = state.commands[commandName];

    if (command) {
      try {
        await command.callback(state, ...args); // تمرير الوسائط هنا
      } catch (err) {
        console.log("Error executing command:", err);
      }
    } else {
      console.log("Unknown command");
    }
    
    state.rl.prompt();
  });
}
