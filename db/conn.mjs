import mongoose from "mongoose";
import dotenv from "dotenv";

//set up
dotenv.config();
const connectionString=process.env.MongoURI||"";

//databse connection
async function connectDB(){
    try{
        await mongoose.connect(connectionString);
        console.log("Connected to MongoDb....");
    }
    catch(error){
        console.error(error.message);
        process.exit(1);

    }
}   export default connectDB;

