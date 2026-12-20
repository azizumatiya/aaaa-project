// server.ts - Next.js Custom Server + Socket.IO (Fixed for Windows + Hosting)
import { setupSocket } from '@/lib/socket';
import { createServer } from 'http';
import { Server } from 'socket.io';
import next from 'next';

const dev = process.env.NODE_ENV !== 'production';
const port = process.env.PORT ? parseInt(process.env.PORT) : 3000;

// ✅ Use 'localhost' for local dev, but allow '0.0.0.0' in hosting env
const hostname = dev ? 'localhost' : '0.0.0.0';

// Create the custom server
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

    // Create HTTP server (Next.js + Socket.IO)
    const server = createServer((req, res) => {
      if (req.url?.startsWith('/api/socketio')) {
        return; // Socket.io requests handled separately
      }
      handle(req, res);
    });

    // Setup Socket.IO
    const io = new Server(server, {
      path: '/api/socketio',
      cors: {
        origin: '*',
        methods: ['GET', 'POST'],
      },
    });

    setupSocket(io);

    // Start server
    server.listen(port, hostname, () => {
      console.log(`✅ Server ready on: http://${hostname}:${port}`);
      console.log(`🧩 Socket.IO running at: ws://${hostname}:${port}/api/socketio`);
    });
  } catch (err) {
    console.error('❌ Server startup error:', err);
    process.exit(1);
  }
}

createCustomServer();
