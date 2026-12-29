import { InstanceStatus } from '@companion-module/base'

const TIMEOUT = 5000
const RETRY = 30_000

export class Player {
	#base
	#events
	#retry
	#abort = new AbortController()

	/**
	 * @param {{ host: string, port: number }} options
	 * @param {{ onStatus: Function, onLog: Function }} events
	 */
	constructor({ host, port }, events) {
		this.#events = events
		if (!host) {
			events.onStatus(InstanceStatus.BadConfig, 'Enter the address of the computer')
			return
		}
		this.#base = `http://${host.includes(':') ? `[${host}]` : host}:${port}`
		events.onStatus(InstanceStatus.Connecting)
	}

	destroy() {
		clearTimeout(this.#retry)
		this.#abort.abort()
	}

	/** Checks that the web interface answers, and keeps trying until it does */
	async connect() {
		if (!this.#base) return
		clearTimeout(this.#retry)
		try {
			await this.#get('/variables.html')
			this.#setStatus(InstanceStatus.Ok)
		} catch (err) {
			if (this.#abort.signal.aborted) return
			this.#setStatus(InstanceStatus.ConnectionFailure, describe(err))
			clearTimeout(this.#retry)
			this.#retry = setTimeout(() => this.connect(), RETRY)
		}
	}

	async send(command) {
		if (!this.#base) return
		try {
			await this.#get(`/command.html?wm_command=${command}`)
			this.#setStatus(InstanceStatus.Ok)
		} catch (err) {
			if (this.#abort.signal.aborted) return
			// Commands that open a window, such as Open File, are often only answered once it is closed
			this.#events.onLog(err.name === 'TimeoutError' ? 'debug' : 'warn', `No answer to command: ${describe(err)}`)
			await this.connect()
		}
	}

	async #get(path) {
		const signal = AbortSignal.any([this.#abort.signal, AbortSignal.timeout(TIMEOUT)])
		const response = await fetch(this.#base + path, { signal })
		await response.arrayBuffer()
		if (!response.ok) throw new Error(`HTTP ${response.status}`)
	}

	#setStatus(status, message) {
		if (this.#abort.signal.aborted) return
		if (status === InstanceStatus.Ok) clearTimeout(this.#retry)
		this.#events.onStatus(status, message)
	}
}

function describe(err) {
	if (err.name === 'TimeoutError') return 'The player does not answer'
	if (err.cause?.code === 'ECONNREFUSED') return 'Connection refused. Is the web interface on?'
	return err.cause?.message || err.message
}
