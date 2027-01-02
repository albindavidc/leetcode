/**
 * @param {number[]} nums
 * @return {number}
 */
var minMoves2 = function (nums) {
    nums = nums.sort((a, b) => a - b);
    let count = 0;

    let median = Math.floor(nums.length/2);
    let ele = nums[median]

    for (let i = 0; i<nums.length; i++) {
        count += Math.abs(ele - nums[i])
    }

    return count
};