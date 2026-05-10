import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("MONGODB_URI is not defined. Set it in .env.local");
}

// Cache the connection across hot-reloads in dev and across warm
// serverless invocations in prod. Without this, each request would
// open a new connection until the Atlas cluster rejects them.
type Cached = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

const globalWithMongoose = globalThis as typeof globalThis & {
  _mongoose?: Cached;
};

const cached: Cached = globalWithMongoose._mongoose ?? { conn: null, promise: null };
globalWithMongoose._mongoose = cached;

export async function connectDB(): Promise<typeof mongoose> {
  if (cached.conn) return cached.conn;
  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI!, {
      bufferCommands: false,
    });
  }
  try {
    cached.conn = await cached.promise;
    return cached.conn;
  } catch (err) {
    // Don't poison the cache with a rejected promise — without this, every
    // future request would replay the original failure even after Atlas
    // comes back up. Clearing the promise lets the next call retry cleanly.
    cached.promise = null;
    throw err;
  }
}
