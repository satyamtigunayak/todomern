import mongoose from "mongoose";

export const connectdb=async () => {

    try{
        await mongoose.connect(process.env.mongo_url)
        console.log('database connected succesfully');   
    }

    catch(error){
       console.log('databse not connected');
       console.error(error.message)
       process.exit(1)
    }
}