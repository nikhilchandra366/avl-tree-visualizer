// avl.js
class Node {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
        this.height = 1;
    }
}

class AVLTree {
    constructor() {
        this.root = null;
    }

    getHeight(node) {
        return node ? node.height : 0;
    }

    getBalanceFactor(node) {
        return node ? this.getHeight(node.left) - this.getHeight(node.right) : 0;
    }

    updateHeight(node) {
        node.height = Math.max(this.getHeight(node.left), this.getHeight(node.right)) + 1;
    }

    rotateRight(y) {
        let x = y.left;
        let t2 = x.right;
        x.right = y;
        y.left = t2;
        this.updateHeight(y);
        this.updateHeight(x);
        return x;
    }

    rotateLeft(x) {
        let y = x.right;
        let t2 = y.left;
        y.left = x;
        x.right = t2;
        this.updateHeight(x);
        this.updateHeight(y);
        return y;
    }

    insert(node, data) {
        if (!node) return new Node(data);

        if (data < node.data) {
            node.left = this.insert(node.left, data);
        } else if (data > node.data) {
            node.right = this.insert(node.right, data);
        } else {
            return node; // No duplicates
        }

        this.updateHeight(node);
        let balance = this.getBalanceFactor(node);

        // Left Heavy
        if (balance > 1) {
            if (data < node.left.data) {
                return this.rotateRight(node);
            } else {
                node.left = this.rotateLeft(node.left);
                return this.rotateRight(node);
            }
        }

        // Right Heavy
        if (balance < -1) {
            if (data > node.right.data) {
                return this.rotateLeft(node);
            } else {
                node.right = this.rotateRight(node.right);
                return this.rotateLeft(node);
            }
        }

        return node;
    }

    insertData(data) {
        this.root = this.insert(this.root, data);
    }
}
