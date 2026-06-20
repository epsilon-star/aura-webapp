import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product } from '../data/products';
import { FA_PRODUCTS } from '../data/faProducts';
import { UserProfile, Order } from '../types';

export interface CartItem {
  id: string; // unique id: productId-size-grind
  product: Product;
  size: string;
  grind: string;
  price: number;
  quantity: number;
}

export interface ToastMessage {
  id: string;
  message: string;
  submessage?: string;
  type: 'success' | 'info' | 'error';
}

interface AppContextType {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  resetToDefaultProducts: () => void;
  
  cart: CartItem[];
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: Product, size: string, grind: string, unitPrice: number, quantity: number) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, change: number) => void;
  clearCart: () => void;
  
  currentPage: string;
  activeProductId: string | null;
  navigateTo: (page: string, productId?: string | null) => void;

  toasts: ToastMessage[];
  addToast: (message: string, type?: 'success' | 'info' | 'error', submessage?: string) => void;
  removeToast: (id: string) => void;

  userProfile: UserProfile;
  updateUserProfile: (profile: Partial<UserProfile>) => void;
  orders: Order[];
  createOrder: (order: Omit<Order, 'id' | 'date'>) => Order;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation State
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [activeProductId, setActiveProductId] = useState<string | null>(null);

  // Dynamic Products List managed by CMS
  const [products, setProducts] = useState<Product[]>([]);

  // Cart State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // Toast System State
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // User Profile
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: 'مبین براتیان',
    email: 'baratianmobin13@gmail.com',
    phone: '۰۹۱۲۳۴۵۶۷۸۹',
    address: 'تهران، خیابان ولیعصر، بالاتر از میدان ونک، بن‌بست آفتاب، پلاک ۱۲، واحد ۴',
    balance: 750000, // 750,000 Tomans
    loyaltyPoints: 340,
    sensoryPreference: 'medium',
    brewMethod: 'اسپرسوساز خونگی'
  });

  // Orders List
  const [orders, setOrders] = useState<Order[]>([]);

  // Toast Helpers Implementation
  const addToast = (message: string, type: 'success' | 'info' | 'error' = 'success', submessage?: string) => {
    const id = String(Math.floor(Math.random() * 1000000));
    setToasts((prev) => [...prev, { id, message, type, submessage }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Load products, profile, and orders on initiation
  useEffect(() => {
    try {
      const savedProducts = localStorage.getItem('specialty_coffee_products');
      if (savedProducts) {
        setProducts(JSON.parse(savedProducts));
      } else {
        setProducts(FA_PRODUCTS);
        localStorage.setItem('specialty_coffee_products', JSON.stringify(FA_PRODUCTS));
      }

      const savedProfile = localStorage.getItem('specialty_coffee_user_profile');
      if (savedProfile) {
        setUserProfile(JSON.parse(savedProfile));
      }

      const savedOrders = localStorage.getItem('specialty_coffee_orders');
      if (savedOrders) {
        setOrders(JSON.parse(savedOrders));
      } else {
        // Initial simulated past order in Persian
        const initialOrder: Order = {
          id: 'AURA-۱۰۸۴',
          date: '۱۴۰۵/۰۳/۱۵',
          items: [
            {
              productId: 'monolith-espresso',
              productName: 'قهوه ترکیبی اسپرسو مونولیت',
              size: '۲۵۰ گرم',
              grind: 'آسیاب اسپرسو خانه',
              price: 19.50,
              quantity: 1
            }
          ],
          total: 19.50,
          paymentMethod: 'card',
          status: 'delivered',
          shippingAddress: 'تهران، خیابان ولیعصر، بالاتر از میدان ونک، بن‌بست آفتاب، پلاک ۱۲، واحد ۴'
        };
        setOrders([initialOrder]);
        localStorage.setItem('specialty_coffee_orders', JSON.stringify([initialOrder]));
      }
    } catch (e) {
      console.error('Error initializing state from localStorage', e);
    }
  }, []);

  // Save changes to localStorage on state changes
  useEffect(() => {
    if (products.length > 0) {
      localStorage.setItem('specialty_coffee_products', JSON.stringify(products));
    }
  }, [products]);

  useEffect(() => {
    localStorage.setItem('specialty_coffee_user_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('specialty_coffee_orders', JSON.stringify(orders));
  }, [orders]);

  // Page URL Hash Sync
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#product/')) {
        const prodId = hash.replace('#product/', '');
        setCurrentPage('product');
        setActiveProductId(prodId);
      } else if (hash) {
        const pageRoute = hash.replace('#', '');
        setCurrentPage(pageRoute);
        setActiveProductId(null);
      } else {
        setCurrentPage('home');
        setActiveProductId(null);
      }
    };

    // Load initial hash
    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Sync Cart state from localStorage on load
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('specialty_coffee_cart');
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
    } catch (e) {
      console.error('Error loading cart from localStorage', e);
    }
  }, []);

  // Sync Cart state to localStorage on update
  useEffect(() => {
    try {
      localStorage.setItem('specialty_coffee_cart', JSON.stringify(cart));
    } catch (e) {
      console.error('Error saving cart to localStorage', e);
    }
  }, [cart]);

  // Handle active page visual scroll to top reset
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage, activeProductId]);

  // CMS functions
  const addProduct = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
    addToast('محصول جدید ثبت شد', 'success', `قهوه ${newProduct.name} آماده سفارش است.`);
  };

  const updateProduct = (updated: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    addToast('جزئیات محصول بروزرسانی شد', 'success', `اطلاعات قهوه ${updated.name} تصحیح گردید.`);
  };

  const deleteProduct = (productId: string) => {
    const p = products.find((x) => x.id === productId);
    setProducts((prev) => prev.filter((item) => item.id !== productId));
    if (p) {
      addToast('محصول حذف شد', 'info', `محصول ${p.name} از لیست فروشگاه خارج شد.`);
    }
  };

  const resetToDefaultProducts = () => {
    setProducts(FA_PRODUCTS);
    localStorage.setItem('specialty_coffee_products', JSON.stringify(FA_PRODUCTS));
    addToast('کاتالوگ بازنشانی شد', 'info', 'تمامی محصولات پیش‌فرض بازیابی شدند.');
  };

  // User Profile controls
  const updateUserProfile = (updated: Partial<UserProfile>) => {
    setUserProfile((prev) => ({ ...prev, ...updated }));
    addToast('پروفایل بروزرسانی شد', 'success', 'تغییرات شما با موفقیت ذخیره شدند.');
  };

  const createOrder = (newOrderData: Omit<Order, 'id' | 'date'>): Order => {
    const dateObj = new Date();
    // Simple Persian string representation for solar year reference
    const prDate = '۱۴۰۵/' + String(dateObj.getMonth() + 1).padStart(2, '۰') + '/' + String(dateObj.getDate()).padStart(2, '۰');
    const orderId = 'AURA-' + Math.floor(1000 + Math.random() * 9000);
    
    const formattedOrder: Order = {
      ...newOrderData,
      id: orderId,
      date: prDate,
    };

    setOrders((prev) => [formattedOrder, ...prev]);

    // Also deduct wallet balance if they bought via wallet
    if (newOrderData.paymentMethod === 'wallet') {
      const orderTomanTotal = Math.round(newOrderData.total * 10) * 10000;
      setUserProfile((prev) => ({
        ...prev,
        balance: Math.max(0, prev.balance - orderTomanTotal),
        loyaltyPoints: prev.loyaltyPoints + Math.floor(newOrderData.total * 3)
      }));
    } else {
      // payment card increases loyalty points too
      setUserProfile((prev) => ({
        ...prev,
        loyaltyPoints: prev.loyaltyPoints + Math.floor(newOrderData.total * 3)
      }));
    }

    addToast('سفارش شما با موفقیت ثبت شد', 'success', `شناسه سفارش: ${orderId}`);
    return formattedOrder;
  };

  // Navigation Trigger
  const navigateTo = (page: string, productId: string | null = null) => {
    setCurrentPage(page);
    setActiveProductId(productId);
    
    // Update hash
    if (page === 'product' && productId) {
      window.location.hash = `product/${productId}`;
    } else if (page === 'home') {
      window.location.hash = '';
    } else {
      window.location.hash = page;
    }
  };

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const addToCart = (product: Product, size: string, grind: string, unitPrice: number, quantity: number) => {
    const itemUniqueId = `${product.id}-${size}-${grind}`;
    
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex((item) => item.id === itemUniqueId);
      
      if (existingItemIndex > -1) {
        const updatedCart = [...prevCart];
        updatedCart[existingItemIndex] = {
          ...updatedCart[existingItemIndex],
          quantity: updatedCart[existingItemIndex].quantity + quantity
        };
        return updatedCart;
      } else {
        return [
          ...prevCart,
          {
            id: itemUniqueId,
            product,
            size,
            grind,
            price: unitPrice,
            quantity
          }
        ];
      }
    });

    addToast(
      'به لیست دم‌آوری اضافه شد', 
      'success', 
      `${quantity}x ${product.name} (${size} · ${grind})`
    );
    // Auto pull-open the cart drawer for instant luxurious feedback
    setTimeout(() => {
      openCart();
    }, 300);
  };

  const removeFromCart = (cartItemId: string) => {
    const itemToRemove = cart.find(c => c.id === cartItemId);
    setCart((prevCart) => prevCart.filter((item) => item.id !== cartItemId));
    if (itemToRemove) {
      addToast('از لیست حذف شد', 'info', `${itemToRemove.product.name}`);
    }
  };

  const updateQuantity = (cartItemId: string, change: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.id === cartItemId) {
            const nextQty = item.quantity + change;
            return { ...item, quantity: Math.max(1, nextQty) };
          }
          return item;
        });
    });
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <AppContext.Provider
      value={{
        products,
        setProducts,
        addProduct,
        updateProduct,
        deleteProduct,
        resetToDefaultProducts,

        cart,
        isCartOpen,
        openCart,
        closeCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        
        currentPage,
        activeProductId,
        navigateTo,

        toasts,
        addToast,
        removeToast,

        userProfile,
        updateUserProfile,
        orders,
        createOrder
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

