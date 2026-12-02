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
 * @param {number} val
 * @param {number} depth
 * @return {TreeNode}
 */
var addOneRow = function (root, val, depth) {

    if(depth === 1){
        let rootNode = new TreeNode(val);
        rootNode.left = root;
        return rootNode
    }

    function dfs(node, dep) {
        if (!node) return;

        if (dep === 2) {

            let leftNode = new TreeNode(val);
            let rightNode = new TreeNode(val);

            leftNode.left = node.left;
            rightNode.right = node.right;

            node.left = leftNode;
            node.right = rightNode;
            return
        }
        dfs(node.left, dep - 1)
        dfs(node.right, dep - 1)

    }

    dfs(root, depth)

    return root
};