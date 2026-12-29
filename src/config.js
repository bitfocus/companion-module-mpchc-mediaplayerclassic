export const DEFAULT_PORT = 13579

export function getConfigFields() {
	return [
		{
			type: 'static-text',
			id: 'info',
			label: 'Before you start',
			width: 12,
			value: 'In the player, open View > Options > Player > Web Interface and turn on "Listen on port".',
		},
		{
			type: 'textinput',
			id: 'host',
			label: 'Address of the computer',
			width: 8,
			default: '127.0.0.1',
			minLength: 1,
		},
		{
			type: 'number',
			id: 'port',
			label: 'Port',
			width: 4,
			default: DEFAULT_PORT,
			min: 1,
			max: 65535,
		},
	]
}
