import mongoose from 'mongoose'
const connectDB=async()=>{
    try {
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("Connected to the database!!!Congo");
        
    } catch (error) {
        console.log("Couldnot Connect",error);
        process.exit(1);
    }
}
export {connectDB}