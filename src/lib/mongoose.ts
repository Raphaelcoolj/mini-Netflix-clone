/**
 * @file mongoose.ts
 * @description Implements an advanced, cached MongoDB connection handler optimized for Next.js Serverless architecture.
 */

// Import the official mongoose Object-Document Mapper.
import mongoose from "mongoose";

// Extract the secure MongoDB connection URI from local process environment arrays.
const MONGODB_URI = process.env.DATABASE_URL;

// Enforce a strict runtime check to brutally shut down the application if the DB credentials are missing.
if (!MONGODB_URI) {
  // Throw a highly visible error so the developer knows exactly what variable is absent.
  throw new Error("Please define the DATABASE_URL environment variable inside .env.local");
}

// In Next.js Development, Hot Module Reloading (HMR) triggers constant file recompilations.
// We map our mongoose instance strictly to the NodeJS global object to heavily prevent multi-connection crashes.
let cached = (global as any).mongoose;

// If we haven't already established an active cache footprint, heavily initialize an empty state framework.
if (!cached) {
  // We establish that the global mongoose property will contain the current connection state and execution promise.
  cached = (global as any).mongoose = { conn: null, promise: null };
}

/**
 * Establishes an asynchronous connection with MongoDB via Mongoose.
 * Validates cache statuses first ensuring instantaneous responses for subsequent component re-renders.
 */
async function connectToDatabase() {
  // IMMEDIATELY RETURN: If a valid persistent connection exists in cache, simply return it skipping runtime overhead.
  if (cached.conn) return cached.conn;

  // INITIALIZE: If absolutely no valid operational promise has been requested yet, we build one natively.
  if (!cached.promise) {
    // Disable Mongoose's internal buffer logic because serverless functions are meant to execute and terminate aggressively.
    const opts = { bufferCommands: false };
    
    // Asynchronously command Mongoose to resolve connections using our secure URI credentials and customized options.
    cached.promise = mongoose.connect(MONGODB_URI!, opts).then((mongoose) => {
      // Return the successfully established mongoose context.
      return mongoose;
    });
  }

  // RESOLUTION: Wait precisely for the raw promise block to conclude and map the exact operational connection directly to the generic cache.
  try {
    cached.conn = await cached.promise;
  } catch (e) {
    // FATAL FAIL: If internet latency or invalid credentials fail the DB connection loop, forcibly nullify the cached promise logic enabling later retries.
    cached.promise = null;
    throw e;
  }

  // Gracefully provide the newly mounted connection object to the requesting Server Component.
  return cached.conn;
}

// Explicit export enabling arbitrary routes throughout our entire App Router structure to seamlessly connect to DB prior to data operations.
export default connectToDatabase;
