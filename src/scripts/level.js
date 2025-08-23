import { TILE_TYPES } from './constants';
import { random } from './utils';

export const level = {
  solution: undefined,
  playerRowPosition: 1,
  init: () => {
    const values = Object.values(TILE_TYPES);
    const newSolution = [];
    for (let i = 0; i < 4; i++) {
      newSolution[i] = values[random(0, 3)];
    }
    level.solution = newSolution;
  }
};
