export type Agency = {
  name: string;
  email: string;
  phone: string;
  address: string;
  website: string;
};

export type Client = {
  name: string;
  email: string;
  phone: string;
  address: string;
  nic_number: string;
};

export type InvoiceMeta = {
  number: string;
  date: string;
  due: string;
  currency: string;
};

export type Vehicle = {
  make: string;
  model: string;
  year: string;
  registration_number: string;
  chassis_number: string;
  engine_number: string;
  fuel_type: string;
  mileage: number;
  color: string;
  selling_price: number;
  lease_amount: number;
};
