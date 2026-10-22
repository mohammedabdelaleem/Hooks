import { useMemo, useState } from "react";
import ProfileContext from "./ProfileContext";

type Props = {
    children: React.ReactNode;
}

function ProfileProvider({ children }: Props) {

const [username, setUsername] =useState<string>("John Doe");
const [role, setRole] = useState<string>("User");
const defaultRole = useMemo(() => "Admin0000", []);
    return (
        <ProfileContext.Provider value={ { username, setUsername, role, setRole, defaultRole} }>
            {children}
        </ProfileContext.Provider>
    );  
}   

export default ProfileProvider ;
