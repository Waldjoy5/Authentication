import mongoose from "mongoose";


const db = ()=>{
mongoose.connect(process.env.MONGO_URL)
 .then(()=>{
    console.log("connected to mongo")
 })
 .catch((err)=>{
    console.log("error in db mongo")
 });
}

export default db;