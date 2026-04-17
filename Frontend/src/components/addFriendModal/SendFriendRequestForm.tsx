import type React from "react";
import type { IFormValues } from "../chat/AddFiendModel"
import type { UseFormRegister } from "react-hook-form";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { DialogClose, DialogFooter } from "../ui/dialog";
import { Button } from "../ui/button";
import { UserPlus } from "lucide-react";

interface SendRequestProps {
    register: UseFormRegister<IFormValues>;
    loading:boolean;
    searchedUsername:string;
    onSubmit?: (e:React.FormEvent<HTMLFormElement>) => void;
    onBack: () => void;
}

const SendFriendRequestForm = ({
    register,
    loading,
    searchedUsername,
    onSubmit,
    onBack
}:SendRequestProps) => {
    return(
        <form onSubmit={onSubmit} >
            <div className="space-y-4">
                <span className="success-message">
                    Tim thay <span className="font-semibold">@{searchedUsername}</span> 
                    roi ne
                </span>

                <div
                className="space-y-2"
                >
                    <Label htmlFor="message" >
                        Gioi thieu
                    </Label>
                    <Textarea
                    id="message"
                    rows={3}
                    placeholder="Chao ban co the ket ban duoc khong"
                    className="glass border-border/50 focus:border-primary/50 transition-smooth"
                    {...register("message")}
                    />

                </div>

                <DialogFooter>
                    <Button
                    type="button"
                    variant="outline"
                    className="flex-1 glass hover:text-destructive"
                    onClick={onBack}
                    >
                        Quay lai
                    </Button>

                <Button
                type="submit"
                disabled={loading}
                className="flex-1 bg-gradient-chat text-white hover:opacity-90 transition-smooth"
                >
                    {
                        loading ? (
                            <span>Dang gui ... </span>
                        ) : (
                            <>
                            <UserPlus className="size-4 mr-2"/> Ket ban
                            </>
                        )
                    }
                </Button>
                </DialogFooter>
            </div>
        </form>
    )
}

export default SendFriendRequestForm