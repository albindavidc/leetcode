/**
 * @param {number[]} nums
 */
var NumArray = function(nums) {
    this.nums = nums;
    this.prefix = [0];

    for(let i = 1; i<=nums.length; i++){
        this.prefix[i] = this.prefix[i-1] + this.nums[i-1]
    }


};

/** 
 * @param {number} index 
 * @param {number} val
 * @return {void}
 */
NumArray.prototype.update = function(index, val) {
    let diff = val - this.nums[index];
    this.nums[index] = val;

    for(let i = index+1; i < this.prefix.length; i++){
        this.prefix[i] += diff
    }
};

/** 
 * @param {number} left 
 * @param {number} right
 * @return {number}
 */
NumArray.prototype.sumRange = function(left, right) {
    return this.prefix[right +1] - this.prefix[left]
};

/** 
 * Your NumArray object will be instantiated and called as such:
 * var obj = new NumArray(nums)
 * obj.update(index,val)
 * var param_2 = obj.sumRange(left,right)
 */