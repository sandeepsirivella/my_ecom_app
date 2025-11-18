// utils/app.js

import axios from 'axios';

export const APP_NAME = "Ecommerce App";
export const formatPrice = (price) => `₹${price}`;

export const api = axios.create({
  baseURL: 'http://3.80.167.113:5000/api',
});

