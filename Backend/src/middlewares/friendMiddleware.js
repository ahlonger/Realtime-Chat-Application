import Conversation from "../models/Conversation.js";
import Friend from "../models/Friend.js";


const pair = (a,b) => (a<b ? [a,b] : [b,a]);

export const checkFriendship = async(req,res,next) => {
    

    try{

        const me = req.user._id.toString();
        const recipientId = req.body?.recipientId ?? null;

        const memberIds = req.body?.memberIds ?? [];



        if(!recipientId && memberIds.length ===0){
            return res.status(400).json({message: " cần cung cấp recipientId hoặc memberIds"})
        }

        if(recipientId){
            const [userA,userB] = pair(me,recipientId);

            const isFriend = await Friend.findOne({userA,userB});

            if(!isFriend) {
                return res.status(403).json({message: "bạn chưa kết bạn với người này"});
            }

            return next();
        }

        const friendChecks = memberIds.map(async (memberId)=>{
            const [userA,userB] = pair(me,memberId);
            const friend = await Friend.findOne({userA,userB});
            return friend ? null : memberId
        })

        const results = await Promise.all(friendChecks);
        const notFriends = results.filter(Boolean);

        if(notFriends.length > 0){
            return res.status(403).json({message: " bạn chỉ có thể thêm bạn bè vào nhóm",notFriends})
        }

        next();
    }catch(error){
        console.error("lỗi xảy ra khi checkfriendship:",error);
        return res.status(500).json({message: " lỗi hệ thống"});
    }
}

export const checkGroupMembership = async (req,res,next)=>{
    try{
        const {conversationId} = req.body;
        const userId = req.user._id;

        const conversation = await Conversation.findById(conversationId);

        if(!conversation){
            return res.status(404).json({message:"không tìm thấy được cuộc trò chuyên"});
        }

        const isMember = conversation.participants.some((p)=>
            p.userId.toString() === userId.toString()
        );

        if(!isMember) {
            return res.status(403).json({message:"bạn không ở trong group này"})
        }

        req.conversation = conversation;

        next();
    }catch(error){

    }
}