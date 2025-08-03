import { signIn } from "@/utils/auth.utils";
import { Button } from "../ui/button";
import AuthForm from "./AuthForm"
import { useAuthStore } from "@/store/authstore";

interface Form {
  mode : "signin" | "signup"
}

export default function CompleteForm({mode}: Form) {
    const setMode = useAuthStore((state) => state.setMode)
  return  <div className=' flex flex-col gap-2 bg-gray-700/30 p-12 rounded'>
    <div className='flex gap-5 justify-center mx-5'>
<Button onClick={() => signIn("google")}>{mode === "signin" ? "Sign In" : "Sign Up" } with Google</Button>
<Button onClick={() => signIn("github")}>{mode === "signin" ? "Sign In" : "Sign Up" } with github</Button>
</div>
  <hr className='my-5' />
    <AuthForm/>
    <hr className='my-5' />
    { mode === "signup" ? <div>Already have an account?<Button variant={"link"} className="text-white" onClick={() => setMode("signin")}>Sign In </Button></div> : <div>Dont have an account ? <Button variant={"link"} className="text-white" onClick={() => setMode("signup")}>Sign Up</Button> </div>  }
  </div> 
  
  
}