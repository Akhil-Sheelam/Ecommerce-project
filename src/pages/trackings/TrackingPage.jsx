
import axios from 'axios';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { Header } from '../../components/Header.jsx';
import './TrackingPage.css';

export function TrackingPage({ cart }) {
    const { orderId, productId } = useParams();

    const [order, setOrder] = useState(null);

    useEffect(() => {
        if (!orderId) return;

        axios.get(`/api/orders/${orderId}?expand=products`)
            .then((response) => {
                const matchingOrder = Array.isArray(response.data)
                    ? response.data.find((item) => item.id === orderId)
                    : response.data;

                setOrder(matchingOrder || null);
            })
            .catch((error) => {
                console.error('Error fetching order:', error);
            });
    }, [orderId]);

    if (!order) {
        return (
            <>
                <Header cart={cart} />
                <div>Loading tracking information...</div>
            </>
        );
    }

    const orderProduct = order.products.find((item) => {
        return item.productId === productId;
    });

    if (!orderProduct) {
        return <div>Product not found.</div>;
    }

    const totalDeliveryTimeMs =
        orderProduct.estimatedDeliveryTimeMs - order.orderTimeMs;

    const timePassedMs =
        dayjs().valueOf() - order.orderTimeMs;

    const deliveryPercent = totalDeliveryTimeMs > 0
        ? Math.max(0, Math.min(
            (timePassedMs / totalDeliveryTimeMs) * 100,
            100
        ))
        : 100;

    const isPreparing = deliveryPercent < 33;
    const isShipped = deliveryPercent >= 33 && deliveryPercent < 100;
    const isDelivered = deliveryPercent >= 100;

    const deliveryDate = dayjs(
        orderProduct.estimatedDeliveryTimeMs
    ).format('dddd, MMMM D');

    return (
        <>
            <Header cart={cart} />

            <title>Tracking</title>

            <div className="tracking-page">
                <div className="order-tracking">

                    <a className="back-to-orders-link link-primary" href="/orders">
                        View all orders
                    </a>

                    <div className="delivery-date">
                        {isDelivered
                            ? 'Delivered'
                            : `Arriving on ${deliveryDate}`}
                    </div>

                    <div className="product-info">
                        {orderProduct.product.name}
                    </div>

                    <div className="product-info">
                        Quantity: {orderProduct.quantity}
                    </div>

                    <img
                        className="product-image"
                        src={orderProduct.product.image}
                    />

                    <div className="progress-labels-container">
                        <div className={`progress-label ${isPreparing ? 'current-status' : ''}`}>
                            Preparing
                        </div>

                        <div className={`progress-label ${isShipped ? 'current-status' : ''}`}>
                            Shipped
                        </div>

                        <div className={`progress-label ${isDelivered ? 'current-status' : ''}`}>
                            Delivered
                        </div>
                    </div>

                    <div className="progress-bar-container">
                        <div
                            className="progress-bar"
                            style={{
                                width: `${deliveryPercent}%`
                            }}
                        ></div>
                    </div>

                </div>
            </div>
        </>
    );
}
