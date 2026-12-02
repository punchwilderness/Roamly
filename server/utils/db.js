const mongoose = require('mongoose');

let cached = global.mongoose;

if (!cached) {
  global.mongoose = {
    conn: null,
    promise: null,
  };

  cached = global.mongoose;
}

const connectDB = async () => {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(
      process.env.DATABASE.replace('<db_password>', process.env.DB_PASSWORD),
    );
  }

  cached.conn = await cached.promise;

  console.log('DB connected');

  return cached.conn;
};

module.exports = connectDB;
