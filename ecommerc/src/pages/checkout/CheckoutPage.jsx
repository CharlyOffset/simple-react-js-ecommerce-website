import axios from "axios";
import { useState, useEffect } from "react";
import "./CheckoutPage.css";
import "./Checkout-header.css";
import Header from "../../components/Header";
import { formatMoney } from "../../utils/money";
import { OrderSummary } from "./OrderSummary";
import { PaymentSummary } from "./PaymentSummary";

const CheckoutPage = ({ cart, loadCart }) => {
  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState(null);

  useEffect(() => {
    const getDeliveryOption = async() => {
      let response = await axios.get("/api/delivery-options?expand=estimatedDeliveryTime")
      setDeliveryOptions(response.data);
    }
    getDeliveryOption();

    const getPayment = async() => {
      let response = await axios.get("/api/payment-summary")
      setPaymentSummary(response.data);
    }
    getPayment();
  }, [cart]);
  return (
    <div>
      <title>Checkout</title>

      <Header cart={cart} />

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <OrderSummary cart={cart} deliveryOptions={deliveryOptions} loadCart={loadCart}/>

          <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart}/>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
