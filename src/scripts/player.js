import { TILE_SIZE } from './constants';

export const player = {
  isAlive: true,
  updateRowPosition: () => {
    const terrainElement = document.querySelector('.terrain');
    const lastRow = terrainElement.children[terrainElement.children.length - 1];
    const playerElement = document.querySelector('.player');
    playerElement.style.top =
      lastRow.getBoundingClientRect().top + window.scrollY + TILE_SIZE / 2;
  },

  goBack: () => {
    const terrainElement = document.querySelector('.terrain');
    for (let i = 0; i < terrainElement.children.length; i++) {
      new Promise(resolve => {
        setTimeout(() => {
          if (player.isAlive) {
            const row =
              terrainElement.children[terrainElement.children.length - 1 - i];

            player.handleOnRowEnter(row);
          }
          resolve();
        }, 1000 * i);
      });
    }
  },

  handleOnRowEnter(row) {
    const playerElement = document.querySelector('.player');
    playerElement.style.top =
      row.getBoundingClientRect().top + window.scrollY + TILE_SIZE / 2;
  }
};
