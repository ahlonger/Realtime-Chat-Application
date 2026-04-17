import { uploadImageFromBuffer } from "../middlewares/uploadMiddleware.js";
import User from "../models/UserModel.js"

export const authMe =async(req,res)=>{
    try{
        const user = req.user;

        return res.status(200).json({
            user
        });

    }catch(error){
        console.log("lỗi khi gọi authMe",error)
        return res.status(500).json({message : "lỗi hệ thống"})
    }
}

export const test = async(req,res)=>{
    return res.sendStatus(204)
}

export const searchUserByUserName = async ( req,res) => {
    try{
        const{username} = req.query;

        if(!username || username.trim() === "") {
            return res.status(400).json({message:"cần cung cấp username trong query"})
        }

        const user = await User.findOne({username}).select(
            "_id displayName username avatarUrl"
        )

        return res.status(200).json({user});
    }catch(error){
        console.error("lỗi xảy ra khi searchUsername",error);
        return res.status(500).json({message:'lỗi hệ thống'})
    }
}

export const uploadAvatar = async(req,res)=>{
    try{ 
        const file = req.file;
        const userId = req.user._id

        if(!file) {
            return res.status(400).json({message:"No file uploaded"})
        }

        const result = await uploadImageFromBuffer(file.buffer,);

        const updatedUser = await User.findByIdAndUpdate(
            userId,
            {
                avatarUrl:result.secure_url,
                avatarId:result.public_id
            },
            {
                new:true
            }
        ).select("avatarUrl")

        if(!updatedUser.avatarUrl) {
            return res.status(400).json({message:"Avatar trả về null"})
        }

        return res.status(200).json({avatarUrl:updatedUser.avatarUrl})
    }catch(error){
        console.error("lỗi xảy ra khi upload avatar",error);
        return res.status(500).json({message:"Upload failed"})
    
    }
}

export const updateProfile = async (req, res) => {
    try {
        const userId = req.user._id;
        const { displayName, username, email, phone, bio } = req.body;

        // Check if username or email is already taken by another user
        if (username || email) {
            const existingUser = await User.findOne({
                $and: [
                    { _id: { $ne: userId } },
                    { $or: [{ username }, { email }] }
                ]
            });

            if (existingUser) {
                if (existingUser.username === username) {
                    return res.status(400).json({ message: "Tên đăng nhập đã tồn tại" });
                }
                if (existingUser.email === email) {
                    return res.status(400).json({ message: "Email đã tồn tại" });
                }
            }
        }

        const updatedUser = await User.findByIdAndUpdate(
            userId,
            {
                $set: {
                    ...(displayName && { displayName }),
                    ...(username && { username }),
                    ...(email && { email }),
                    ...(phone && { phone }),
                    ...(bio !== undefined && { bio }) // Allow clearing bio
                }
            },
            { new: true }
        ).select("-hashedPassword");

        return res.status(200).json({ user: updatedUser });
    } catch (error) {
        console.error("lỗi xảy ra khi cập nhật profile", error);
        return res.status(500).json({ message: "lỗi hệ thống" });
    }
}