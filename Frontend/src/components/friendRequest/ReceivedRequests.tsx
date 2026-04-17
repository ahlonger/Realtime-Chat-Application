import { useFriendStore } from "@/store/useFriendStore"
import FriendRequestItem from "./FriendRequestItem";
import { Button } from "../ui/button";
import { toast } from "sonner";


const ReceivedRequests = () => {
    const {acceptRequest,declineRequest,loading,receivedList} = useFriendStore();

    if(!receivedList || receivedList.length === 0) {
        return(
            <p className="text-sm text-muted-foreground">
                Bạn chưa có lời mời kết bạn
            </p>
        )
    }

    const handleAccept = async (requestId:string) => {
        try{
            await acceptRequest(requestId);
            toast.success("đã đồng ý kết bạn thành công")
        }catch(error) {
            console.error(error);
        }
    }

    const handleDecline = async (requestId:string) => {
        try{
            await declineRequest(requestId);
            toast.info("đã từ chối kết bạn")
        }catch(error) {
            console.error(error);
        }
    }

    return(
        <div className="space-y-3 mt-4">
            {
                receivedList.map((req) => (
                    <FriendRequestItem
                    key={req._id}
                    requestInfo={req}
                    actions={
                        <div className="flex gap-2">
                            <Button
                            size="sm"
                            variant="primary"
                            onClick={()=> handleAccept(req._id)}
                            disabled={loading}
                            >
                                Chấp nhận

                            </Button>

                            <Button
                            size="sm"
                            variant="destructiveOutline"
                            onClick={()=> handleDecline(req._id)}
                            disabled={loading}
                            >
                                Từ chỗi

                            </Button>
                        </div>
                    }
                    type="received"
                    />
                ))
            }
        </div>
    )

}

export default ReceivedRequests