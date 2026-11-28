export type CustomerFormValues = {
  firstname: string;
  lastname: string;
  streetaddress: string;
  postcode: string;
  city: string;
  email: string;
  phone: string;
};

export type CustomerData = CustomerFormValues & {
  id?: number;
  _links?: {
    self: { href: string };
    customer: { href: string };
    trainings: { href: string };
  };
};

export type TrainingFormValues = {
  date: string;
  activity: string;
  duration: number;
};

export type TrainingData = TrainingFormValues & {
  id: number;
  customer: CustomerData | null;
};