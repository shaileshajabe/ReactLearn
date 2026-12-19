import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/customers';

export const getCustomers = async () => {
    try {
        const response = await axios.get(API_BASE_URL);
        return response;
    } catch (error) {
        console.error('Error fetching customers:', error);
        throw error;
    }
};

export const addCustomer = async (customer) => {
    try {
        const response = await axios.post(API_BASE_URL, customer);
        return response;
    } catch (error) {
        console.error('Error adding customer:', error);
        throw error;
    }
}

export const deleteCustomer = async (customerId) => {
    try {
        const response = await axios.delete(`${API_BASE_URL}/${customerId}`);   
        return response;
    } catch (error) {
        console.error('Error deleting customer:', error);
        throw error;
    }
}

export const updateCustomer = async (customerId, updatedCustomer) => {
    try {
        const response = await axios.put(`${API_BASE_URL}/${customerId}`, updatedCustomer);
        return response;
    } catch (error) {
        console.error('Error updating customer:', error);
        throw error;
    }       
}