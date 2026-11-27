import { test } from 'node:test';
import assert from 'node:assert/strict';
import { symbolMatches } from '../src/wait.js';

test('symbolMatches: exact and bare tickers', () => {
  assert.equal(symbolMatches('NASDAQ:AAPL', 'NASDAQ:AAPL'), true);
  assert.equal(symbolMatches('AAPL', 'BATS:AAPL'), true);
  assert.equal(symbolMatches('aapl', 'NASDAQ:AAPL'), true);
  assert.equal(symbolMatches('AAPL', 'BATS:MSFT'), false);
});

test('symbolMatches: US equity venues are interchangeable (TV substitutes BATS)', () => {
  assert.equal(symbolMatches('NASDAQ:AAPL', 'BATS:AAPL'), true);
  assert.equal(symbolMatches('NASDAQ:MSFT', 'BATS:MSFT'), true);
  assert.equal(symbolMatches('AMEX:SPY', 'BATS:SPY'), true);
  assert.equal(symbolMatches('NYSE:JPM', 'BATS:JPM'), true);
  assert.equal(symbolMatches('NASDAQ:AAPL', 'BATS:MSFT'), false);
});

test('symbolMatches: other exchanges still must match exactly', () => {
  assert.equal(symbolMatches('BINANCE:BTCUSDT', 'COINBASE:BTCUSDT'), false);
  assert.equal(symbolMatches('NASDAQ:AAPL', 'OPRA:AAPL'), false);
  assert.equal(symbolMatches('OPRA:SPY261218C735.0', 'OPRA:SPY261218C735.0'), true);
  assert.equal(symbolMatches('CME_MINI:ES1!', 'BATS:ES1!'), false);
});
