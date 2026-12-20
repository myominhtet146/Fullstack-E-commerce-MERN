import type { RootState } from "@/stores"
import { useCurrentUserQuery } from "@/stores/slices/userApi";
import type React from "react"
import { useEffect } from "react";
import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom";

interface Props {
    children : React.ReactNode
}

function IsAdmin({children}:Props) {
    const userInfo = useSelector((state:RootState)=> state.auth.userInfo);
    const {data : user, isError, isLoading} = useCurrentUserQuery();
    const navigate = useNavigate();

    useEffect(()=>{
        if(isLoading) return;
        if(!userInfo || isError || user?.role !== "admin"){
            navigate("/")
        }
    },[userInfo, isError, user, navigate]);
    
  return (
    <div>{children}</div>
  )
}

export default IsAdmin