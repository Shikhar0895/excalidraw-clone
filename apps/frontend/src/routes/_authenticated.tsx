import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated')({
  beforeLoad: ({location,context}) => {
    if(!context.auth?.fetchedSessionData){
      throw redirect({to: "/auth", search: location.href })
    } 
  }
  
});