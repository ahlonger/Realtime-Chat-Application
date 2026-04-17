import {friendService} from "@/service/friendService"
import { create } from "zustand"
import type { FriendState } from "@/types/store"

export const useFriendStore = create <FriendState>((set,get) => ({
    loading:false,
    receivedList:[],
    sentList:[],
    friends:[],
    searchByUserName:async (usename) => {
        try{
            set({loading:true})
            const user = await friendService.searchByUserName(usename);

            return user;
        }catch(error){
            console.error("lỗi xảy ra khi tìm user bằng username",error)
            return null;
        } finally{
            set({loading:false})
        }
    },

    addFriend:async (to,message) => {
        try{
            set({loading:true});
            const resultMessage = await friendService.sendFriendRequest(to,message);
            return resultMessage
        }catch(error: any){
            console.error("lỗi xỷ ra khi addFriend",error);
            const errorMsg = error?.response?.data?.message || "lỗi xảy ra khi gửi lời mời kết bạn.hãy thử lại";
            throw new Error(errorMsg);
        }finally{
            set({loading:false})
        }
    },

    getAllFriendRequests: async () => {
        try{
            set({loading:true});
            const result = await friendService.getAllFriendRequest();
            if(!result) return;

            const {received,sent} = result;

            set({receivedList:received,sentList:sent});

        }catch(error) {
            console.error("lỗi xảy ra khi getAllFriendRequest",error)
        }finally{
            set({loading:false})
        }
    },

    acceptRequest:async (requestId) => {
        try{
            set({loading:true});
            await friendService.acceptRequest(requestId);

            set((state) => ({
                receivedList:state.receivedList.filter((r) => r._id !== requestId),
            }))
        }catch(error) {
            console.error("lỗi xảy ra khi acceptRequest",error);
        }
    },

    declineRequest:async (requestId) => {
        try{
            set({loading:true});
            await friendService.declineRequest(requestId);

            set((state)=> ({
                receivedList:state.receivedList.filter((r)=> r._id !== requestId)
            }))
        }catch(error){
            console.error("lỗi xảy ra khi declineRequest",error);
        }finally{
            set({loading:false})
        }
    },

    getFriends:async () => {
        try{
            set({loading:true})
            const friends = await friendService.getFriendList();
            set({friends:friends})
        }catch(error) {
            console.error("loi xay ra khi loa friends",error)
            set({friends:[]})
        } finally{
            set({loading:false})
        }
    }
}))