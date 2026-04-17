import bcrypt from "bcrypt";
import User from "../models/UserModel.js";
import jwt from 'jsonwebtoken'
import Session from "../models/Session.js";
import crypto from 'crypto'
const ACCESS_TOKEN_TTL = '30m';
const REFRESH_TOKEN_TTL = 14 * 24 * 60 * 60 * 1000;

export const signUp = async (req, res) => {
    try {
        const { username, password, email, firstName, lastName } = req.body;

        if (!username || !password || !email || !firstName || !lastName) {
            return res.status(400).json({ message: "không thể thiếu trường nào" })
        }

        //kiểm tra username có tồn tại chưa
        const duplicate = await User.findOne({ Username: username });
        if (duplicate) {
            return res.status(400).json({ message: "username đã tồn tại" })
        }

        //mã hóa password
        const hashedPassword = await bcrypt.hash(password, 10);

        //tạo user mới
        await User.create({
            username,
            hashedPassword,
            email,
            displayName: `${lastName} ${firstName}`,
        })
        return res.sendStatus(201);
    } catch (error) {
        console.error("lỗi gọi signUp", error);
        return res.status(500).json({ message: "lỗi server" })
    }
}

export const signIn = async (req, res) => {
    try {
        //lấy inputs
        const { username, password } = req.body

        if (!username || !password) {
            return res.status(400).json({ message: "thiếu username hoặc password" })
        }
        //lấy hashedPassword từ db
        const user = await User.findOne({
            username
        })

        if (!user) {
            return res.status(401).json({ message: "không tim thấy user" })
        }

        const passwordCorect = await bcrypt.compare(password, user.hashedPassword);

        if (!passwordCorect) {
            return res.status(401).json({ message: "password không chính xác" });
        }
        //nếu khớp,tạo accessToken
        const accessToken = jwt.sign({ userId: user._id },
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: ACCESS_TOKEN_TTL })
        //tạo refreshToken
        const refreshToken = crypto.randomBytes(64).toString('hex');
        //tạo session mới để lưu refresh token
        await Session.create({
            userId: user._id,
            refreshToken,
            expiresAt: new Date(Date.now() + REFRESH_TOKEN_TTL),
        })
        //trả refresh token về trong cookie
        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: 'none',
            maxAge: REFRESH_TOKEN_TTL,
        })
        //trả access token về trong cookie
        return res.status(200).json({ message: `User ${user.displayName} đã logged in!`, accessToken })
    } catch (error) {
        console.error("lỗi gọi signIn", error);
        return res.status(500).json({ message: "lỗi server" })
    }
}

export const signOut = async (req, res) => {
    try {
        //lấy refresh roken từ cookie
        const token = req.cookies?.refreshToken;

        if (!token) {
            await Session.deleteOne({ refreshToken: token });
            //xóa cookie
            res.clearCookie("refreshToken")
        }

        return res.sendStatus(204);
    } catch (error) {
        console.error("lỗi gọi signUp", error);
        return res.status(500).json({ message: "lỗi server" })
    }
}

export const refreshToken = async (req, res) => {
    try {

        //lấy refresh token từ cookie
        const token = req.cookies?.refreshToken;
        if (!token) {
            return res.status(401).json({ message: "token không tồn tại" });
        }

        //so với refresh token trong db
        const session = await Session.findOne({ refreshToken: token });

        if (!session) {
            return res.status(403).jsson({ message: "token không hợp lệ hoặc đã hết hạn" });
        }

        //kiểm tra hết hạn chưa
        if (session.expiresAt < new Date()) {
            return res.status(403).json({ message: "token đã hết hạn" });
        }

        //tạo access token mới
        const accessToken = jwt.sign(
            {
                userId: session.userId,
            },
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: ACCESS_TOKEN_TTL }
        )

        return res.status(200).json({ accessToken })
    } catch (error) {
        console.error("lỗi khi gọi refreshToken", error)
        return res.status(500).json({ message: "lỗi hệ thống" });
    }
}