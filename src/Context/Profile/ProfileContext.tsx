
import { createContext } from "react";


type ProfileContextType = {
    username: string;
    setUsername: React.Dispatch<React.SetStateAction<string>>;
    role: string;
    setRole: React.Dispatch<React.SetStateAction<string>>;  
    defaultRole: string;
};

const ProfileContext = createContext<ProfileContextType | null>(null);


export default ProfileContext ;

