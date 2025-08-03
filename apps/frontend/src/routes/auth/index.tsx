import { createFileRoute } from '@tanstack/react-router'

import CompleteForm from '@/components/auth/CompleteForm'
import { useAuthStore } from '@/store/authstore'
export const Route = createFileRoute('/auth/')({
  component: RouteComponent 
})


function RouteComponent () {
  const mode = useAuthStore((state) => state.mode)
  return <div>
    <CompleteForm mode={mode}/> 
  </div> 
}