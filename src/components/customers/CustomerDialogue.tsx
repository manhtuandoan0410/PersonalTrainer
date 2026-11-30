import {
  Dialog,
  DialogTitle,
  DialogContent,
} from "@mui/material";

import CustomerForm from "./CustomerForm";

import type { Customer } from "../../customerTypes";
import type { CustomerFormData } from "./CustomerForm";

interface CustomerDialogueProps {
  open: boolean;
  customer: Customer | null;
  onClose: () => void;
  onSave: (customer: CustomerFormData) => void;
  onDelete: (customer: Customer) => void;
}

function CustomerDialogue({
  open,
  customer,
  onClose,
  onSave,
  onDelete,
}: CustomerDialogueProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        {customer ? "Edit Customer" : "Add Customer"}
      </DialogTitle>

      <DialogContent>
        <CustomerForm
          customer={customer}
          onSave={onSave}
          onDelete={onDelete}
          onCancel={onClose}
        />
      </DialogContent>
    </Dialog>
  );
}

export default CustomerDialogue;