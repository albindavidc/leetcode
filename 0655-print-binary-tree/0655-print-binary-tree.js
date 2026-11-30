/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {string[][]}
 */
var printTree = function (root) {

    let height = (node) => {
        if (!node) return 0;

        let left = height(node.left);
        let right = height(node.right);

        return 1 + Math.max(left, right);
    }

    let h = height(root);
    let m = h;
    let n = (2 ** h) - 1;

    let res = Array.from({ length: m }, () => Array(n).fill(""))


    function create(node, r, c) {
        if (!node) return;

        res[r][c] = String(node.val);
        let offset = 2 ** (h - r - 2)

        create(node.left, r + 1, c - offset);
        create(node.right, r + 1, c + offset);
    }

    create(root, 0, Math.floor((n-1)/2));

    return res

};