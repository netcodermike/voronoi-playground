import {test} from 'node:test';
import assert from 'node:assert/strict';
import {app, nearest} from './app.mjs';

test(app.title, () => app.check());

test('the metric can change the nearest site, and exact ties are reported', () => {
  const sites = [[2, 0], [1.1, 1.1]];
  assert.equal(nearest(sites, 0, 0).index, 1);
  assert.equal(nearest(sites, 0, 0, 'manhattan').index, 0);
  assert.deepEqual(nearest([[-1, 0], [1, 0]], 0, 0, 'manhattan').ties, [0, 1]);
  assert.throws(() => nearest(sites, 0, 0, 'invalid'), RangeError);
});
