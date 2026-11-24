// import mongoose from "mongoose";

// let connectionPromise: Promise<typeof mongoose> | null = null;

// const MongoDB = async () => {
//   const MONGO_URI = process.env.MONGODB_URI as string;

//   if (!MONGO_URI) {
//     console.error(
//       "Available ENV keys:",
//       Object.keys(process.env).filter((key) => key.includes("MONGO")),
//     );

//     throw new Error("MONGODB_URI is missing!");
//   }

//   if (mongoose.connection.readyState === 1) {
//     return mongoose;
//   }

//   if (!connectionPromise) {
//     connectionPromise = mongoose
//       .connect(MONGO_URI)
//       .then((instance) => {
//         return instance;
//       })
//       .catch((error) => {
//         connectionPromise = null;
//         throw error;
//       });
//   }

//   return connectionPromise;
// };

// export default MongoDB;

import mongoose from "mongoose";

let connectionPromise: Promise<typeof mongoose> | null = null;

const MongoDB = async () => {
  const MONGO_URI = process.env.MONGODB_URI;

  if (!MONGO_URI) {
    throw new Error("MONGODB_URI is missing!");
  }

  if (mongoose.connection.readyState === 1) {
    console.log("MongoDB already connected");
    return mongoose;
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(MONGO_URI, {
        serverSelectionTimeoutMS: 15000,
        connectTimeoutMS: 15000,
      })
      .then((instance) => {
        return instance;
      })
      .catch((error) => {
        connectionPromise = null;

        console.error("MongoDB connection failed:", error.message);

        throw error;
      });
  }

  return connectionPromise;
};

export default MongoDB;
