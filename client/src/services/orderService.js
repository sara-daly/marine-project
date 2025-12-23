import API from "./api";


export const createOrder = async (orderData) => {
  const response = await API.post("/order/create", orderData);
  return response.data;
};


export const acceptOrderByArtisan = async (orderID) => {
  const response = await API.put("/order/accept-order-by-artisan", { orderID });
  return response.data;
};


export const rejectOrderByArtisan = async (orderID) => {
  const response = await API.put("/order/reject-order-by-artisan", { orderID });
  return response.data;
};

export const verifyDoneByUser = async (orderID) => {
  const response = await API.put("/order/verify-done-by-user", { orderID });
  return response.data;
};


export const getOrdersForUser = async (userID) => {
  const response = await API.get(`/order/get-orders-for-user/${userID}`);
  return response.data;
};

export const getOrdersForArtisan = async (artisanID) => {
  const response = await API.get(`/order/get-orders-for-artisan/${artisanID}`);
  return response.data;
};

export const getPendingOrdersForArtisan = async (artisanID) => {
  const response = await API.get(`/order/get-pending-orders-for-artisan/${artisanID}`);
  return response.data;
};

