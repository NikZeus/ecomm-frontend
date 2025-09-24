import orders from '../data/orders.json';

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const getOrders = async () => {
    await delay(500);
    return orders;
};

export const getOrdersByUserId = async (userId) => {
    await delay(500);
    return orders.filter(o => o.userId === userId);
};

export const updateOrderStatus = async (orderId, status) => {
    await delay(500);
    console.log(`Order ${orderId} status updated to ${status}`);
    // In a real app, this would update the data source
    return { success: true, orderId, status };
};