
import { createContext, type Dispatch } from "react";


// User Data Type
export type User = {
    id: number;
    name: string;
    username: string;
    email: string;
    phone: string;
    website: string;
};


// Complex State
export type UserState = {
loading: boolean;
error: string | null;
user: User | null;
}


export type UserAction =
| {type : "FETCH_START"}
| {type : "FETCH_SUCCESS"; payload: User}
| {type : "FETCH_ERROR"; error: string}
| {type : "CLEAR_USER"}
| {type : "UPDATE_USER" ; payload: Partial<User>};  

export const initialState : UserState = {
    loading: false,
    error: null,
    user: null,
};

export type ProfileContextType = {
   state: UserState;
   dispatch: Dispatch<UserAction>;
};

export const ProfileContext = createContext<ProfileContextType | null>(null);
