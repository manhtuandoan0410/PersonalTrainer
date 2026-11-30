import { Alert, Button, Typography } from "@mui/material";
import { useState } from "react";

import {
  addCustomer,
  deleteCustomer,
  updateCustomer,
} from "../services/customerService";

import CustomerList from "../components/customers/CustomerList";
import CustomerDialogue from "../components/customers/CustomerDialogue";
import ConfirmDialogue from "../components/common/ConfirmDialogue";

import type { Customer } from "../customerTypes";
import type { CustomerFormData } from "../components/customers/CustomerForm";
import Box from "@mui/material/Box";

export default function CustomerPage() {
  const [open, setOpen] = useState(false);
  // Bumping refreshKey makes CustomerList reload after add/edit/delete
  const [refreshKey, setRefreshKey] = useState(0);
  const [error, setError] = useState("");
  const [customerToDelete, setCustomerToDelete] = useState<Customer | null>(
    null,
  );

  // null = "add" mode, a customer = "edit" mode
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(
    null,
  );

  const handleAddCustomer = () => {
    setSelectedCustomer(null);
    setOpen(true);
  };

  const handleEdit = (customer: Customer) => {
    setSelectedCustomer(customer);
    setOpen(true);
  };

  // Update when editing, otherwise create; keep the dialog open if the API fails
  const handleSaveCustomer = async (customerData: CustomerFormData) => {
    try {
      if (selectedCustomer) {
        await updateCustomer(selectedCustomer._links.self.href, customerData);
      } else {
        await addCustomer(customerData);
      }
      setError("");
      setOpen(false);
      setRefreshKey((key) => key + 1);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  // Delete only runs after the user confirms in the dialog
  const handleDeleteCustomer = (customer: Customer) => {
    setCustomerToDelete(customer);
  };

  const confirmDeleteCustomer = async () => {
    if (!customerToDelete) return;
    try {
      // The delete endpoint is the customer's own self link
      await deleteCustomer(customerToDelete._links.self.href);
      setError("");
      setOpen(false);
      setRefreshKey((key) => key + 1);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setCustomerToDelete(null);
    }
  };

  return (
    <>
      <Typography variant="h4" gutterBottom>
        Customers
      </Typography>

      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          mb: 2,
          width: "100%",
        }}
      >
        <Button variant="contained" onClick={handleAddCustomer}>
          Add New Customer
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <CustomerList onEdit={handleEdit} refreshKey={refreshKey} />

      <CustomerDialogue
        open={open}
        customer={selectedCustomer}
        onClose={() => setOpen(false)}
        onSave={handleSaveCustomer}
        onDelete={handleDeleteCustomer}
      />

      <ConfirmDialogue
        open={customerToDelete !== null}
        title="Delete customer"
        message={`Are you sure you want to delete ${customerToDelete?.firstname ?? ""} ${customerToDelete?.lastname ?? ""}?`}
        onConfirm={confirmDeleteCustomer}
        onCancel={() => setCustomerToDelete(null)}
      />
    </>
  );
}
