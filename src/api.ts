import type {
  CustomerData,
  CustomerFormValues,
  TrainingFormValues,
} from "./types";

const API_URL = import.meta.env.VITE_API_URL;
const JSON_HEADERS = { "Content-Type": "application/json" };

async function request(url: string, options?: RequestInit) {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`Request failed (${response.status}): ${url}`);
  }
  return response;
}

// The customer id is the last part of the self link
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

export function deleteCustomer(customerId: string) {
  return request(`${API_URL}/api/customers/${customerId}`, {
    method: "DELETE",
  });
}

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