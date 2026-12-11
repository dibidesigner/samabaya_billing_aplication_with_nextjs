import { useEffect } from "react";
import socket, { OrderEvent, OrderNotification } from "../socket/socket";



interface UseOrderSocketProps {
    onNotification: (
        event: OrderEvent,
        data: OrderNotification
    ) => void;
}

export function useOrderSocket({
    onNotification,
}: UseOrderSocketProps) {

    useEffect(() => {

        // Connect socket
        if (!socket.connected) {
            socket.connect();
        }

        // Join kitchen room
        socket.emit(
            "join_room",
            "kitchen"
        );


        // -----------------------------
        // New Order
        // -----------------------------

        const handleNewOrder = (
            data: OrderNotification
        ) => {

            onNotification(
                "order:new",
                data
            );

        };


        // -----------------------------
        // Order Cancelled
        // -----------------------------

        const handleOrderCancelled = (
            data: OrderNotification
        ) => {

            onNotification(
                "order:cancelled",
                data
            );

        };


        // -----------------------------
        // Order Prepared
        // -----------------------------

        const handleOrderPrepared = (
            data: OrderNotification
        ) => {

            onNotification(
                "order:prepared",
                data
            );

        };


        // -----------------------------
        // Ready To Pickup
        // -----------------------------

        const handleOrderReadyPickup = (
            data: OrderNotification
        ) => {

            onNotification(
                "order:ready-pickup",
                data
            );

        };


        // Register events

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


        // Cleanup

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

        };

    }, [onNotification]);
}