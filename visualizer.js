// visualizer.js
const canvas = document.getElementById('treeCanvas');
const ctx = canvas.getContext('2d');
const avl = new AVLTree();

let nodePositions = new Map();

function drawTree(node, x, y, dx) {
    if (!node) return;

    ctx.beginPath();
    ctx.arc(x, y, 20, 0, 2 * Math.PI);
    ctx.fillStyle = '#4CAF50';
    ctx.fill();
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = 'white';
    ctx.font = 'bold 16px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(node.data, x, y);

    if (node.left) {
        ctx.beginPath();
        ctx.moveTo(x, y + 20);
        ctx.lineTo(x - dx/2, y + 80);
        ctx.stroke();
        nodePositions.set(node.left, {x: x - dx/2, y: y + 80});
    }

    if (node.right) {
        ctx.beginPath();
        ctx.moveTo(x, y + 20);
        ctx.lineTo(x + dx/2, y + 80);
        ctx.stroke();
        nodePositions.set(node.right, {x: x + dx/2, y: y + 80});
    }

    if (node.left) drawTree(node.left, x - dx/2, y + 80, dx/2);
    if (node.right) drawTree(node.right, x + dx/2, y + 80, dx/2);
}

function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    nodePositions.clear();
    if (avl.root) {
        nodePositions.set(avl.root, {x: canvas.width/2, y: 50});
        drawTree(avl.root, canvas.width/2, 50, canvas.width/4);
    }
}

function insertNode() {
    const value = parseInt(document.getElementById('nodeValue').value);
    if (isNaN(value)) return;
    avl.insertData(value);
    render();
    document.getElementById('info').textContent = `Inserted ${value}. Tree balanced.`;
}

function resetTree() {
    avl.root = null;
    render();
    document.getElementById('info').textContent = 'Tree reset.';
}

render(); // Initial render
