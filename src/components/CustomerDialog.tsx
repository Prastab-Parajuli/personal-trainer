import { useState } from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import TextField from "@mui/material/TextField";
import type { CustomerData, CustomerFormValues } from "../types";

type CustomerDialogProps = {
  customer: CustomerData | null; // null = add a new customer, otherwise edit
  onSave: (values: CustomerFormValues) => void;
  onClose: () => void;
};

// The form fields are defined as data, so the inputs are generated with
// map() instead of repeating the same TextField seven times
const fields: { name: keyof CustomerFormValues; label: string; type?: string }[] = [
  { name: "firstname", label: "First name" },
  { name: "lastname", label: "Last name" },
  { name: "streetaddress", label: "Street address" },
  { name: "postcode", label: "Postcode" },
  { name: "city", label: "City" },
  { name: "email", label: "Email", type: "email" },
  { name: "phone", label: "Phone" },
];

const emptyCustomer: CustomerFormValues = {
  firstname: "",
  lastname: "",
  streetaddress: "",
  postcode: "",
  city: "",
  email: "",
  phone: "",
};

// Copy only the editable fields (leaves out id and _links)
function toFormValues(customer: CustomerData | null): CustomerFormValues {
  if (!customer) {
    return emptyCustomer;
  }
  return {
    firstname: customer.firstname,
    lastname: customer.lastname,
    streetaddress: customer.streetaddress,
    postcode: customer.postcode,
    city: customer.city,
    email: customer.email,
    phone: customer.phone,
  };
}

// One dialog for both adding and editing a customer.
// The parent renders it only while it is open, so the form state
// starts fresh (empty or filled with the customer) every time.
export default function CustomerDialog({ customer, onSave, onClose }: CustomerDialogProps) {
  const [values, setValues] = useState<CustomerFormValues>(toFormValues(customer));

  // All fields are required by the API, so Save is disabled until all are filled
  const isValid = fields.every(field => values[field.name].trim() !== "");

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{customer ? "Edit customer" : "New customer"}</DialogTitle>
      <DialogContent>
        {fields.map(field => (
          <TextField
            key={field.name}
            required
            fullWidth
            margin="dense"
            label={field.label}
            type={field.type}
            value={values[field.name]}
            onChange={e => setValues({ ...values, [field.name]: e.target.value })}
          />
        ))}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={() => onSave(values)} disabled={!isValid} variant="contained">
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}