import { io } from "socket.io-client"
import { useEffect, useRef } from "react"
import { useDispatch } from "react-redux";

export const useSocketClient = (id) => {
    const socketRef = useRef(null);
    const dispatch = useDispatch();

    useEffect(() => {
        if (!id) return;

        socketRef.current = io(import.meta.env.VITE_SOCKET_URL, {
            query: { userId: id }
        });

        socketRef.current.on("newScan", (data) => {
            console.log("New scan received:", data);
            dispatch({ type: "generateQrAuth/newScanReceived", payload: data });
            
        });

        return () => {
            socketRef.current?.disconnect();
        };

    }, [id]);
};