/**
 * @param {character[][]} board
 * @return {void} Do not return anything, modify board in-place instead.
 */
var solve = function (board) {

    let row = board.length;
    let col = board[0].length;


    let queue = [];

    for (let i = 0; i < row; i++) {
        for (let j = 0; j < col; j++) {
            if (board[i][j] === 'O' && (i === 0 || j === 0 || i === row - 1 || j === col - 1)) {
                queue.push([i, j])
                board[i][j] = '#';
            }
        }
    }


    while (queue.length > 0) {
        let [r, c] = queue.pop();


        let directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];
        for (let [dr, dc] of directions) {
            let nr = r + dr;
            let nc = c + dc;

            if (nr >= 0 && nc >= 0 && nr < row && nc < col && board[nr][nc] === 'O') {
                board[nr][nc] = '#';
                queue.push([nr, nc])
            }
        }


    }

    for (let elms of board) {
        elms.forEach((el, i) => {
            if (el === 'O') elms[i] = 'X'
            if (el === '#') elms[i] = 'O'
        })
    }

};