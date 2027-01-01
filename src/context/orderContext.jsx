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
    case "ORDER_PLACED": {
      return [...state, action.payload];
    }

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

    default:
      return state;
  }
};

export const OrderProvider = ({ children }) => {
  const [orders, ordersDispatch] = useReducer(orderReducer, [], getInitial);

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
