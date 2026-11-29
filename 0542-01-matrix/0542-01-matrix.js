/**
 * @param {number[][]} mat
 * @return {number[][]}
 */
var updateMatrix = function(mat) {
    let m = mat.length;
    let n = mat[0].length;
    let dir = [[-1, 0], [1, 0], [0, -1], [0, 1]];

    let queue = [];
    for(let i = 0; i<m; i++){
        for(let j = 0; j<n; j++){
            if(mat[i][j] === 0){
                queue.push([i, j]);
            }else{
                mat[i][j] = Infinity
            }
        }
    }

    let index = 0;
    while(index < queue.length){
        let [row, col] = queue[index++]

        for(let [dr, dc] of dir){
            let nr = dr + row
            let nc = dc + col;

            if(nr >= 0 && nc >= 0 && nr < m && nc < n && mat[nr][nc] > mat[row][col] + 1){
                mat[nr][nc] = mat[row][col] + 1
                queue.push([nr, nc]);
            }
        }
    }

    return mat;
};