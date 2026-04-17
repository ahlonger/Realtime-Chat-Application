import mongoose from "mongoose";

export const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGODB_CONNECTIONSTRING);
        console.log("Kết nối MongoDB thành công"); 
    }catch(error){
        console.log("lỗi kết nối CSDL:",error)
        process.exit(1);//dừng chương trình khi không kết nối được database
    }
}