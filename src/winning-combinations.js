export const WINNING_COMBINATIONS = [
  // Horizontal
  [ {rowIndex:0, cell:0}, {rowIndex:0, cell:1}, {rowIndex:0, cell:2} ],
  [ {rowIndex:1, cell:0}, {rowIndex:1, cell:1}, {rowIndex:1, cell:2} ],
  [ {rowIndex:2, cell:0}, {rowIndex:2, cell:1}, {rowIndex:2, cell:2} ],
  // Vertical
  [ {rowIndex:0, cell:0}, {rowIndex:1, cell:0}, {rowIndex:2, cell:0} ],
  [ {rowIndex:0, cell:1}, {rowIndex:1, cell:1}, {rowIndex:2, cell:1} ],
  [ {rowIndex:0, cell:2}, {rowIndex:1, cell:2}, {rowIndex:2, cell:2} ],
  // Diagonal
  [ {rowIndex:0, cell:0}, {rowIndex:1, cell:1}, {rowIndex:2, cell:2} ],
  [ {rowIndex:0, cell:2}, {rowIndex:1, cell:1}, {rowIndex:2, cell:0} ]
];