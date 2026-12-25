import test from 'node:test';
import assert from 'node:assert/strict';
import truncateString from './frontend/utils/truncateString.ts';

test('空文字はそのまま返す', () => {
  assert.equal(truncateString('', 8), '');
});

test('最大長より短い文字列はそのまま返す', () => {
  assert.equal(truncateString('Hello', 8), 'Hello');
});

test('最大長と同じ長さの文字列はそのまま返す', () => {
  assert.equal(truncateString('Hello', 5), 'Hello');
});

test('最大長を1文字超える場合は省略記号を含めて最大長に収める', () => {
  assert.equal(truncateString('abcdef', 5), 'a ...');
});

test('最大長が4で文字列が上限を超える場合は省略記号のみを返す', () => {
  assert.equal(truncateString('abcde', 4), ' ...');
});

test('JSDocの例どおりにHello, World!を省略する', () => {
  assert.equal(truncateString('Hello, World!', 8), 'Hell ...');
});

test('日本語の文字列を省略記号を含めて最大長に収める', () => {
  assert.equal(truncateString('こんにちは、世界！', 7), 'こんに ...');
});
