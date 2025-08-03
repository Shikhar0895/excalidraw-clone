import { authClient } from "@/lib/auth-client";
import type { AuthData } from "@/utils/types";
import type { BetterFetchError } from "better-auth/react";
import * as React from "react"

export interface AuthContext {
    fetchedSessionData: AuthData | null;
    fetchedError: BetterFetchError | null;
    fetchedPending: boolean;
    refetch: () => void
}
const AuthContext = React.createContext<AuthContext | null>(null)

export function AuthProvider({children}: {children: React.ReactNode}){

    const {data, error, isPending, refetch} = authClient.useSession()

const [fetchedSessionData, setFetchedSessionData] = React.useState<AuthData | null>(null)
const [fetchedError, setFetchedError] = React.useState<BetterFetchError | null>(null)
const [fetchedPending, setFetchedPending] = React.useState(isPending)

    React.useEffect(() => {
        if(data){
            // @ts-ignore
           setFetchedSessionData(data)

        }
    }, [data])
    return (
        <AuthContext.Provider value={{fetchedSessionData , fetchedError, fetchedPending, refetch}}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth(){
    const context = React.use(AuthContext);
    if(!context){
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}