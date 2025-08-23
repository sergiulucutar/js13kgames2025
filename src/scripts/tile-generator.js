import { TILE_TYPES } from './constants';
import { tileCurrentRow } from './tile-current-row';

export const generateTile = index => {
  const hasStorm = Math.random();
  const tile = document.createElement('div');
  const tileTypeString = Object.values(TILE_TYPES)[index];
  tile.className = `terrain__tile terrain__tile--${
    Object.values(TILE_TYPES)[index]
  } terrain__tile--selectable`;
  const tileWrapper = document.querySelector('.terrain__picker__options');
  tileWrapper.appendChild(tile);
  if (index !== undefined) {
    tileWrapper.insertBefore(tile, tileWrapper.children[index]);
  }
  tile.addEventListener('click', () => {
    const localIndex = Array.prototype.indexOf.call(tileWrapper.children, tile);
    handleNewTileClick(tile, tileTypeString, localIndex);
  });

  if (hasStorm < 0.2) {
    tile.innerHTML = '<span class="storm">STORM</span>';
  }
};

const handleNewTileClick = (tile, tileTypeString, index) => {
  const hasStorm = tile.innerHTML !== '';
  tileCurrentRow.addTile(tileTypeString, hasStorm);
  tile.remove();
  generateTile(index);
};
