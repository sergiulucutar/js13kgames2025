import { TILE_SIZE } from './constants';

export const random = (min, max) =>
  Math.round(Math.random() * (max - min)) + min;

export const addOffsetToRow = (row, amount) => {
  const style = window.getComputedStyle(row);
  const matrix = new DOMMatrixReadOnly(style.transform);

  // matrix.m41 is the current translateX
  const currentX = matrix.m41;
  row.style.transform = `translateX(${currentX + amount}px)`;
};

export const adjustRowPosition = row => {
  const amount = TILE_SIZE / 2;
  const offset = row.childElementCount % 2 ? -amount : amount;
  addOffsetToRow(row, offset);
};
