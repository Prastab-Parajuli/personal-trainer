import type {
  CustomerData,
  CustomerFormValues,
  TrainingFormValues,
} from "./types";

// Base URL comes from the .env file so it is easy to change
const API_URL = import.meta.env.VITE_API_URL;
const JSON_HEADERS = { "Content-Type": "application/json" };

// Wrapper around fetch that throws an error for failed responses (4xx, 5xx),
// so every caller can handle failures with try/catch
async function request(url: string, options?: RequestInit) {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`Request failed (${response.status}): ${url}`);
  }
  return response;
}

// The customer id is the last part of the self link,
// e.g. ".../api/customers/1002" -> "1002"
export function getCustomerId(customer: CustomerData) {
  return customer._links!.self.href.split("/").pop()!;
}

export async function getCustomers() {
  const response = await request(`${API_URL}/api/customers`);
  return response.json();
}

// Trainings with the customer object included
export async function getTrainings() {
  const response = await request(`${API_URL}/api/gettrainings`);
  return response.json();
}

export function addCustomer(customer: CustomerFormValues) {
  return request(`${API_URL}/api/customers`, {
    method: "POST",
    headers: JSON_HEADERS,
    body: JSON.stringify(customer),
  });
}

export function updateCustomer(customerId: string, customer: CustomerFormValues) {
  return request(`${API_URL}/api/customers/${customerId}`, {
    method: "PUT",
    headers: JSON_HEADERS,
    body: JSON.stringify(customer),
  });
}

// Note: the API also deletes all trainings of the deleted customer.
// A successful delete returns 204 (no body), so we do not parse JSON.
export function deleteCustomer(customerId: string) {
  return request(`${API_URL}/api/customers/${customerId}`, {
    method: "DELETE",
  });
}

// The API links a training to a customer with a link to the customer
export function addTraining(customer: CustomerData, training: TrainingFormValues) {
  return request(`${API_URL}/api/trainings`, {
    method: "POST",
    headers: JSON_HEADERS,
    body: JSON.stringify({
      ...training,
      customer: `${API_URL}/api/customers/${getCustomerId(customer)}`,
    }),
  });
}

export function deleteTraining(trainingId: number) {
  return request(`${API_URL}/api/trainings/${trainingId}`, {
    method: "DELETE",
  });
}