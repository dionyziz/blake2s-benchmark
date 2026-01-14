import { blake2b, blake2s } from '@noble/hashes/blake2.js'
import { utf8ToBytes } from '@noble/hashes/utils.js'

function hash(str) {
	return Buffer.from(blake2s(utf8ToBytes(str))).toString('hex')
}

let x

for (let i = 0; i < 10000000; ++i) {
	x = hash('lol' + i)
}

