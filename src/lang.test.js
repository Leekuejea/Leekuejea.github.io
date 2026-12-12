// node --test src/lang.test.js
import test from 'node:test'
import assert from 'node:assert/strict'
import { pickLang } from './lang.js'

test('pickLang', () => {
  assert.equal(pickLang('?lang=en', 'ko-KR'), 'en')
  assert.equal(pickLang('?lang=ko', 'en-US'), 'ko')
  assert.equal(pickLang('', 'ko-KR'), 'ko')
  assert.equal(pickLang('', 'ko'), 'ko')
  assert.equal(pickLang('', 'en-US'), 'en')
  assert.equal(pickLang('', 'ja-JP'), 'en')
  assert.equal(pickLang('?lang=fr', 'ko-KR'), 'ko')
  assert.equal(pickLang('?lang=fr', 'de'), 'en')
  assert.equal(pickLang('', undefined), 'en')
})
