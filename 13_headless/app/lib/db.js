import mongoose from "mongoose";

const cached =
  globalThis.mongoose ??
  (globalThis.mongoose = { conn: null, promise: null });

/**
 * Establishes and caches a Mongoose connection across Next.js hot reloads
 * and concurrent server requests.
 * @returns {Promise<typeof mongoose>}
 */
export default async function connectDB() {
  if (cached.conn) {
    return cached.conn;
  }

  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    throw new Error("Please define the MONGO_URI environment variable.");
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(mongoUri, { bufferCommands: false })
      .then((mongooseInstance) => {
        console.log("DB is connected!");
        return mongooseInstance;
      });
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    throw error;
  }

  return cached.conn;
}
