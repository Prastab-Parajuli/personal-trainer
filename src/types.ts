export type CustomerData = {
  id?: number;
  firstname: string;
  lastname: string;
  streetaddress: string;
  postcode: string;
  city: string;
  email: string;
  phone: string;
  _links?: {
    self: { href: string };
    customer: { href: string };
    trainings: { href: string };
  };
};

export type TrainingData = {
  id: number;
  date: string;
  duration: number;
  activity: string;
  customer: CustomerData | null;
};