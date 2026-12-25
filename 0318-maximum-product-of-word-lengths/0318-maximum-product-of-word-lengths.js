/**
 * @param {string[]} words
 * @return {number}
 */
var maxProduct = function (words) {
    let max = 0;

    for (let i = 0; i < words.length; i++) {
        for (let j = i+1; j < words.length; j++) {
            let word1 = words[i]
            let word2 = words[j];

            let hascommon = false;

            for (let char of word1) {
                if (word2.includes(char)) {
                    hascommon = true;
                    break;
                }
            }

            if (!hascommon) {
                max = Math.max(max, word1.length * word2.length)
            }
        }

    }

    return max
};