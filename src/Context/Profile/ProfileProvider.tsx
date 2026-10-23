import { useEffect, useReducer } from "react";
import { ProfileContext, initialState } from "./ProfileContext";
import profileReducer from "./ProfileReducer";

type Props = {
    children: React.ReactNode;
}

function ProfileProvider({ children }: Props) {
    // useReducer(profileReducer, initialState)
    // profileReducer : reducer handler that handle the reduce process -  will handle the state changes based on the dispatched actions
      
    const [state, dispatch] = useReducer(profileReducer, initialState);

    useEffect(() => {
        dispatch({ type: "FETCH_START" });
        fetch("https://jsonplaceholder.typicode.com/users/9")
            .then(res => {
                if (!res.ok) {
                    throw new Error(`Request failed: ${res.status} ${res.statusText}`);
                }

                return res.json();
            })
            .then(data => dispatch({ type: "FETCH_SUCCESS", payload: data }))
            .catch(error => dispatch({ type: "FETCH_ERROR", error: error.message }))
    }, [])


    return (
        <ProfileContext.Provider value={{ state, dispatch }}>
            {children}
        </ProfileContext.Provider>
    );
}

export default ProfileProvider;
