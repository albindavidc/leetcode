/**
 * @param {number[]} nums
 * @return {number[]}
 */
var singleNumber = function(nums) {
    
    let xor = 0

    for(let num of nums){
        xor ^= num;
    }

    let diff = xor & -xor;

    let r1 = 0;
    let r2 = 0;

    for(let num of nums){
        if(num & diff){
            r1 ^= num
        }else{
            r2 ^= num
        }
    }

    return [r1, r2]
};