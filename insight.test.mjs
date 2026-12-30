import {test} from 'node:test';
import assert from 'node:assert/strict';
import {inspect} from './app.mjs';

test('Region coverage · sampled area',()=>{
  assert.deepEqual(inspect([3,0,1],[[2,3],[3,4],[1,2]]).map(r=>r[2]),[3,0,1]);
  assert.match(inspect([1,1],[[0,0],[0,0]])[0][1],/50%/);
});
