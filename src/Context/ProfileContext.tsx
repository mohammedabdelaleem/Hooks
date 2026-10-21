import { createContext, useState } from "react";



type ProfileContextType = {
    username: string;
    setUsername: React.Dispatch<React.SetStateAction<string>>;
    role: string;
    setRole: React.Dispatch<React.SetStateAction<string>>;  
};

const ProfileContext = createContext<ProfileContextType | null>(null);


type Props = {
    children: React.ReactNode;
}

function ProfileProvider({ children }: Props) {

const [username, setUsername] =useState<string>("John Doe");
const [role, setRole] = useState<string>("User");

    return (
        <ProfileContext.Provider value={ { username, setUsername, role, setRole     } }>
            {children}
        </ProfileContext.Provider>
    );  
}   

export { ProfileContext , ProfileProvider }; 

