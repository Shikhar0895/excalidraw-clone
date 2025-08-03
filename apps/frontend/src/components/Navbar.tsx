import { authClient } from "@/lib/auth-client";
import { Link, redirect } from "@tanstack/react-router"
import { Button } from "./ui/button";
import { useAuthStore } from "@/store/authstore"
import { useAuth } from "@/hooks/useAuth";

 const Navbar = () => {

    const { signOut } = authClient;
    
    const authState = useAuthStore((state) => state.authState)
    const setMode = useAuthStore((state) => state.setMode)
    const  logout = useAuthStore((state) => state.logout)
    
    const { fetchedSessionData } = useAuth()

    

  return <div className=" flex justify-between gap-2  ">
    <div className='flex gap-5'>
      <Link to="/" className="[&.active]:font-bold">
          Home
        </Link>
        <Link to="/about" className="[&.active]:font-bold">
          About
        </Link>
      </div>
    <div className='flex gap-5'>
      {/* <button  onClick={signIn} className="[&.active]:font-bold">
          SignIn
        </button> */}
        {authState === "authenticated" && <Button variant={"destructive"} 
        onClick={() =>{
            signOut();
            logout();
             throw redirect({to: "/" })
        }}
            >Logout</Button> } 
    {window.location.pathname === "/" && <Link to='/auth' >
        Get Started
        </Link> }
        
    </div>
    </div>
}

export default Navbar;