/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useReducer } from "react";

const cartContext = createContext();

const getInitial = () => {
  const cartProduct = localStorage.getItem("cartProduct");

  if(!cartProduct) return []

  try{
    const pro = JSON.parse(cartProduct)
    return pro
  }catch(error){
    console.log(error)
    return []
  }
};

const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD_CART": {
      const existingProduct = state && state.find(
        (item) => item.id === action.payload.id,
      );

      if (existingProduct) {
        return state.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + action.payload.quantity }
            : item,
        );
      }

      return [...state, { ...action.payload, quantity: action.payload.quantity }];
    }

    case "INC_QTY": {
      return state.map((item) =>
        item.id === action.payload.id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );
    }

    case "REMOVE_CART": {
      return state.filter((item) => item.id !== action.payload.id);
    }

    case "DEC_QTY" : {
      return state.map(item => 
        item.id === action.payload.id? {...item, quantity : item.quantity-1}:item
      ).filter(item => item.quantity > 0)
    }

    case "CLEAR_CART":
      return [];

    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, [], getInitial);

  useEffect(() => {
    if (cart) {
      localStorage.setItem("cartProduct", JSON.stringify(cart));
    } else {
      localStorage.removeItem("cartProduct");
    }
  }, [cart]);

  return (
    <cartContext.Provider value={{ cart, dispatch }}>
      {children}
    </cartContext.Provider>
  );
};

export const useCart = () => {
  return useContext(cartContext);
};
