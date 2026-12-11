import { HomePage } from './pages//home/HomePage'
import { CheckoutPage } from './pages/checkout/CheckoutPage';
import { OrderPage } from './pages/orders/OrdersPage';
import { TrackingPage } from './pages/trackings/TrackingPage';
import { Routes, Route } from 'react-router'
import { useEffect , useState } from 'react';
import axios from 'axios';
import './App.css'

axios.defaults.baseURL = import.meta.env.VITE_API_URL || '';

function App() {
  const [cart, setCart] = useState([]);

  const loadCart = async () => {
      const response = await axios.get('/api/cart-items?expand=product')
      setCart(response.data);
  }

  useEffect(() =>{
    loadCart();

  }, [])
    

  return (
    <Routes>
      <Route index element={<HomePage cart={cart} loadCart={loadCart} />} />
      <Route path="checkout" element={<CheckoutPage cart={cart} loadCart={loadCart}/>} />
      <Route path="orders" element={<OrderPage cart={cart} loadCart ={loadCart}/>} />

      <Route
        path="tracking/:orderId/:productId"
        element={<TrackingPage cart={cart} />}
      />

    </Routes>

  )
}

export default App
