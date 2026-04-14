const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);

    // Create Capped Collection for logs if it doesn't exist
    const db = mongoose.connection.db;
    const collections = await db.listCollections({ name: 'logs' }).toArray();
    if (collections.length === 0) {
      await db.createCollection('logs', { capped: true, size: 1048576, max: 1000 });
      console.log('Logs capped collection created');
    }
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
