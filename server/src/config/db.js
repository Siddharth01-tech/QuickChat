const mongoose =require("mongoose");

const connectdb = async ()=>{
    try {
        const uri = process.env.MONGODB_URI;
    const connection =await mongoose.connect(uri);
    console.log(`Mongodb connected:${connection.connection.host}`);
    } catch (error) {
        console.log(`Mongodb not connected: ${error}`);
    }
};

module.exports = connectdb;
