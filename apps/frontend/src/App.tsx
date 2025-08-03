import { createRouter, Link, RouterProvider } from "@tanstack/react-router"
import { Button } from "./components/ui/button"
import { AuthProvider, useAuth } from "./hooks/useAuth"
import { routeTree } from './routeTree.gen'

// Create a new router instance
const router = createRouter({ routeTree, 
  context: {auth: undefined} })

// Register the router instance for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

function InnerApp() {
  const auth = useAuth()
  return <RouterProvider router={router} context={{auth}} />
}


function App(){
  return (
    <AuthProvider>
      <InnerApp/>
    </AuthProvider>
  )
}



export default App

{/* <>
    <div className=''>
      <h1 className="text-7xl font-bold text-gray-300">Welcome to Kollaborate</h1>
      <h3 className="text-xl text-center text-gray-500 my-5">Your very own collaborative whiteboarding tool on steroids</h3>
      <div className="flex justify-center">
      <Button size={"lg"}>
<Link to="/auth">Get Started</Link>
      </Button>
      </div>
      </div>
    </> */}