
import { createSlice } from "@reduxjs/toolkit";

// Load cart data from localStorage
const loadCart = () => {
    try {
        const savedCart = localStorage.getItem("cartItems");
        return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
        console.error("Error loading cart:", error);
        return [];
    }
};

// Calculate cart totals
const calculateTotals = (cartItems) => {
    return cartItems.reduce(
        (totals, item) => {
            totals.totalQuantity += item.quantity;
            totals.totalPrice += item.price * item.quantity;
            return totals;
        },
        { totalQuantity: 0, totalPrice: 0 }
    );
};

const initialCartItems = loadCart();

const initialState = {
    cartItems: initialCartItems,
    ...calculateTotals(initialCartItems),
};

const cartSlice = createSlice({
    name: "cart",
    initialState,

    reducers: {
        // Add product to cart
        addItem: (state, action) => {
            const newItem = action.payload;

            const existingItem = state.cartItems.find(
                (item) => item.id === newItem.id
            );

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                state.cartItems.push({
                    ...newItem,
                    quantity: 1,
                });
            }

            // Update totals
            state.totalQuantity += 1;
            state.totalPrice += Number(newItem.price);

            // Save cart
            localStorage.setItem(
                "cartItems",
                JSON.stringify(state.cartItems)
            );
        },

        // Remove product completely
        removeItem: (state, action) => {
            const id = action.payload;

            state.cartItems = state.cartItems.filter(
                (item) => item.id !== id
            );

            const totals = calculateTotals(state.cartItems);

            state.totalQuantity = totals.totalQuantity;
            state.totalPrice = totals.totalPrice;

            localStorage.setItem(
                "cartItems",
                JSON.stringify(state.cartItems)
            );
        },

        // Increase product quantity
        increaseQuantity: (state, action) => {
            const item = state.cartItems.find(
                (item) => item.id === action.payload
            );

            if (item) {
                item.quantity += 1;
                state.totalQuantity += 1;
                state.totalPrice += Number(item.price);
            }

            localStorage.setItem(
                "cartItems",
                JSON.stringify(state.cartItems)
            );
        },

        // Decrease product quantity
        decreaseQuantity: (state, action) => {
            const item = state.cartItems.find(
                (item) => item.id === action.payload
            );

            if (item && item.quantity > 1) {
                item.quantity -= 1;
                state.totalQuantity -= 1;
                state.totalPrice -= Number(item.price);
            }

            localStorage.setItem(
                "cartItems",
                JSON.stringify(state.cartItems)
            );
        },

        // Clear entire cart
        clearCart: (state) => {
            state.cartItems = [];
            state.totalQuantity = 0;
            state.totalPrice = 0;

            localStorage.removeItem("cartItems");
        },
    },
});

export const {
    addItem,
    removeItem,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
