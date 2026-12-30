/**
 * @param {number[]} nums
 */
var Solution = function (nums) {
    this.nums = nums;
    this.origi = [...nums]
};

/**
 * @return {number[]}
 */
Solution.prototype.reset = function () {
    this.nums = [...this.origi]
    return this.nums
};

/**
 * @return {number[]}
 */
Solution.prototype.shuffle = function () {
    for (let i = this.nums.length - 1; i >= 0; i--) {
        let rand = Math.floor(Math.random() * (i + 1));

        let temp = this.nums[rand];
        this.nums[rand] = this.nums[i];
        this.nums[i] = temp;
    }

    return this.nums
};

/** 
 * Your Solution object will be instantiated and called as such:
 * var obj = new Solution(nums)
 * var param_1 = obj.reset()
 * var param_2 = obj.shuffle()
 */