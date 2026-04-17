import jwt from 'jsonwebtoken'
import User from '../models/UserModel.js'

export const protectedRoute = (req,res,next)=>{
    try{
        //lấy token từ header
        const authHeader = req.headers["authorization"];
        const token = authHeader && authHeader.split(" ")[1];

        if(!token){
            return res.status(401).json({mesage :"không tìm thấy access Token"})
        }

        //xác thực token hợp lệ
        jwt.verify(token,process.env.ACCESS_TOKEN_SECRET,async (err,decodedUser)=>{
            if(err){
                console.error(err);
                return res.status(403).json({mesage : 'Access token hết hạn hoặc không đúng'});
            }

            //tìm user
            const user = await User.findById(decodedUser.userId).select('-hashedPassword');
            if(!user){
                return res.status(404).json({mesage : 'người ùng không tồn tại'})
            }

            //trả user về trong req
            req.user = user;
            next();
        })
    }catch(error){
        console.error("lỗi khi xác minh JWT",error);
        return res.status(500).json({mesage:"lỗi hệ thống"});
    }
}