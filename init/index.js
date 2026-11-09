const mongoose=require('mongoose');
const Listing=require('../models/listing.js');
const MONGO_URL="mongodb://127.0.0.1:27017/Wonderlust";
const initData=require('./data.js');

main().then((res)=>{
    console.log("database connected successfully");
}).catch((err)=>{
    console.log(err);
})

async function main(){
    await mongoose.connect(MONGO_URL);
}

const initDB=async ()=>{
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj)=>({...obj,owner:'6ae96df065513f67044b74d6'}));
    await Listing.insertMany(initData.data);
    console.log("Data was intialisized");
}

initDB();