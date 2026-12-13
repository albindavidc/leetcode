/**
 * @param {number[][]} board
 * @return {void} Do not return anything, modify board in-place instead.
 */
var gameOfLife = function (board) {

    let rows = board.length;
    let cols = board[0].length;

    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            let dir = [[0, -1], [0, 1], [-1, 0], [1, 0], [-1, 1], [1, 1], [1, -1], [-1, -1]];

            let count = 0;

            for (let [r, c] of dir) {
                let dr = row + r;
                let dc = col + c;

                if (dr >= 0 && dc >= 0 && dr < rows && dc < cols && Math.abs(board[dr][dc]) === 1) {
                    count++
                }
            }

            if (board[row][col] === 1) {

                if (count > 3 || count < 2) {
                    board[row][col] = -1
                }
            } else {

                if (count === 3) {
                    board[row][col] = 2
                }
            }
        }
    }

    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            board[row][col] = board[row][col] > 0 ? 1 : 0
        }
    }


};