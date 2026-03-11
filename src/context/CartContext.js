import React, { createContext, useContext, useReducer, useEffect } from 'react';

// Define action types
const ADD_TO_CART = 'ADD_TO_CART';
const REMOVE_FROM_CART = 'REMOVE_FROM_CART';
const UPDATE_QUANTITY = 'UPDATE_QUANTITY';
const CLEAR_CART = 'CLEAR_CART';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case ADD_TO_CART:
      const existingItemIndex = state.items.findIndex(
        (item) => item.product._id === action.payload.product._id && 
                  JSON.stringify(item.variant) === JSON.stringify(action.payload.variant)
      );

      if (existingItemIndex >= 0) {
        // Update quantity if item already exists with same variant
        const updatedItems = [...state.items];
        updatedItems[existingItemIndex].quantity += action.payload.quantity;
        return { ...state, items: updatedItems };
      } else {
        // Add new item
        return { ...state, items: [...state.items, action.payload] };
      }

    case REMOVE_FROM_CART:
      // Remove via specific item index to handle identical products with different variants
      return {
        ...state,
        items: state.items.filter((_, index) => index !== action.payload.index),
      };

    case UPDATE_QUANTITY:
      const newItems = [...state.items];
      if (action.payload.quantity <= 0) {
          // If quantity is 0 or less, remove it
          newItems.splice(action.payload.index, 1);
      } else {
        newItems[action.payload.index].quantity = action.payload.quantity;
      }
      return { ...state, items: newItems };

    case CLEAR_CART:
      return { ...state, items: [] };

    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  // Initialize state from localStorage if available
  const initialState = {
    items: localStorage.getItem('cartItems') 
           ? JSON.parse(localStorage.getItem('cartItems')) 
           : [],
  };

  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Sync state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(state.items));
  }, [state.items]);

  // Action creators
  const addToCart = (product, variant, quantity) => {
    dispatch({ type: ADD_TO_CART, payload: { product, variant, quantity } });
  };

  const removeFromCart = (index) => {
    dispatch({ type: REMOVE_FROM_CART, payload: { index } });
  };

  const updateQuantity = (index, quantity) => {
    dispatch({ type: UPDATE_QUANTITY, payload: { index, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: CLEAR_CART });
  };

  // Helper selectors
  const cartTotalItems = state.items.reduce((total, item) => total + item.quantity, 0);
  
  const cartTotalPrice = state.items.reduce((total, item) => {
    const baseP = item.product.salePrice || item.product.basePrice || item.product.price || 0;
    const price = item.variant?.priceAdjustment ? baseP + item.variant.priceAdjustment : baseP;
    return total + (price * item.quantity);
  }, 0);

  return (
    <CartContext.Provider value={{ 
        cart: state.items, 
        addToCart, 
        removeFromCart, 
        updateQuantity, 
        clearCart,
        cartTotalItems,
        cartTotalPrice
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
