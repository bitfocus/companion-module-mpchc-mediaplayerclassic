import assert from 'node:assert/strict'
import { once } from 'node:events'
import http from 'node:http'
import { test } from 'node:test'
import { Player } from '../src/player.js'
import { UpgradeScripts } from '../src/upgrades.js'

test('sends commands and reports the status', async (t) => {
	const requests = []
	const server = http.createServer((req, res) => {
		requests.push(req.url)
		res.end()
	})
	server.listen(0, '127.0.0.1')
	await once(server, 'listening')

	const statuses = []
	const player = new Player(
		{ host: '127.0.0.1', port: server.address().port },
		{ onStatus: (status) => statuses.push(status), onLog: () => {} },
	)
	t.after(() => player.destroy())
	await player.connect()
	await player.send('887')
	assert.deepEqual(requests, ['/variables.html', '/command.html?wm_command=887'])

	server.closeAllConnections()
	server.close()
	await once(server, 'close')
	await player.send('888')
	assert.deepEqual(statuses, ['connecting', 'ok', 'ok', 'connection_failure'])
})

test('the port becomes a number', () => {
	const upgrade = (config) => UpgradeScripts[0]({ currentConfig: {} }, { config }).updatedConfig
	assert.equal(upgrade({ host: '127.0.0.1', port: '8080' }).port, 8080)
	assert.equal(upgrade({ host: '127.0.0.1', port: 13579 }), null)
})
