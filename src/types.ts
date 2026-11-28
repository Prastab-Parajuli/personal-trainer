// Fields the user fills in when adding or editing a customer
export type CustomerFormValues = {
  firstname: string;
  lastname: string;
  streetaddress: string;
  postcode: string;
  city: string;
  email: string;
  phone: string;
};

// Customer as returned by the REST API.
// The /customers endpoint gives links (_links), while the
// /gettrainings endpoint gives an id for the embedded customer.
export type CustomerData = CustomerFormValues & {
  id?: number;
  _links?: {
    self: { href: string };
    customer: { href: string };
    trainings: { href: string };
  };
};

// Fields the user fills in when adding a training
export type TrainingFormValues = {
  date: string; // ISO-8601 string, as the API requires
  activity: string;
  duration: number; // minutes
};

// Training as returned by /gettrainings (includes the customer)
export type TrainingData = TrainingFormValues & {
  id: number;
  customer: CustomerData | null;
};