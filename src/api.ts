async function getJson(path: string) {
  const response = await fetch(import.meta.env.VITE_API_URL + path);
  if (!response.ok) {
    throw new Error(`Error when fetching ${path} (${response.status})`);
  }
  return response.json();
}

export function getCustomers() {
  return getJson("/api/customers");
}

// Trainings with the customer object included
export function getTrainings() {
  return getJson("/api/gettrainings");
}