const TILE_SIZE = 170;

function startGame() {
  document.querySelector('.screen__title').classList.remove('screen--active');
}

function offsetCurrentRow(direction) {
  const currentRow = document.querySelector('.terrain__row--current');
  addOffsetToRow(currentRow, direction * TILE_SIZE);
}

function adjustRowPosition(row) {
  const amount = TILE_SIZE / 2;
  const offset = row.childElementCount % 2 ? -amount : amount;
  console.log('offset ', offset);
  addOffsetToRow(row, offset);
}

function addOffsetToRow(row, amount) {
  const style = window.getComputedStyle(row);
  const matrix = new DOMMatrixReadOnly(style.transform);

  // matrix.m41 is the current translateX
  const currentX = matrix.m41;
  row.style.transform = `translateX(${currentX + amount}px)`;
}

adjustRowPosition(document.querySelector('.terrain__row--current'));
