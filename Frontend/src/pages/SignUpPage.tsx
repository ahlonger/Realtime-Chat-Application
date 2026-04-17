import { SignupForm } from "@/components/auth/signup-form"

function SignUpPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-600 p-4">
      <div className="flex w-full max-w-sm md:max-w-4xl flex-col">
        <SignupForm />
      </div>
    </div>
  )
}

export default SignUpPage;