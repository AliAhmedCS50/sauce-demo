import { test } from '@playwright/test';

test.describe('Hook order demo', () => {
  test.beforeAll(() => console.log('1. beforeAll (once)'));
  test.beforeEach(() => console.log('  2. beforeEach'));
  test.afterEach(() => console.log('  4. afterEach'));
  test.afterAll(() => console.log('5. afterAll (once)'));

  test('test A', () => console.log('    3. test A'));
  test('test B', () => console.log('    3. test B'));
});