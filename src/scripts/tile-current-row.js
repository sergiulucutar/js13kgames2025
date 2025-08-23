import { adjustRowPosition } from './utils';

export const tileCurrentRow = {
  addTile: (tileType, hasStorm) => {
    const tile = document.createElement('div');
    tile.className = `terrain__tile terrain__tile--${tileType} terrain__tile--selectable`;
    document
      .querySelector('.terrain__row--current .terrain__row')
      .appendChild(tile);
    adjustRowPosition(document.querySelector('.terrain__row--current'));
    if (hasStorm) {
      tile.innerHTML = '<span class="storm">STORM</span>';
    }
  }
};
