import React, { createContext, useEffect, useState } from 'react'

import {io} from "socket.io-client"

export const SocketContext = createContext(null);

export default function SocketProvider({children}) {
    const [socket,setSocket] = useState(null);

    useEffect(() =>{
        const socketInstance = io("http://localhost:5001" ,{
            withCredentials:true
        });

        setSocket(socketInstance);

        socketInstance.on("connect",()=>{
            console.log("Connected to campusFlow socket : ",socketInstance.id);
        })

        socketInstance.on("connect_error",(e)=>{
            console.log("Socket Connection Failed : ",e.message);
        })


        return (()=>{
            socketInstance.disconnect();
            setSocket(null);
        })

    },[])

  return (
    <SocketContext.Provider value={socket}>
      {children}
    </SocketContext.Provider>
  )
}
