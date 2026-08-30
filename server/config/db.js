import mongoose from "mongoose";
export async function connectToDatabase(){
    mongoose.connection.on('connected', ()=>{
        console.log("monogoDB connection successfull")
    })
    await mongoose.connect(process.env.MONGODB_URI)
}