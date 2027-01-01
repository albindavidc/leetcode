/**
 * @param {number[]} nums
 * @return {number}
 */
var minMoves = function(nums) {
    nums = nums.sort((a,b) => a-b)
    let moves = 0;

    for(let i = 0; i<nums.length; i++){
        moves += (nums[i] - nums[0])
    }

    return moves
};