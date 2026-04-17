import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate } from "react-router"
import { useAuthStore } from "@/store/useAuthStore"
import { User, Mail, Lock, UserCircle, ArrowRight } from "lucide-react"

const signUpSchema = z.object({
  firstname: z.string().min(1, 'Họ bắt buộc phải có'),
  lastname: z.string().min(1, 'Tên bắt buộc phải có'),
  username: z.string().min(3, 'Tên đăng nhập ít nhất 3 ký tự'),
  email: z.string().email("Email không hợp lệ"),
  password: z.string().min(3, "Mật khẩu phải có ít nhất 3 ký tự")
});

type SignUpFormValues = z.infer<typeof signUpSchema>

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"div">) {

  const { signUp } = useAuthStore();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema)
  });

  const onSubmit = async (data: SignUpFormValues) => {
    const { firstname, lastname, username, email, password } = data;
    await signUp(username, password, email, firstname, lastname);
    navigate('/signin')
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden border-0 shadow-2xl rounded-3xl bg-white/80 backdrop-blur-sm">
        <CardContent className="grid p-0 md:grid-cols-[1.4fr_1fr]">
          {/* Left Form Section */}
          <form className="p-6 md:p-8 lg:p-10 flex flex-col gap-6" onSubmit={handleSubmit(onSubmit)}>
            {/* Header */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-col">
                <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Tạo tài khoản</h1>
              </div>
              <div className="flex items-center gap-1.5 p-1.5 px-3 bg-slate-50 rounded-lg border border-slate-100 shadow-sm">
                <img src="/logo.jpg" alt="logo" className="w-5 h-5 rounded-md object-cover" />
                <span className="font-bold text-[11px] tracking-tight text-slate-500 uppercase">Mess Longer</span>
              </div>
            </div>

            <div className="grid gap-4">
              {/* Name Row */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="lastname" className="text-xs font-semibold text-slate-700 ml-1">
                    Họ
                  </Label>
                  <div className="relative group transition-all duration-200">
                    <UserCircle className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                    <Input
                      id="lastname"
                      className="pl-10 h-10 bg-slate-50 border-slate-200 rounded-xl focus:bg-white transition-all ring-offset-0 focus:ring-2 focus:ring-blue-500/20 text-sm"
                      placeholder="Nguyễn"
                      {...register("lastname")}
                    />
                  </div>
                  {errors.lastname && (
                    <p className="text-destructive text-xs font-medium ml-1 mt-1">
                      {errors.lastname.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="firstname" className="text-xs font-semibold text-slate-700 ml-1">
                    Tên
                  </Label>
                  <div className="relative group transition-all duration-200">
                    <UserCircle className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                    <Input
                      id="firstname"
                      className="pl-10 h-10 bg-slate-50 border-slate-200 rounded-xl focus:bg-white transition-all ring-offset-0 focus:ring-2 focus:ring-blue-500/20 text-sm"
                      placeholder="Văn A"
                      {...register("firstname")}
                    />
                  </div>
                  {errors.firstname && (
                    <p className="text-destructive text-xs font-medium ml-1 mt-1">
                      {errors.firstname.message}
                    </p>
                  )}
                </div>
              </div>

              {/* username */}
              <div className="space-y-1.5">
                <Label htmlFor="username" className="text-xs font-semibold text-slate-700 ml-1">
                  Tên đăng nhập
                </Label>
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

              {/* email */}
              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-xs font-semibold text-slate-700 ml-1">
                  Email
                </Label>
                <div className="relative group transition-all duration-200">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                  <Input
                    id="email"
                    className="pl-10 h-10 bg-slate-50 border-slate-200 rounded-xl focus:bg-white transition-all ring-offset-0 focus:ring-2 focus:ring-blue-500/20 text-sm"
                    placeholder="you@example.com"
                    {...register("email")}
                  />
                </div>
                {errors.email && (
                  <p className="text-destructive text-xs font-medium ml-1 mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* password */}
              <div className="space-y-1.5">
                <Label htmlFor="password" title="password" className="text-xs font-semibold text-slate-700 ml-1">
                  Mật khẩu
                </Label>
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
                {isSubmitting ? "Đang xử lý..." : "Tạo tài khoản"}
                {!isSubmitting && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
              </Button>

              <div className="text-center text-xs text-slate-400 font-medium">
                Đã có tài khoản?{" "}
                <a href="/signin" className="text-blue-600 hover:text-blue-700 hover:underline underline-offset-4 transition-colors">
                  Đăng nhập
                </a>
              </div>
            </div>
          </form>

          {/* Right Section */}
          <div className="relative hidden md:flex bg-slate-50/50 items-center justify-center p-4 overflow-hidden border-l border-slate-100">
             <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100 rounded-full mix-blend-multiply filter blur-2xl opacity-20 -mr-16 -mt-16"></div>
             <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-100 rounded-full mix-blend-multiply filter blur-2xl opacity-20 -ml-16 -mb-16"></div>
             
             <div className="relative z-10 text-center space-y-3">
                <div className="relative inline-block">
                  <div className="absolute inset-0 bg-blue-500 blur-xl opacity-10 scale-110"></div>
                  <img src="/logo.jpg" alt="Illustration" className="relative w-24 h-24 lg:w-32 lg:h-32 rounded-xl object-cover shadow-xl rotate-2 transition-transform duration-500" />
                </div>
                <div className="space-y-0.5 px-4 text-balance">
                  <h3 className="text-sm font-bold text-slate-900">Mới mẻ & Năng động</h3>
                  <p className="text-slate-400 text-[10px] leading-tight">Kết nối thông minh, bảo mật tối ưu.</p>
                </div>
             </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

