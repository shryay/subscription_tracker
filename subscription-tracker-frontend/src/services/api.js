import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

export const fetchDashboardMetrics = async () => {
    const response = await axios.get(`${API_BASE_URL}/dashboard`);
    return response.data;
};

export const fetchSubscriptions = async (sort, keyword) => {
    let url = `${API_BASE_URL}/subscriptions`;
    const params = new URLSearchParams();
    if (sort) params.append('sort', sort);
    if (keyword) params.append('keyword', keyword);
    if (params.toString()) url += `?${params.toString()}`;
    const response = await axios.get(url);
    return response.data;
};

export const createSubscription = async (subscriptionData) => {
    const response = await axios.post(`${API_BASE_URL}/subscriptions`, subscriptionData);
    return response.data;
};

export const toggleSubscriptionStatus = async (id) => {
    const response = await axios.patch(`${API_BASE_URL}/subscriptions/${id}`);
    return response.data;
};
