// server.ts - Next.js Standalone + Socket.IO
import { setupSocket } from '@/lib/socket';
import { createServer, IncomingMessage, ServerResponse } from 'http';
import { Server } from 'socket.io';
import next from 'next';
import { parse } from 'url';
import path from 'path';
import fs from 'fs';
import mime from 'mime-types';

const dev = process.env.NODE_ENV !== 'production';
const currentPort = 3000;
const hostname = '0.0.0.0';

// Custom server with Socket.IO integration
async function createCustomServer() {
  try {
    // Create Next.js app
    const nextApp = next({
      dev,
      dir: process.cwd(),
      // In production, use the current directory where .next is located
      conf: dev ? undefined : { distDir: './.next' }
    });

    await nextApp.prepare();
    const handle = nextApp.getRequestHandler();

    // Create HTTP server that will handle both Next.js and Socket.IO
    const server = createServer((req: IncomingMessage, res: ServerResponse) => {
      const parsedUrl = parse(req.url!, true);
      const { pathname } = parsedUrl;

      // Skip socket.io requests from any handling
      if (pathname?.startsWith('/api/socketio')) {
        return;
      }

      // Handle static files from the public directory
      if (req.method === 'GET' && pathname) {
        const staticFilePath = path.join(process.cwd(), 'public', pathname);
        if (fs.existsSync(staticFilePath) && fs.statSync(staticFilePath).isFile()) {
          const mimeType = mime.lookup(staticFilePath) || 'application/octet-stream';
          res.writeHead(200, { 'Content-Type': mimeType });
          fs.createReadStream(staticFilePath).pipe(res);
          return;
        }
      }
      
      // Let Next.js handle all other requests
      handle(req, res, parsedUrl);
    });

    // Setup Socket.IO
    const io = new Server(server, {
      path: '/api/socketio',
      cors: {
        origin: "*",
        methods: ["GET", "POST"]
      }
    });

    setupSocket(io);

    // Start the server
    server.listen(currentPort, hostname, () => {
      console.log(`> Ready on http://${hostname}:${currentPort}`);
      console.log(`> Socket.IO server running at ws://${hostname}:${currentPort}/api/socketio`);
    });

  } catch (err) {
    console.error('Server startup error:', err);
    process.exit(1);
  }
}

// Start the server
createCustomServer();
