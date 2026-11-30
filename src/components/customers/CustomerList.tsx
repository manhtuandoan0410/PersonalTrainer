import type { Customer, CustomerResponse } from "../../customerTypes";
import CustomerTable from "./CustomerTable";
import { getCustomers } from "../../services/customerService";
import { useEffect, useState } from "react";
import ErrorMessage from "../common/ErrorMessage";

type Props = {
  onEdit: (customer: Customer) => void;
  refreshKey: number;
};

function CustomerList({ onEdit, refreshKey }: Props) {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [error, setError] = useState("");

  // Reload whenever refreshKey changes (after add/edit/delete)
  useEffect(() => {
    getCustomers()
      .then((data: CustomerResponse) =>
        setCustomers(data._embedded.customers)
      )
      .catch((err: Error) => {
        setError(err.message);
      });
  }, [refreshKey]);

  if (error) {
    return <ErrorMessage message={error} />;
  }

  return (
    <CustomerTable
      customers={customers}
      onEdit={onEdit}
    />
  );
}

export default CustomerList;