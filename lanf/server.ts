// server.ts - Next.js + Socket.IO (Windows & Cross-platform Fixed)
import { setupSocket } from '@/lib/socket';
import { createServer } from 'http';
import { Server } from 'socket.io';
import next from 'next';

const dev = process.env.NODE_ENV !== 'production';
const port = process.env.PORT ? parseInt(process.env.PORT) : 3000;
// ✅ Use localhost in development to open in browser easily
const hostname = dev ? 'localhost' : '0.0.0.0';

async function createCustomServer() {
  try {
    // Initialize Next.js app
    const nextApp = next({
      dev,
      dir: process.cwd(),
      conf: dev ? undefined : { distDir: './.next' },
    });

    await nextApp.prepare();
    const handle = nextApp.getRequestHandler();

    // ✅ Create the main HTTP server
    const server = createServer((req, res) => {
      handle(req, res);
    });

    // ✅ Initialize Socket.IO and attach to the same server
    const io = new Server(server, {
      path: '/api/socketio',
      cors: {
        origin: '*',
        methods: ['GET', 'POST'],
      },
    });

    // ✅ Setup your custom socket events
    setupSocket(io);

    // ✅ Start the combined server
    server.listen(port, hostname, () => {
      console.log(`✅ Server ready on: http://${hostname}:${port}`);
      console.log(`🧩 Socket.IO running at: ws://${hostname}:${port}/api/socketio`);
    });
  } catch (error) {
    console.error('❌ Server startup error:', error);
    process.exit(1);
  }
}

createCustomServer();
