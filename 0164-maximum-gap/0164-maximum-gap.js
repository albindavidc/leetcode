/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumGap = function(nums) {
    let result = 0;

    nums = nums.sort((a,b) => a-b)

    for(let i =1; i<nums.length; i++){
        let cd = nums[i] - nums[i-1];
        result = Math.max(result, cd)
    }

    return result
};