import api from "@/lib/axios";
import { data } from "react-router";

export const friendService = {
    async searchByUserName(username:string){
        const res = await api.get(`/users/search?username=${username}`);
        return res.data.user;
    },

    async sendFriendRequest(to:string,message?:string){
        console.log("Gửi request tới ID:", to);
        const res = await api.post("/friends/requests", {
            to:to,
            message:message || ""
        });
        return res.data.message;
    },

    async getAllFriendRequest() {
        try{
            const res = await api.get("/friends/requests");
            const {sent,received} = res.data;
            return {sent,received};
        }catch(error) {
            console.error("lỗi khi gửi getAllFriendRequest",error)
        }
    },

    async acceptRequest(requestId:string){
        try{
            const res = await api.post(`/friends/requests/${requestId}/accept`);
            return res.data.requestAcceptedBy;
        }catch(error) {
            console.error("lỗi khi gửi acceptRequest",error);
        }
    },

    async declineRequest(requestId:string){
        try{
            await api.post(`/friends/requests/${requestId}/decline`);
        }catch(error) {
            console.error("lỗi khi gửi acceptRequest",error);
        }
    },

    async getFriendList() {
        const res = await api.get("/friends");
        return res.data.friends
    }
}

