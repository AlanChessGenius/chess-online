const express = require('express');
const app = express();
const http = require('http').Server(app);
const io = require('socket.io')(http, { cors: { origin: "*" } });

// Когда кто-то подключается
io.on('connection', (socket) => {
    console.log('Бро подключился!');

    // Слушаем ход от одного игрока
    socket.on('move', (moveData) => {
        // Пересылаем этот ход всем остальным
        socket.broadcast.emit('move', moveData);
    });

    socket.on('disconnect', () => {
        console.log('Бро ушел...');
    });
});

const PORT = process.env.PORT || 3000;
http.listen(PORT, () => {
    console.log('Сервер запущен на порту ' + PORT);
});