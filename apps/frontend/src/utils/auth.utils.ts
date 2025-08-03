import { authClient } from "@/lib/auth-client";

export async function signIn (provider: string){

      await authClient.signIn.social({provider: provider, callbackURL: "http://localhost:5173/users/345"})
    } 


    