
import mongoose from "mongoose";
export const connect_db = () => {
    mongoose.connect(process.env.MONGO_URL).then(() => {
        console.log('mongoose connected');
    }).catch((err) => console.log('failed to connect'));
}