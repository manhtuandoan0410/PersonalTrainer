import { useState } from "react";

import {
  Alert,
  Box,
  Button,
  Stack,
  TextField,
} from "@mui/material";

import type { Customer } from "../../customerTypes";

interface CustomerFormProps {
  customer?: Customer | null;
  onSave: (customer: CustomerFormData) => void;
  onDelete?: (customer: Customer) => void;
  onCancel: () => void;
}

export interface CustomerFormData {
  firstname: string;
  lastname: string;
  streetaddress: string;
  postcode: string;
  city: string;
  email: string;
  phone: string;
}

function CustomerForm({
  customer,
  onSave,
  onDelete,
  onCancel,
}: CustomerFormProps) {
  const [formData, setFormData] =
    useState<CustomerFormData>({
      firstname: customer?.firstname ?? "",
      lastname: customer?.lastname ?? "",
      streetaddress: customer?.streetaddress ?? "",
      postcode: customer?.postcode ?? "",
      city: customer?.city ?? "",
      email: customer?.email ?? "",
      phone: customer?.phone ?? "",
    });

  const [error, setError] = useState("");

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = (): boolean => {
    if (
      !formData.firstname.trim() ||
      !formData.lastname.trim()
    ) {
      setError(
        "First name and last name are required."
      );
      return false;
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email
      )
    ) {
      setError(
        "Please enter a valid email address."
      );
      return false;
    }

    setError("");
    return true;
  };

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    onSave(formData);
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{ mt: 2 }}
    >
      <Stack spacing={2}>
        {error && (
          <Alert severity="error">
            {error}
          </Alert>
        )}

        <TextField
          label="First Name"
          name="firstname"
          value={formData.firstname}
          onChange={handleChange}
          required
        />

        <TextField
          label="Last Name"
          name="lastname"
          value={formData.lastname}
          onChange={handleChange}
          required
        />

        <TextField
          label="Street Address"
          name="streetaddress"
          value={formData.streetaddress}
          onChange={handleChange}
          required
        />

        <TextField
          label="Postcode"
          name="postcode"
          value={formData.postcode}
          onChange={handleChange}
          required
        />

        <TextField
          label="City"
          name="city"
          value={formData.city}
          onChange={handleChange}
          required
        />

        <TextField
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <TextField
          label="Phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            mt: 2,
          }}
        >
          <Box>
            {customer && onDelete && (
              <Button
                color="error"
                variant="outlined"
                onClick={() =>
                  onDelete(customer)
                }
              >
                Delete Customer
              </Button>
            )}
          </Box>

          <Box
            sx={{
              display: "flex",
              gap: 1,
            }}
          >
            <Button
              variant="outlined"
              onClick={onCancel}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              variant="contained"
            >
              Save
            </Button>
          </Box>
        </Box>
      </Stack>
    </Box>
  );
}

export default CustomerForm;