import mongoose from "mongoose";

export const connectDB  = async () => {
    await mongoose.connect('mongodb+srv://abhijnadesai29:8310582817@cluster0.o336sll.mongodb.net/food-del').then(()=>console.log("DB Connected"));
}