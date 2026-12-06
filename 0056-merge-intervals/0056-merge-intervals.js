/**
 * @param {number[][]} intervals
 * @return {number[][]}
 */
var merge = function (intervals) {
    intervals = intervals.sort((a, b) => a[0] - b[0]);

    let result = [];

    let a1 = intervals[0][0];
    let b1 = intervals[0][1];

    for (let [a, b] of intervals) {
        if (a <= b1) {
            b1 = Math.max(b, b1);
        } else {
            result.push([a1, b1])
            a1 = a;
            b1 = b;
        }

    }
    result.push([a1, b1])

    return result
};