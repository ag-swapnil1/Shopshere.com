/* eslint-disable react-refresh/only-export-components */

import {
    createContext,
    useContext,
    useEffect,
    useReducer
} from "react";

const wishlistContext = createContext(null);

const getInitial = () => {
    const wishlist = localStorage.getItem("wishlistProduct");

    if (!wishlist) return [];

    try {
        const parsed = JSON.parse(wishlist);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
};

const wishlistReducer = (state, action) => {
    switch (action.type) {

        case "ADD_WISHLIST": {
            const existingProduct = state.find(
                item => item.id === action.payload.id
            );

            return existingProduct
                ? state
                : [...state, action.payload];
        }

        case "REMOVE_WISHLIST": {
            return state.filter(
                item => item.id !== action.payload
            );
        }

        case "CLEAR_WISHLIST": {
            return [];
        }

        default:
            return state;
    }
};

export const WishlistProvider = ({ children }) => {

    const [wishlist, wishlistDispatch] = useReducer(
        wishlistReducer,
        [],
        getInitial
    );

    useEffect(() => {
        localStorage.setItem(
            "wishlistProduct",
            JSON.stringify(wishlist)
        );
    }, [wishlist]);

    return (
        <wishlistContext.Provider
            value={{ wishlist, wishlistDispatch }}
        >
            {children}
        </wishlistContext.Provider>
    );
};

export const useWishlist = () => {
    const context = useContext(wishlistContext);

    if (!context) {
        throw new Error(
            "useWishlist must be used inside WishlistProvider"
        );
    }

    return context;
};
