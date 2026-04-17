import { GalleryVerticalEnd } from "lucide-react"
import { SigninForm } from "@/components/auth/signin-form"

export default function SignInPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-600 p-4">
      <div className="flex w-full max-w-sm md:max-w-4xl flex-col">
        <SigninForm />
      </div>
    </div>
  )
}
