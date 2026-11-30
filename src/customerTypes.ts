export interface Link {
  href: string;
}

export interface CustomerLinks {
  self: Link;
  customer: Link;
  trainings: Link;
}

export interface Customer {
  firstname: string;
  lastname: string;
  streetaddress: string;
  postcode: string;
  city: string;
  email: string;
  phone: string;
  _links: CustomerLinks;
}

export interface CustomerResponse {
  _embedded: {
    customers: Customer[];
  };
}

