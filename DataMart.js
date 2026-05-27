const orders = [
    { id: 1, status: "Delivered", price: 100, tax: 10 },
    { id: 2, status: "Cancelled", price: 200, tax: 20 },
    { id: 3, status: "Delivered", price: 300, tax: 30 }
];

function calculateTotalRevenueLegacy(orderList) {
    const calculateTotalRevenue = orderList => orderList.filter(order => order.status === "Delivered")
                                                    .map(order => order.price + order.tax)
                                                    .reduce((totalRevenue, finalPrices) => totalRevenue + finalPrices, 0);
    console.log('Tổng tiền các đơn hàng: ' + calculateTotalRevenue(orderList));
}
calculateTotalRevenueLegacy(orders);