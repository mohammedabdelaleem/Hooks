import { useEffect, useState } from "react";

export default function useLocalStorage(key:string , initialStorage :string ){

    const currentValue = localStorage.getItem(key);
    const [value , setValue] = useState(currentValue || initialStorage)

    useEffect(()=>{
            localStorage.setItem(key,value)
    },[value])


    return {value , setValue};
}