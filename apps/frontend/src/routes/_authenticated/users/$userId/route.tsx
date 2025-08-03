import { authClient } from '@/lib/auth-client';
import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'

export const Route = createFileRoute('/_authenticated/users/$userId')({
  
  component: RouteComponent,
})

function RouteComponent() {
  const {userId} = Route.useParams();

// const [socket, setSocket] = useState<WebSocket| null>(null);
// const [messsage, setMessage] = useState("");
// const [response, setResponse] = useState(null)


// function sendMessage (){
//   if(!socket) return;
//      socket.send(messsage)
//   }

//   useEffect(() => {
//     const ws = new WebSocket('ws://localhost:8080')
// setSocket(ws)
// ws.onmessage = (e) => {
//   setResponse(e.data)
// }
//   }, [])

  return <div>
    <h1 className='text-4xl  font-bold text-white'>Hi {userId}!!</h1>
    </div>
//   return <div className='flex flex-col justify-center items-center p-10 bg-white/40 rounded m-5'>
//     
// {response && <div>
//   {response}
//   </div>}
// <input 
//    type='text' 
//    placeholder="Enter your message" 
//    className='p-4 bg-gray-100 placeholder:text-gray-900/80 rounded text-black'  
//    value={messsage}
//    onChange={(e) => setMessage(e.target.value)} / >
// <button className='text-white bg-slate-800 px-4 py-2 rounded my-5' onClick={sendMessage}>Send Message</button>
//   </div>
}
