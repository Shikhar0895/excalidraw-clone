
import Navbar from '@/components/Navbar'
import { AuthProvider } from '@/hooks/useAuth'
import { createRootRouteWithContext, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import type {AuthContext} from "@/hooks/useAuth"

interface MyRouterContext {
  auth: AuthContext | undefined
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  component: App
})

function App (){
return <>
<AuthProvider>
   <div className="min-h-screen w-full bg-black relative  text-white">
    <div
      className="absolute inset-0 z-0"
      style={{
        backgroundImage: `
          radial-gradient(circle at 50% 100%, rgba(70, 85, 110, 0.5) 0%, transparent 60%),
          radial-gradient(circle at 50% 100%, rgba(99, 102, 241, 0.4) 0%, transparent 70%),
          radial-gradient(circle at 50% 100%, rgba(181, 184, 208, 0.3) 0%, transparent 80%)
        `,
      }}
    />
    <div className='absolute z-30 h-full w-full p-16'>
      <Navbar />
      <div className='p-10 flex flex-col justify-center items-center'>
      <Outlet />
      </div>
      <TanStackRouterDevtools />
    </div>
    
  </div>
      </AuthProvider>
      
    </>

};


 