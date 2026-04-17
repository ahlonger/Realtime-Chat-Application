import { useState, useEffect, type Dispatch, type SetStateAction } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import ProfileCard from "./ProfileCard";
import { useAuthStore } from "@/store/useAuthStore";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { Heart, User, Mail, Phone, Info, Settings2, ShieldCheck, Save, Sun, Moon, Sparkles, Key, Bell, ShieldAlert, Trash2, ChevronRight } from "lucide-react";
import { useThemeStore } from "@/store/useThemeStore";
import { Switch } from "../ui/switch";
import { cn } from "@/lib/utils";

interface ProfileDialogProps {
    open: boolean;
    setOpen: Dispatch<SetStateAction<boolean>>;
}

const ProfileDialog = ({ open, setOpen }: ProfileDialogProps) => {
    const { user, updateProfile, loading } = useAuthStore();
    const { isDark, toggleTheme } = useThemeStore();

    // Form state
    const [formData, setFormData] = useState({
        displayName: "",
        username: "",
        email: "",
        phone: "",
        bio: ""
    });

    useEffect(() => {
        if (user && open) {
            setFormData({
                displayName: user.displayName || "",
                username: user.username || "",
                email: user.email || "",
                phone: user.phone || "",
                bio: user.bio || ""
            });
        }
    }, [user, open]);

    const handleSave = async () => {
        const success = await updateProfile(formData);
        if (success) {
            // Optional: close dialog or add more feedback
        }
    };

    return (
        <Dialog
            open={open}
            onOpenChange={setOpen}
        >
            <DialogContent className="sm:max-w-3xl p-0 bg-transparent border-0 shadow-none sm:rounded-3xl max-h-[90vh] overflow-y-auto hide-scrollbar">
                <div className="bg-gradient-glass p-1.5 rounded-3xl overflow-visible h-full">
                    <div className="bg-background/80 backdrop-blur-3xl rounded-[1.25rem] border border-white/20 shadow-2xl overflow-hidden h-full flex flex-col">
                        <div className="p-6 overflow-y-auto custom-scrollbar flex-1">
                            {/* Heading */}
                            <div className="flex items-center justify-between mb-6">
                                <DialogHeader>
                                    <DialogTitle className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
                                        Profile & Settings
                                    </DialogTitle>
                                </DialogHeader>
                            </div>

                            {/* Banner & User Header */}
                            <ProfileCard user={user} />

                            {/* Tabs Navigation */}
                            <Tabs defaultValue="account" className="mt-6">
                                <TabsList className="w-full justify-start bg-slate-100/50 p-1 rounded-2xl border border-slate-200/50 mb-6">
                                    <TabsTrigger value="account" className="flex-1 rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-blue-600 transition-all gap-2">
                                        <User className="size-4" />
                                        Tài Khoản
                                    </TabsTrigger>
                                    <TabsTrigger value="settings" className="flex-1 rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-blue-600 transition-all gap-2">
                                        <Settings2 className="size-4" />
                                        Cấu Hình
                                    </TabsTrigger>
                                    <TabsTrigger value="security" className="flex-1 rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-blue-600 transition-all gap-2">
                                        <ShieldCheck className="size-4" />
                                        Bảo Mật
                                    </TabsTrigger>
                                </TabsList>

                                <TabsContent value="account" className="space-y-6 mt-0">
                                    <div className="p-5 rounded-2xl bg-white/50 border border-slate-200/50 shadow-sm">
                                        {/* Section Title */}
                                        <div className="flex items-start gap-4 mb-6">
                                            <div className="p-2.5 bg-pink-100/50 rounded-xl text-pink-600 shadow-sm">
                                                <Heart className="size-5 fill-pink-500" />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-slate-900 flex items-center gap-2">
                                                    Thông tin cá nhân
                                                </h3>
                                                <p className="text-xs text-slate-500 mt-0.5">Cập nhật chi tiết cá nhân và thông tin hồ sơ của bạn</p>
                                            </div>
                                        </div>

                                        {/* Form Fields Grid */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                            <div className="space-y-2">
                                                <Label htmlFor="displayName" className="text-xs font-bold text-slate-700 ml-1">Tên hiển thị</Label>
                                                <div className="relative group">
                                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                                                    <Input
                                                        id="displayName"
                                                        value={formData.displayName}
                                                        onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                                                        className="pl-10 h-11 bg-slate-50 border-slate-200 rounded-xl focus:bg-white transition-all ring-offset-0 focus:ring-2 focus:ring-blue-500/20 text-sm"
                                                        placeholder="Tên của bạn"
                                                    />
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <Label htmlFor="username" className="text-xs font-bold text-slate-700 ml-1">Tên người dùng</Label>
                                                <div className="relative group">
                                                    <Info className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                                                    <Input
                                                        id="username"
                                                        value={formData.username}
                                                        onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                                        className="pl-10 h-11 bg-slate-50 border-slate-200 rounded-xl focus:bg-white transition-all ring-offset-0 focus:ring-2 focus:ring-blue-500/20 text-sm font-mono"
                                                        placeholder="username"
                                                    />
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <Label htmlFor="email" className="text-xs font-bold text-slate-700 ml-1">Email</Label>
                                                <div className="relative group">
                                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                                                    <Input
                                                        id="email"
                                                        type="email"
                                                        value={formData.email}
                                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                        className="pl-10 h-11 bg-slate-50 border-slate-200 rounded-xl focus:bg-white transition-all ring-offset-0 focus:ring-2 focus:ring-blue-500/20 text-sm"
                                                        placeholder="email@example.com"
                                                    />
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <Label htmlFor="phone" className="text-xs font-bold text-slate-700 ml-1">Số điện thoại</Label>
                                                <div className="relative group">
                                                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                                                    <Input
                                                        id="phone"
                                                        value={formData.phone}
                                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                        className="pl-10 h-11 bg-slate-50 border-slate-200 rounded-xl focus:bg-white transition-all ring-offset-0 focus:ring-2 focus:ring-blue-500/20 text-sm"
                                                        placeholder="09xxx"
                                                    />
                                                </div>
                                            </div>

                                            <div className="space-y-2 md:col-span-2">
                                                <Label htmlFor="bio" className="text-xs font-bold text-slate-700 ml-1">Giới thiệu</Label>
                                                <Textarea
                                                    id="bio"
                                                    value={formData.bio}
                                                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                                    className="min-h-[100px] bg-slate-50 border-slate-200 rounded-xl focus:bg-white transition-all ring-offset-0 focus:ring-2 focus:ring-blue-500/20 text-sm resize-none p-4"
                                                    placeholder="Hãy viết gì đó về bản thân bạn..."
                                                />
                                            </div>
                                        </div>

                                        {/* Save Button */}
                                        <div className="mt-8">
                                            <Button
                                                onClick={handleSave}
                                                disabled={loading}
                                                className="w-fit px-8 h-12 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold rounded-2xl shadow-xl shadow-purple-200 transition-all transform active:scale-[0.98] flex items-center gap-2 group"
                                            >
                                                {loading ? "Đang lưu..." : (
                                                    <>
                                                        Lưu thay đổi
                                                        <Save className="size-4 group-hover:scale-110 transition-transform" />
                                                    </>
                                                )}
                                            </Button>
                                        </div>
                                    </div>
                                </TabsContent>

                                <TabsContent value="settings" className="mt-0">
                                    <div className="p-5 rounded-2xl bg-white/50 border border-slate-200/50 shadow-sm space-y-6">
                                        {/* Section Title */}
                                        <div className="flex items-start gap-4 mb-6">
                                            <div className="p-2.5 bg-blue-100/50 rounded-xl text-blue-600 shadow-sm">
                                                <Sparkles className="size-5 fill-blue-500" />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-slate-900 flex items-center gap-2">
                                                    Tuỳ chỉnh ứng dụng
                                                </h3>
                                                <p className="text-xs text-slate-500 mt-0.5">Cá nhân hoá trải nghiệm trò chuyện của bạn</p>
                                            </div>
                                        </div>

                                        {/* Settings List */}
                                        <div className="space-y-6">
                                            {/* Dark Mode */}
                                            <div className="flex items-center justify-between group">
                                                <div className="space-y-1">
                                                    <Label className="text-sm font-bold text-slate-800">Chế độ tối</Label>
                                                    <p className="text-xs text-slate-500">Chuyển đổi giữa giao diện sáng và tối</p>
                                                </div>
                                                <div className="flex items-center gap-3 bg-slate-100/80 p-1.5 rounded-2xl border border-slate-200/50">
                                                    <Sun className={cn("size-4 transition-all", !isDark ? "text-amber-500" : "text-slate-400")} />
                                                    <Switch
                                                        checked={isDark}
                                                        onCheckedChange={toggleTheme}
                                                        className="data-[state=checked]:bg-indigo-600"
                                                    />
                                                    <Moon className={cn("size-4 transition-all", isDark ? "text-indigo-500" : "text-slate-400")} />
                                                </div>
                                            </div>

                                            <div className="h-px bg-slate-200/60 w-full" />

                                            {/* Online Status */}
                                            <div className="flex items-center justify-between group">
                                                <div className="space-y-1">
                                                    <Label className="text-sm font-bold text-slate-800">Hiển thị trạng thái online</Label>
                                                    <p className="text-xs text-slate-500">Cho phép người khác thấy khi bạn đang online</p>
                                                </div>
                                                <Switch
                                                    defaultChecked
                                                    className="data-[state=checked]:bg-emerald-500"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </TabsContent>

                                <TabsContent value="security" className="mt-0">
                                    <div className="p-5 rounded-2xl bg-white/50 border border-slate-200/50 shadow-sm space-y-8">
                                        {/* Section Title */}
                                        <div className="flex items-start gap-4 mb-6">
                                            <div className="p-2.5 bg-indigo-100/50 rounded-xl text-indigo-600 shadow-sm">
                                                <ShieldCheck className="size-5 fill-indigo-500" />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-slate-900 flex items-center gap-2">
                                                    Quyền riêng tư & Bảo mật
                                                </h3>
                                                <p className="text-xs text-slate-500 mt-0.5">Quản lý cài đặt quyền riêng tư và bảo mật của bạn</p>
                                            </div>
                                        </div>

                                        {/* Security Actions List */}
                                        <div className="space-y-3">
                                            <Button variant="outline" className="w-full justify-start h-12 rounded-xl border-slate-200 bg-white hover:bg-slate-50 hover:text-indigo-600 transition-all gap-3 text-slate-700 shadow-sm">
                                                <Key className="size-4 text-slate-400" />
                                                <span className="flex-1 text-left">Đổi mật khẩu</span>
                                                <ChevronRight className="size-4 text-slate-300" />
                                            </Button>

                                            <Button variant="outline" className="w-full justify-start h-12 rounded-xl border-slate-200 bg-white hover:bg-slate-50 hover:text-indigo-600 transition-all gap-3 text-slate-700 shadow-sm">
                                                <Bell className="size-4 text-slate-400" />
                                                <span className="flex-1 text-left">Cài đặt thông báo</span>
                                                <ChevronRight className="size-4 text-slate-300" />
                                            </Button>

                                            <Button variant="outline" className="w-full justify-start h-12 rounded-xl border-slate-200 bg-white hover:bg-slate-50 hover:text-indigo-600 transition-all gap-3 text-slate-700 shadow-sm">
                                                <ShieldAlert className="size-4 text-slate-400" />
                                                <span className="flex-1 text-left">Chặn & Báo cáo</span>
                                                <ChevronRight className="size-4 text-slate-300" />
                                            </Button>
                                        </div>

                                        {/* Danger Zone */}
                                        <div className="pt-4 space-y-4">
                                            <div className="flex items-center gap-2 px-1">
                                                <span className="text-sm font-bold text-red-500">Khu vực nguy hiểm</span>
                                                <div className="h-px bg-red-100 flex-1" />
                                            </div>

                                            <Button className="w-full h-12 rounded-2xl bg-red-500 hover:bg-red-600 text-white font-bold shadow-lg shadow-red-100 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2">
                                                <Trash2 className="size-4" />
                                                Xoá tài khoản
                                            </Button>
                                        </div>
                                    </div>
                                </TabsContent>
                            </Tabs>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default ProfileDialog;
