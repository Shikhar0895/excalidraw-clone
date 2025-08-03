import { create } from "zustand";
import { createJSONStorage, persist } from 'zustand/middleware';
type authStore = {
    authState: 'idle' | "loading" | "authenticated" | "unauthenticated";
    mode: "signin" | "signup"
    setMode: (mode: "signin" | "signup") => void ;
    login: (data : authStore["data"]) => void;
    logout: () => void;
    data: any | null

    

};

export const useAuthStore = create<authStore>()(
    persist(
        (set) => ({
          authState: 'idle',
          mode: "signup",
          setMode: (mode) => {
                     return set({mode })
                    },
          login: (dataFromClient) => {
                return set({authState: "authenticated" , data: dataFromClient })
    },
    logout: () => { return set({authState: "unauthenticated", data: null})},
    data: null

}), {
    name: 'auth-storage',
    storage: createJSONStorage(() => localStorage),
    onRehydrateStorage: () => {
        return (state) => {
            if(state){
                state.authState = 'loading'
            }
        }
    }
}
    )
    
    )