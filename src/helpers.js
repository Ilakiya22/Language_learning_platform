export const capitalize = (text) => text ? text.charAt(0).toUpperCase() + text.slice(1) : "";

export const formatProgress = (value) => `${Math.min(Math.max(value || 0, 0), 100)}%`;

export const isEmpty = (obj) => !obj || Object.keys(obj).length === 0;

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const generateId = () => Math.random().toString(36).substr(2, 9);

export const isValidEmail = (email) => /\S+@\S+\.\S+/.test(email);

export const isValidPassword = (password) => password && password.length >= 6;
