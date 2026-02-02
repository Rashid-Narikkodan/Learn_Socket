const {Server} = require('socket.io')

const io = new Server(3000, {
  cors: { origin: '*' },
  host: '0.0.0.0',
});

let users = {};

io.on('connection', (socket) => {
  users[socket.id] = { id: socket.id };

  socket.on('disconnect', () => {
    delete users[socket.id];
  });
});

io.on('connection', (socket) => {
  console.log('Socket connected:', socket.id);

  socket.on('ping', (data, callback) => {
    const message = {
      type: 'message',
      senderId: socket.id,
      content: data.message,
      timestamp: Date.now(),
    };

    // Send callback to sender
    callback({ status: 'ok', message });

    // Send message to all other connected clients
    socket.broadcast.emit('pong', message);
  });

  socket.on('disconnect', () => {
    console.log('Socket disconnected:', socket.id);
  });
});
