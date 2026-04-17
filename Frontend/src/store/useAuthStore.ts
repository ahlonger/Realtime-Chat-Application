import { create } from 'zustand'
import { toast } from 'sonner'
import { authService } from '@/service/authService'
import type { AuthState } from '@/types/store'
import { fa, fi } from 'zod/v4/locales'
import { persist } from 'zustand/middleware'
import { useChatStore } from './useChatStore'

export const useAuthStore = create<AuthState>()(
    persist((set, get) => ({
        accessToken: null,
        user: null,
        loading: false,


        setAccessToken: (accessToken) => {
            set({ accessToken })
        },

        setUser: (user) => {
            set({ user })
        },

        clearState: () => {
            set({ accessToken: null, user: null, loading: false })
            useChatStore.getState().reset();
            localStorage.clear();
            sessionStorage.clear();
        },

        signUp: async (username, password, email, firstname, lastname) => {
            try {
                set({ loading: true })

                await authService.signUp(username, password, email, firstname, lastname);

                toast.success("Dăng ký thành công! Bạn sẽ được chuyển sang trang đăng nhập")
            } catch (error) {
                console.error(error);
                toast.error("đăng ký không thành công");
            } finally {
                set({ loading: false });
            }
        },


        signIn: async (username, password) => {
            try {
                get().clearState();
                set({ loading: true });

                localStorage.clear();
                useChatStore.getState().reset();
                const { accessToken } = await authService.signIn(username, password);

                get().setAccessToken(accessToken);

                await get().fetchMe();
                useChatStore.getState().fetchConversations();
                toast.success('chào mừng bạn quay lại với Mess Longer');

            } catch (error) {
                console.error(error);
                toast.error("đăng nhập không thành công");
            } finally {
                set({ loading: false });
            }
        },


        signOut: async () => {
            try {
                get().clearState();
                await authService.signOut();
                toast.success("đăng xuất thành công!");
            } catch (error) {
                console.error(error);
                toast.error("lỗi xảy ra khi đăng xuất.Hãy thử lại ")
            }
        },

        fetchMe: async () => {
            try {
                set({ loading: true });
                const user = await authService.fetchMe();
                set({ user })
            } catch (error) {
                console.error(error);
                set({ user: null, accessToken: null });
                toast.error("lỗi xảy ra khi lấy dữ liệu người dùng.hãy thử lại!");
            } finally {
                set({ loading: false })
            }
        },

        refresh: async () => {
            try {
                set({ loading: true })
                const { user, fetchMe, setAccessToken } = get();
                const accessToken = await authService.refresh();

                setAccessToken(accessToken);

                if (!user) {
                    await fetchMe();
                }
            } catch (error) {
                console.error(error);
                toast.error("phiên đăng nhập đã hết hạn.Vui lòng đăng nhập lại")
                get().clearState();
            } finally {
                set({ loading: false })
            }
        },

        updateProfile: async (data) => {
            try {
                set({ loading: true });
                const { user } = await authService.updateProfile(data);
                set({ user });
                toast.success("Cập nhật hồ sơ thành công!");
                return true;
            } catch (error: any) {
                console.error(error);
                const message = error.response?.data?.message || "Lỗi khi cập nhật hồ sơ";
                toast.error(message);
                return false;
            } finally {
                set({ loading: false });
            }
        }
    }), {
        name: "auth-storage",
        partialize: (state) => ({ user: state.user })//chỉ persist user
    })
)