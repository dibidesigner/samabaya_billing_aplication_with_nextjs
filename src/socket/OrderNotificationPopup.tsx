import { OrderEvent } from "./socket";

interface Props {
    type: OrderEvent | null;
    message: string;
    onClose: () => void;
}

export default function OrderNotificationPopup({
    type,
    message,
    onClose,
}: Props) {

    const config = {

        "order:new": {
            icon: "🔔",
            title: "New Order",
            className:
                "border-emerald-200 bg-emerald-50",
            iconClass:
                "bg-emerald-100 text-emerald-600",
        },

        "order:cancelled": {
            icon: "✕",
            title: "Order Cancelled",
            className:
                "border-red-200 bg-red-50",
            iconClass:
                "bg-red-100 text-red-600",
        },

        "order:prepared": {
            icon: "✓",
            title: "Order Prepared",
            className:
                "border-blue-200 bg-blue-50",
            iconClass:
                "bg-blue-100 text-blue-600",
        },

        "order:ready-pickup": {
            icon: "🛍",
            title: "Ready for Pickup",
            className:
                "border-amber-200 bg-amber-50",
            iconClass:
                "bg-amber-100 text-amber-600",
        },

    } as const;


    if (!type) {
        return null;
    }


    const current =
        config[type];


    return (

        <div className="fixed z-[9999] w-[90%] max-w-md top-6 left-1/2 -translate-x-1/2">

            <div
                className={`
          flex items-center gap-3
          rounded-xl
          border
          px-4 py-3
          shadow-xl
          backdrop-blur-sm
          ${current.className}
        `}
            >

                {/* Icon */}

                <div
                    className={`
            flex h-10 w-10 shrink-0
            items-center justify-center
            rounded-full
            text-lg font-semibold
            ${current.iconClass}
          `}
                >
                    {current.icon}
                </div>


                {/* Content */}

                <div className="min-w-0 flex-1">

                    <p className="text-sm font-semibold text-gray-800">
                        {current.title}
                    </p>

                    <p className="mt-0.5 text-xs text-gray-600">
                        {message}
                    </p>

                </div>


                {/* Close */}

                <button
                    type="button"
                    onClick={onClose}
                    className="
            flex h-7 w-7 shrink-0
            items-center justify-center
            rounded-full
            text-gray-400
            transition
            hover:bg-white
            hover:text-gray-700
          "
                >
                    ×
                </button>

            </div>

        </div>
    );
}