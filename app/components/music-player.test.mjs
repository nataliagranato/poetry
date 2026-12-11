import assert from 'node:assert/strict'
import fs from 'node:fs'
import test from 'node:test'

const source = fs.readFileSync(
  new URL('./music-player.tsx', import.meta.url),
  'utf8'
)

test('creates the SoundCloud iframe only after its API script is ready', () => {
  assert.match(source, /scriptReady\s*&&\s*\(\s*<iframe/)
})

test('initializes the widget synchronously when the iframe mounts', () => {
  assert.match(source, /ref=\{initializeWidget\}/)
})

test('disables autoplay and exposes a 0-100 volume control', () => {
  assert.match(source, /auto_play=false/)
  assert.doesNotMatch(source, /auto_play=true|auto_play:\s*true/)
  assert.doesNotMatch(source, /pointerdown|keydown/)
  assert.match(source, /getVolume|setVolume/)
  assert.match(source, /music-player-volume/)
  assert.match(source, /Silenciar/)
  assert.match(source, /Ativar som/)
  assert.doesNotMatch(source, /value\s*\*\s*100/)
  assert.doesNotMatch(source, /nextVolume\s*=.*\/\s*100/)
})
