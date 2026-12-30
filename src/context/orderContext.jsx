import { createContext, useContext, useEffect, useReducer } from "react";

const OrderContext = createContext();

const getInitial = () => {
  const orders = localStorage.getItem("orderedProduct");

  if (!orders) return [];

  try {
    const parsedOrders = JSON.parse(orders);
    return Array.isArray(parsedOrders) ? parsedOrders : [];
  } catch {
    return [];
  }
};

const orderReducer = (state, action) => {
  switch (action.type) {
    // PLACE NEW ORDER
    case "ORDER_PLACED": {
      return [...state, action.payload];
    }

    // CANCEL ORDER
    case "CANCEL_ORDER": {
      return state.map((order) =>
        order.id === action.payload.id
          ? {
              ...order,
              status: "cancelled",
              cancelledAt: new Date().toISOString(),
            }
          : order,
      );
    }

    // // UPDATE ORDER STATUS
    // case "UPDATE_ORDER_STATUS": {
    //   return state.map((order) =>
    //     order.id === action.payload.id
    //       ? {
    //           ...order,
    //           status: action.payload.status,
    //         }
    //       : order
    //   );
    // }

    // // UPDATE PAYMENT STATUS
    // case "UPDATE_PAYMENT_STATUS": {
    //   return state.map((order) =>
    //     order.id === action.payload.id
    //       ? {
    //           ...order,
    //           payment: {
    //             ...order.payment,
    //             status: action.payload.status,
    //           },
    //         }
    //       : order
    //   );
    // }

    default:
      return state;
  }
};

export const OrderProvider = ({ children }) => {
  const [orders, ordersDispatch] = useReducer(orderReducer, [], getInitial);

  // SAVE ORDERS TO LOCAL STORAGE
  useEffect(() => {
    localStorage.setItem("orderedProduct", JSON.stringify(orders));
  }, [orders]);

  return (
    <OrderContext.Provider
      value={{
        orders,
        ordersDispatch,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrder = () => {
  const context = useContext(OrderContext);

  if (!context) {
    throw new Error("useOrder must be used inside OrderProvider");
  }

  return context;
};
