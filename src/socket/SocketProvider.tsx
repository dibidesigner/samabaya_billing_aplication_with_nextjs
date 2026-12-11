import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";
import socket from "./socket";



export type OrderEvent =
    | "order:new"
    | "order:cancelled"
    | "order:prepared"
    | "order:ready-pickup";

export interface OrderNotification {
    event: OrderEvent;
    message: string;
}

interface SocketContextType {
    notification: OrderNotification | null;
    clearNotification: () => void;
}

const SocketContext =
    createContext<SocketContextType | null>(null);


interface SocketProviderProps {
    children: ReactNode;
}


export function SocketProvider({
    children,
}: SocketProviderProps) {

    const [
        notification,
        setNotification,
    ] = useState<OrderNotification | null>(null);


    useEffect(() => {

        // -----------------------------
        // Connect
        // -----------------------------

        if (!socket.connected) {
            socket.connect();
        }


        // -----------------------------
        // Join Kitchen Room
        // -----------------------------

        socket.emit(
            "join_room",
            "kitchen"
        );


        // -----------------------------
        // New Order
        // -----------------------------

        const handleNewOrder = (
            data: { message: string }
        ) => {

            setNotification({
                event: "order:new",
                message: data.message,
            });

        };


        // -----------------------------
        // Order Cancelled
        // -----------------------------

        const handleOrderCancelled = (
            data: { message: string }
        ) => {

            setNotification({
                event: "order:cancelled",
                message: data.message,
            });

        };


        // -----------------------------
        // Order Prepared
        // -----------------------------

        const handleOrderPrepared = (
            data: { message: string }
        ) => {

            setNotification({
                event: "order:prepared",
                message: data.message,
            });

        };


        // -----------------------------
        // Ready For Pickup
        // -----------------------------

        const handleOrderReadyPickup = (
            data: { message: string }
        ) => {

            setNotification({
                event: "order:ready-pickup",
                message: data.message,
            });

        };


        // -----------------------------
        // Register listeners
        // -----------------------------

        socket.on(
            "order:new",
            handleNewOrder
        );

        socket.on(
            "order:cancelled",
            handleOrderCancelled
        );

        socket.on(
            "order:prepared",
            handleOrderPrepared
        );

        socket.on(
            "order:ready-pickup",
            handleOrderReadyPickup
        );


        // -----------------------------
        // Cleanup
        // -----------------------------

        return () => {

            socket.off(
                "order:new",
                handleNewOrder
            );

            socket.off(
                "order:cancelled",
                handleOrderCancelled
            );

            socket.off(
                "order:prepared",
                handleOrderPrepared
            );

            socket.off(
                "order:ready-pickup",
                handleOrderReadyPickup
            );

            socket.disconnect();

        };

    }, []);


    const clearNotification = () => {

        setNotification(null);

    };


    return (
        <SocketContext.Provider
            value={{
                notification,
                clearNotification,
            }}
        >
            {children}
        </SocketContext.Provider>
    );
}


export function useSocket() {

    const context =
        useContext(SocketContext);

    if (!context) {

        throw new Error(
            "useSocket must be used inside SocketProvider"
        );

    }

    return context;
}