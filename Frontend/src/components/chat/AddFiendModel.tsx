import React, { useState } from "react";
import { boolean } from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Search, UserPlus } from "lucide-react";
import type { User } from "@/types/user";
import { useFriendStore } from "@/store/useFriendStore";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import SendFriendRequestForm from "../addFriendModal/SendFriendRequestForm";
import SearchForm from "../addFriendModal/SearchForm";

export interface IFormValues{
    username:string;
    message:string;
}

function AddFriendModel(){
    const [isFound,setIsFound] = useState<boolean | null>(null)
    const [searchUser,setSearchUser] = useState<User>();
    const [searchedUsername,setsearchedUsername] = useState("");
    const {loading,searchByUserName,addFriend} = useFriendStore();

    const {
        register,
        handleSubmit,
        watch,
        reset,formState:{errors}
    } = useForm<IFormValues>({
        defaultValues:{username: "",message:""}
    })

    const usernameValue = watch("username");

    const handleSearch = handleSubmit(async (data) => {
        const username = data.username.trim();
        if(!username) return;

        setIsFound(null);
        setsearchedUsername(username);

        try{
            const foundUser = await searchByUserName(username);
            if(foundUser) {
                setIsFound(true);
                setSearchUser(foundUser);
            }else{
                setIsFound(false)
            }
        }catch(error){
            console.error(error);
            setIsFound(false)
        }
    })

    const handleSend = handleSubmit(async (data)=> {
        if(!searchUser) return;

        try{
            const message = await addFriend(searchUser._id,data.message.trim());
            toast.success(message);

            reset();
            handleCanCel();
        }catch(error: any) {
            console.error("lỗi xảy ra khi gửi request từ form",error)
            toast.error(error.message || "Đã xảy ra lỗi");
        }
    })

    const handleCanCel = () => {
        reset();
        setsearchedUsername("");
        setIsFound(null);
    }

    return(
        <Dialog>
            <DialogTrigger asChild>
                <div className="flex justify-center items-center size-5 rounded-full
                hover:bg-sidebar-accent cursor-pointer z-10">
                    <UserPlus className="size-4"/>
                    <span className="sr-only">Kết bạn</span>
                </div>
            </DialogTrigger>

            <DialogContent className="sm:max-w-[425px] border-none">
                <DialogHeader>
                    <DialogTitle>Kết bạn</DialogTitle>
                </DialogHeader>

                {!isFound && 
                <>
                <SearchForm
                register={register}
                errors={errors}
                usernameValue = {usernameValue}
                loading={loading}
                isFound={isFound}
                searchedUsername={searchedUsername}
                onSubmit={handleSearch}
                onCancel={handleCanCel}
                />
                </>}
                {isFound &&
                <>
                <SendFriendRequestForm
                register={register}
                loading={loading}
                searchedUsername={searchedUsername}
                onSubmit={handleSend}
                onBack={()=> setIsFound(null)}
                />
                </>}
            </DialogContent>
        </Dialog>
    )
}

export default AddFriendModel;