// import mongoose from 'mongoose';
// import dns from 'dns';

// // Set public DNS servers to resolve MongoDB SRV records
// dns.setServers(['8.8.8.8', '1.1.1.1']);

// const connectDB = async () => {
//   try {
//     const connection = await mongoose.connect(process.env.MONGO_URI);
//     // console.log(
//     //   `MongoDB connected successfully on host: ${connection.connection.host}, database: ${connection.connection.db.databaseName}`
//     // );
//     return connection;
//   } catch (error) {
//     console.error(`MongoDB connection error: ${error.message}`);
//     process.exit(1);
//   }
// };

// export default connectDB;
import mongoose from 'mongoose';
import dns from 'dns';

dns.setServers(['8.8.8.8', '1.1.1.1']);

console.log('MONGO_URI =', process.env.MONGO_URI);

const connectDB = async () => {
  try {
    const records = await dns.promises.resolveSrv(
      '_mongodb._tcp.cluster0.upofyol.mongodb.net'
    );

    console.log('SRV Records:', records);

    const connection = await mongoose.connect(process.env.MONGO_URI);

    console.log(
      `MongoDB connected: ${connection.connection.host}`
    );

    return connection;
  } catch (error) {
    console.error('FULL ERROR:', error);
    process.exit(1);
  }
};

export default connectDB;