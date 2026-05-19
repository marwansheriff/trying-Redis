import app from './app.js';

const port = 3000;

const startServer = async () => {

try {
   app.listen(port, () => {  console.log(`Server is running on http://localhost:${port}`);
});
 
} catch (error) {

    console.error('Failed to start the server:', error);
    process.exit(1)

}
}

startServer()

process.on('unhandledRejection', (err) => {
  console.error('UNHANDLED REJECTION! 💥 Shutting down...');
  console.error(err.name, err.message, err.stack);
  
  // Close the server first to stop accepting new requests, then exit
  if (server) {
    server.close(() => {
      process.exit(1);
    });
  } else {
    process.exit(1);
  }
});

process.on('SIGTERM', () => {
  console.log('👋 SIGTERM RECEIVED. Shutting down gracefully');
  if (server) {
    server.close(() => {
      console.log('💥 Process terminated!');
    });
  }
});