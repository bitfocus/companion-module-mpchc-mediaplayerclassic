import { COMMAND_GROUPS } from './commands.js'

export function getPresets() {
	const presets = {}
	const structure = Object.entries(COMMAND_GROUPS).map(([group, commands]) => {
		for (const [command, name] of Object.entries(commands)) {
			presets[command] = {
				type: 'simple',
				name,
				style: { text: name, size: 14, color: 0xffffff, bgcolor: 0x000000 },
				steps: [{ down: [{ actionId: command, options: {} }], up: [] }],
				feedbacks: [],
			}
		}
		return { id: group, name: group, definitions: Object.keys(commands) }
	})
	return { structure, presets }
}
