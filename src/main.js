import { TILE_SIZE } from './scripts/constants';
import { level } from './scripts/level';
import { player } from './scripts/player';
import { generateTile } from './scripts/tile-generator';
import { addOffsetToRow, adjustRowPosition } from './scripts/utils';

function startGame() {
  document.querySelector('.screen__title').classList.remove('screen--active');
}

const offsetCurrentRow = direction => {
  const currentRow = document.querySelector('.terrain__row--current');
  addOffsetToRow(currentRow, direction * TILE_SIZE);
};

adjustRowPosition(document.querySelector('.terrain__row--current'));

const commitTerrain = () => {
  const newRow = document.createElement('div');
  newRow.className = 'terrain__row';

  const currentRowTiles = document.querySelector(
    '.terrain__row--current .terrain__row'
  );
  newRow.innerHTML = currentRowTiles.innerHTML;
  newRow.style.transform = document.querySelector(
    '.terrain__row--current'
  ).style.transform;
  document.querySelector('.terrain').appendChild(newRow);
  currentRowTiles.innerHTML = '';
  document
    .querySelector('.terrain__row--current')
    .style.removeProperty('transform');
  setTimeout(() => {
    adjustRowPosition(document.querySelector('.terrain__row--current'));
  }, 500);

  player.updateRowPosition();
  evaluateSolution(newRow);
};

const evaluateSolution = row => {
  let correctTilesCount = 0;
  const rowSolution = getRowSolution(row);
  for (let i = 0; i < rowSolution.length; i++) {
    if (rowSolution[i] === level.solution[i]) {
      correctTilesCount += 1;
      row.children[i].classList.add('tile--correct');
    }
  }

  if (correctTilesCount === level.solution.length) {
    player.goBack();
  }
};

const getRowSolution = row => {
  const solution = [];
  for (let i = 0; i < row.children.length; i++) {
    if (row.children[i].classList.contains('terrain__tile--red')) {
      solution[i] = 'red';
    }
    if (row.children[i].classList.contains('terrain__tile--green')) {
      solution[i] = 'green';
    }
    if (row.children[i].classList.contains('terrain__tile--yellow')) {
      solution[i] = 'yellow';
    }
    if (row.children[i].classList.contains('terrain__tile--blue')) {
      solution[i] = 'blue';
    }
  }
  return solution;
};

window.offsetCurrentRow = offsetCurrentRow;
window.commitTerrain = commitTerrain;

generateTile(0);
generateTile(1);
generateTile(2);
generateTile(3);
level.init();
player.updateRowPosition();
