import { io, Socket } from "socket.io-client";

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL as String;

const socket: Socket = io(SOCKET_URL as string, {
    autoConnect: false,
    withCredentials: true,
});

export default socket;



export type OrderEvent =
    | "order:new"
    | "order:cancelled"
    | "order:prepared"
    | "order:ready-pickup";

export interface OrderNotification {
    message: string;
}