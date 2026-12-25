import React, { createContext, useContext, useEffect, useState } from 'react'

import api from '../api/axiosInstance'

const AuthContext = createContext(null);

export default function AuthProvider({children}) {

    const [user,setUser] = useState(null);
    const [loading,setLoading] = useState(false);

    useEffect(()=>{
        const checkAuth = async()=>{
            setLoading(true);
            try {
                const response = await api.get("/auth/me");

                setUser(response.data.user);

            }catch(error){
                setUser(null);
            }finally{
                setLoading(false);
            }
        };

        checkAuth();

    },[]);


  return (
    <AuthContext.Provider
        value={{
            user,loading,isAutheticated: Boolean(user)
        }}
    >
        {children}
    </AuthContext.Provider>
  )
}
