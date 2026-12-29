import { COMMAND_GROUPS } from './commands.js'

export function getActions(instance) {
	const actions = {}
	for (const commands of Object.values(COMMAND_GROUPS)) {
		for (const [command, name] of Object.entries(commands)) {
			actions[command] = { name, options: [], callback: async () => instance.player?.send(command) }
		}
	}
	return actions
}
