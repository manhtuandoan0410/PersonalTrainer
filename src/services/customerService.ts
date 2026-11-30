import type { CustomerFormData } from "../components/customers/CustomerForm";

const CUSTOMER_BASE_URL = 'https://customer-rest-service-frontend-personaltrainer.2.rahtiapp.fi/api/customers'

// GET all customers (HAL JSON: customers are under _embedded.customers)
export const getCustomers = async () => {
    const response = await fetch(CUSTOMER_BASE_URL);

    if (!response.ok) {
        throw new Error('Failed to fetch the list');
    }

    return response.json();
};

// POST a new customer; the API returns 201 on success
export const addCustomer = async (customer: CustomerFormData) => {
    const response = await fetch(CUSTOMER_BASE_URL, {
        method: 'POST',
        headers: {
            'Content-type': 'application/json',
        },
        body: JSON.stringify(customer),
    });

    if(!response.ok) {
        throw new Error('Failed to add new customer');
    }
};

// PUT to the customer's own URL (_links.self.href) to replace its data
export const updateCustomer = async (
        url: string,
        customer: CustomerFormData
    ) => {

    const response = await fetch(url, {
        method: 'PUT',
        headers: {
            'Content-type': 'application/json',
        },
        body: JSON.stringify(customer),
    });

    if(!response.ok) {
        throw new Error('Failed to update customer information');
    }
};

// DELETE the customer at its own URL (_links.self.href)
export const deleteCustomer = async (url: string) => {
    const response = await fetch(url, {
        method: 'DELETE',
        });

        if(!response.ok) {
            throw new Error('Failed to delete customer');
        }
};

//export const getCustomerById = async (url: string)