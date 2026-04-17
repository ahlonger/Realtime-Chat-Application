import type { User } from "@/types/user";
import UserAvatar from "../chat/UserAvatar";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";
import { useSocketStore } from "@/store/useSocketStore";
import AvatarUploader from "./AvatarUploader";

interface ProfileCardProps {
    user: User | null;
}


const ProfileCard = ({ user }: ProfileCardProps) => {
    const { onlineUsers } = useSocketStore();
    
    if (!user) return null;

    if (!user.bio) {
        user.bio = "No bio yet...";
    }

    const isOnline = onlineUsers.includes(user._id);

    return (
        <Card className="overflow-hidden glass-card border-white/20 shadow-2xl relative">
            {/* Banner Background */}
            <div className="h-32 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 relative bg-gradient-chat opacity-90" />

            <CardContent className="px-6 pb-6 relative -mt-12 flex flex-col sm:flex-row items-center sm:items-end gap-5">
                {/* Avatar Section */}
                <div className="relative group">
                    <UserAvatar
                        type="profile"
                        name={user.displayName}
                        avatarUrl={user.avatarUrl ?? undefined}
                        className="ring-4 ring-background shadow-2xl size-28 text-4xl transition-smooth group-hover:scale-105"
                    />
                    <div className="absolute inset-0 rounded-full bg-black/0 group-hover:bg-black/10 transition-smooth" />
                    <AvatarUploader />
                </div>

                {/* User Info Section */}
                <div className="flex-1 min-w-0 text-center sm:text-left pt-2">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-1 overflow-visible">
                        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground truncate max-w-full" title={user.displayName}>
                            {user.displayName}
                        </h1>
                        <Badge 
                            variant="secondary"
                            className={cn(
                                "w-fit mx-auto sm:mx-0 flex shrink-0 items-center gap-1.5 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider",
                                isOnline ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : "bg-slate-500/10 text-slate-500 border-slate-500/20"
                            )}
                        >
                            <div className={cn(
                                "size-1.5 rounded-full",
                                isOnline ? "bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" : "bg-slate-500"
                            )} />
                            {isOnline ? "Online" : "Offline"}
                        </Badge>
                    </div>

                    <p className="text-muted-foreground text-sm max-w-lg leading-relaxed italic">
                        "{user.bio}"
                    </p>
                </div>
            </CardContent>
        </Card>
    );
};

export default ProfileCard