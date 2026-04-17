import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useAuthStore } from "@/store/useAuthStore"
import { useNavigate } from "react-router-dom"
import { User, Lock, ArrowRight } from "lucide-react"

const signInSchema = z.object({
  username: z.string().min(3, 'Tên đăng nhập ít nhất 3 ký tự'),
  password: z.string().min(3, "Mật khẩu phải có ít nhất 3 ký tự")
});

type SignInFormValues = z.infer<typeof signInSchema>

export function SigninForm({
  className,
  ...props
}: React.ComponentProps<"div">) {

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema)
  });

  const { signIn } = useAuthStore();
  const navigate = useNavigate();
  const onSubmit = async (data: SignInFormValues) => {
    const { username, password } = data;
    await signIn(username, password);
    navigate("/");
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden border-0 shadow-2xl rounded-3xl bg-white/80 backdrop-blur-sm">
        <CardContent className="grid p-0 md:grid-cols-[1.2fr_1fr]">
          {/* Left Form Section */}
          <form className="p-6 md:p-8 lg:p-10 flex flex-col gap-5" onSubmit={handleSubmit(onSubmit)}>
            {/* Header */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-col">
                <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Chào mừng quay lại!</h1>
              </div>
              <div className="flex items-center gap-1.5 p-1.5 px-3 bg-slate-50 rounded-lg border border-slate-100 shadow-sm">
                <img src="/logo.jpg" alt="logo" className="w-5 h-5 rounded-md object-cover" />
                <span className="font-bold text-[11px] tracking-tight text-slate-500 uppercase">Mess Longer</span>
              </div>
            </div>

            <div className="grid gap-4">
              {/* Username */}
              <div className="space-y-1.5">
                <Label htmlFor="username" className="text-xs font-semibold text-slate-700 ml-1">Tên đăng nhập</Label>
                <div className="relative group transition-all duration-200">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                  <Input
                    id="username"
                    className="pl-10 h-10 bg-slate-50 border-slate-200 rounded-xl focus:bg-white transition-all ring-offset-0 focus:ring-2 focus:ring-blue-500/20 text-sm"
                    placeholder="messlonger_user"
                    {...register("username")}
                  />
                </div>
                {errors.username && (
                  <p className="text-destructive text-xs font-medium ml-1 mt-1">
                    {errors.username.message}
                  </p>
                )}
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <Label htmlFor="password" title="password" className="text-xs font-semibold text-slate-700 ml-1">Mật khẩu</Label>
                <div className="relative group transition-all duration-200">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                  <Input
                    id="password"
                    type="password"
                    className="pl-10 h-10 bg-slate-50 border-slate-200 rounded-xl focus:bg-white transition-all ring-offset-0 focus:ring-2 focus:ring-blue-500/20 text-sm"
                    placeholder="••••••••"
                    {...register("password")}
                  />
                </div>
                {errors.password && (
                  <p className="text-destructive text-xs font-medium ml-1 mt-1">
                    {errors.password.message}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-4 mt-2">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-10 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-200 transition-all duration-300 transform active:scale-[0.98] flex items-center justify-center gap-2 group">
                {isSubmitting ? "Đang xử lý..." : "Đăng nhập"}
                {!isSubmitting && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
              </Button>

              <div className="text-center text-xs text-slate-400 font-medium">
                Chưa có tài khoản?{" "}
                <a href="/signup" className="text-blue-600 hover:text-blue-700 hover:underline underline-offset-4 transition-colors">
                  Đăng ký
                </a>
              </div>
            </div>
          </form>

          {/* Right Section */}
          <div className="relative hidden md:flex bg-slate-50/50 items-center justify-center p-6 overflow-hidden border-l border-slate-100">
             {/* Decorative circles */}
             <div className="absolute top-0 right-0 w-40 h-40 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 -mr-20 -mt-20"></div>
             <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 -ml-20 -mb-20"></div>
             
             <div className="relative z-10 text-center space-y-4">
                <div className="relative inline-block">
                  <div className="absolute inset-0 bg-blue-500 blur-2xl opacity-20 scale-110"></div>
                  <img
                    src="/logo.jpg"
                    alt="Illustration"
                    className="relative w-28 h-28 lg:w-36 lg:h-36 rounded-2xl object-cover shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-1 px-4 text-balance">
                  <h3 className="text-base font-bold text-slate-900">Tiếp tục hành trình</h3>
                  <p className="text-slate-400 text-[11px] leading-relaxed">Kết nối cùng bạn bè và cộng đồng Mess Longer.</p>
                </div>
             </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

