import { InstanceBase } from '@companion-module/base'
import { getActions } from './actions.js'
import { DEFAULT_PORT, getConfigFields } from './config.js'
import { Player } from './player.js'
import { getPresets } from './presets.js'
import { UpgradeScripts } from './upgrades.js'

export { UpgradeScripts }

export default class MediaPlayerClassicInstance extends InstanceBase {
	/** @type {Player | undefined} */
	player

	async init(config) {
		this.setActionDefinitions(getActions(this))
		const { structure, presets } = getPresets()
		this.setPresetDefinitions(structure, presets)
		await this.configUpdated(config)
	}

	async configUpdated(config) {
		await this.destroy()
		this.player = new Player(
			{ host: config.host, port: config.port || DEFAULT_PORT },
			{
				onStatus: (status, message) => this.updateStatus(status, message),
				onLog: (level, message) => this.log(level, message),
			},
		)
		void this.player.connect()
	}

	async destroy() {
		this.player?.destroy()
		this.player = undefined
	}

	getConfigFields() {
		return getConfigFields()
	}
}
