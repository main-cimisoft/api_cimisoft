import mongoose from "mongoose";

let connectionPromise: Promise<typeof mongoose> | null = null;

const MongoDB = async () => {
  const MONGO_URI = process.env.MONGODB_URI;

  if (!MONGO_URI) {
    console.error(
      "Available ENV keys:",
      Object.keys(process.env).filter((key) => key.includes("MONGO")),
    );

    throw new Error("MONGODB_URI is missing!");
  }

  if (mongoose.connection.readyState === 1) {
    return mongoose;
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(MONGO_URI)
      .then((instance) => {
        return instance;
      })
      .catch((error) => {
        connectionPromise = null;
        throw error;
      });
  }

  return connectionPromise;
};

export default MongoDB;
