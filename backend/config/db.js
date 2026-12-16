import mongoose from 'mongoose';
import net from 'net';

let isConnected = false;
let connectPromise = null;

/**
 * Fast TCP port check for local MongoDB instances so offline local DB fails over in ~10ms
 * instead of waiting the full Mongoose serverSelectionTimeoutMS.
 */
const isTcpReachable = (host, port, timeoutMs = 150) =>
  new Promise((resolve) => {
    const socket = new net.Socket();
    let settled = false;
    const finish = (ok) => {
      if (settled) return;
      settled = true;
      socket.destroy();
      resolve(ok);
    };
    socket.setTimeout(timeoutMs);
    socket.once('connect', () => finish(true));
    socket.once('timeout', () => finish(false));
    socket.once('error', () => finish(false));
    socket.connect(port, host);
  });

const getLocalTarget = (uri) => {
  const match = uri.match(/^mongodb:\/\/(?:[^@]+@)?(127\.0\.0\.1|localhost)(?::(\d+))?/i);
  if (!match) return null;
  return {
    host: match[1] === 'localhost' ? '127.0.0.1' : match[1],
    port: Number(match[2]) || 27017,
  };
};

mongoose.connection.on('connected', () => {
  isConnected = true;
});

mongoose.connection.on('disconnected', () => {
  isConnected = false;
});

export const connectDB = () => {
  if (isConnected) return Promise.resolve(true);
  if (connectPromise) return connectPromise;

  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/portfolio_db';

  connectPromise = (async () => {
    try {
      const localTarget = getLocalTarget(uri);
      if (localTarget) {
        const reachable = await isTcpReachable(localTarget.host, localTarget.port, 150);
        if (!reachable) {
          isConnected = false;
          console.warn(`\x1b[33m▲ MongoDB Connection Notice: Local MongoDB not running at [${uri}].\x1b[0m`);
          console.warn(`\x1b[36mℹ Running in fast in-memory fallback mode.\x1b[0m\n`);
          return false;
        }
      }

      mongoose.set('strictQuery', false);
      const conn = await mongoose.connect(uri, {
        serverSelectionTimeoutMS: localTarget ? 1500 : 3500,
      });

      isConnected = true;
      console.log(`\x1b[32m✔ MongoDB Connected: ${conn.connection.host} / ${conn.connection.name}\x1b[0m`);
      return true;
    } catch (error) {
      isConnected = false;
      console.warn(`\x1b[33m▲ MongoDB Connection Notice: Could not connect to [${uri}].\x1b[0m`);
      console.warn(`\x1b[36mℹ Don't worry! The backend will run with mock/in-memory data fallback.\x1b[0m`);
      console.warn(`\x1b[36mℹ To use real MongoDB, add your Atlas or Local URI to backend/.env (MONGODB_URI=...)\x1b[0m\n`);
      return false;
    } finally {
      connectPromise = null;
    }
  })();

  return connectPromise;
};

/**
 * Wait briefly for an in-flight initial connection attempt so early API requests
 * use MongoDB when available without blocking server startup.
 */
export const waitForDb = async (maxWaitMs = 2000) => {
  if (isConnected || !connectPromise) return isConnected;
  await Promise.race([
    connectPromise,
    new Promise((resolve) => setTimeout(resolve, maxWaitMs)),
  ]);
  return isConnected;
};

export const getDbStatus = () => isConnected;
