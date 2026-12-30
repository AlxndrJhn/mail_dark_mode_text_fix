/**
 * SPDX-FileCopyrightText: 2026 Alex
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { join } = require('node:path')
const { test } = require('node:test')

test('gives the frame of an email the light color scheme', () => {
	const css = readFileSync(join(__dirname, '../css/main.css'), 'utf8')
	assert.match(css, /\.message-frame \{\s*color-scheme: light;\s*\}/)
})
