const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);
const port = process.env.PORT || 3000;

app.use(express.static(__dirname));//serve current folder 

let nodes = [
    { id: 1, label: 'Node 1', x: 100, y: 100 },
    { id: 2, label: 'Node 2', x: 300, y: 100 },
    { id: 3, label: 'Node 3', x: 200, y: 300 }
]
let edges = [
    { from: 1, to: 2 },
    { from: 2, to: 3 },
    { from: 3, to: 1 }
];
io.on('connection', (socket) => {
    console.log('client connected');

    socket.emit('init', { nodes, edges });

    socket.on('moveNode', node => {
        const n = nodes.find(n => n.id === node.id);
        if (n) {
            n.x = node.x;
            n.y = node.y;
            socket.broadcast.emit('updateNode', n);
        }
    }
    );
}
);

http.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});