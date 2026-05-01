import { User } from "firebase/auth";
import { createContext, useContext } from "react";

export const UserContext=createContext<User|null>(null);
export const useUserContext=()=>{
        const userContext = useContext(UserContext);
        if(!userContext)
            throw Error("User is null"); 

        return userContext;   
    }

