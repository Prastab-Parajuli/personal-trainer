import { useState, useEffect, useCallback } from "react";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Snackbar from "@mui/material/Snackbar";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import EventIcon from "@mui/icons-material/Event";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import type { CustomerData, CustomerFormValues, TrainingFormValues } from "../types";
import {
  addCustomer,
  addTraining,
  deleteCustomer,
  getCustomerId,
  getCustomers,
  updateCustomer,
} from "../api";
import { exportCustomersToCsv } from "../utils/exportCsv";
import ConfirmDialog from "./ConfirmDialog";
import CustomerDialog from "./CustomerDialog";
import PageHeader from "./PageHeader";
import SearchField from "./SearchField";
import TrainingDialog from "./TrainingDialog";

const getFullName = (customer: CustomerData) =>
  `${customer.firstname} ${customer.lastname}`;

// Customer page: list with search and sorting, plus add, edit, delete,
// "add training" and CSV export
export default function CustomerList() {
  const [customers, setCustomers] = useState<CustomerData[]>([]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState(""); // text shown in the snackbar

  // Which dialog is open and for which customer.
  // customerDialog.customer is null when a new customer is being added.
  const [customerDialog, setCustomerDialog] = useState<{ customer: CustomerData | null } | null>(null);
  const [trainingTarget, setTrainingTarget] = useState<CustomerData | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<CustomerData | null>(null);

  // Fetch the customers from the API; also used to refresh the list after changes
  const loadCustomers = useCallback(() => {
    getCustomers()
      .then(data => setCustomers(data._embedded.customers))
      .catch(err => console.error(err));
  }, []);

  useEffect(() => {
    loadCustomers();
  }, [loadCustomers]);

  // Handles both add and edit, depending on whether a customer is being edited
  const handleSaveCustomer = async (values: CustomerFormValues) => {
    const editedCustomer = customerDialog?.customer;
    try {
      if (editedCustomer) {
        await updateCustomer(getCustomerId(editedCustomer), values);
        setMessage("Customer updated");
      } else {
        await addCustomer(values);
        setMessage("Customer added");
      }
      setCustomerDialog(null);
      loadCustomers();
    } catch (err) {
      // The dialog stays open so the user does not lose what they typed
      console.error(err);
      setMessage("Saving the customer failed");
    }
  };

  // Runs after the user confirms the deletion in the Yes/No dialog
  const handleDeleteCustomer = async () => {
    if (!deleteTarget) {
      return;
    }
    try {
      await deleteCustomer(getCustomerId(deleteTarget));
      setMessage("Customer deleted");
      loadCustomers();
    } catch (err) {
      console.error(err);
      setMessage("Deleting the customer failed");
    }
    setDeleteTarget(null);
  };

  const handleAddTraining = async (values: TrainingFormValues) => {
    if (!trainingTarget) {
      return;
    }
    try {
      await addTraining(trainingTarget, values);
      setMessage(`Training added for ${getFullName(trainingTarget)}`);
      setTrainingTarget(null);
    } catch (err) {
      console.error(err);
      setMessage("Adding the training failed");
    }
  };

  // Defined inside the component because the action buttons use its state setters
  const columns: GridColDef<CustomerData>[] = [
    { field: "firstname", headerName: "First name", flex: 1 },
    { field: "lastname", headerName: "Last name", flex: 1 },
    { field: "streetaddress", headerName: "Street address", flex: 1.2 },
    { field: "postcode", headerName: "Postcode" },
    { field: "city", headerName: "City", flex: 1 },
    { field: "email", headerName: "Email", flex: 1.5 },
    { field: "phone", headerName: "Phone", flex: 1 },
    {
      // Button column: not sortable or filterable, no column menu.
      // It is not part of the CSV export.
      field: "actions",
      headerName: "Actions",
      width: 150,
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      renderCell: params => (
        <>
          <Tooltip title="Add training">
            <IconButton
              aria-label="Add training"
              color="primary"
              onClick={() => setTrainingTarget(params.row)}
            >
              <EventIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Edit customer">
            <IconButton
              aria-label="Edit customer"
              onClick={() => setCustomerDialog({ customer: params.row })}
            >
              <EditIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete customer">
            <IconButton
              aria-label="Delete customer"
              color="error"
              onClick={() => setDeleteTarget(params.row)}
            >
              <DeleteIcon />
            </IconButton>
          </Tooltip>
        </>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Customers"
        subtitle={`${customers.length} customers in the database`}
        action={
          <Stack direction="row" spacing={1}>
            {/* Exports all customers, not only the ones matching the search */}
            <Button
              variant="outlined"
              startIcon={<FileDownloadIcon />}
              onClick={() => exportCustomersToCsv(customers)}
              disabled={customers.length === 0}
            >
              Export CSV
            </Button>
            <Button
              variant="contained"
              startIcon={<PersonAddIcon />}
              onClick={() => setCustomerDialog({ customer: null })}
            >
              Add customer
            </Button>
          </Stack>
        }
      />
      <Paper elevation={0} sx={{ p: 2, border: "1px solid #e2e8f0" }}>
        <SearchField label="Search customers" value={search} onChange={setSearch} />
        <div style={{ height: 560 }}>
          <DataGrid
            rows={customers}
            columns={columns}
            // The self link is unique for every customer, so it works as a row id
            getRowId={row => row._links!.self.href}
            // Quick filter: every word in the search box must match some column
            filterModel={{
              items: [],
              quickFilterValues: search.split(" ").filter(Boolean),
            }}
            autoPageSize
            disableRowSelectionOnClick
            sx={{
              border: 0,
              "& .MuiDataGrid-columnHeader": {
                backgroundColor: "#f1f5f9",
                fontWeight: 700,
              },
            }}
          />
        </div>
      </Paper>

      {/* Dialogs are rendered only while open so their forms start fresh */}
      {customerDialog && (
        <CustomerDialog
          customer={customerDialog.customer}
          onSave={handleSaveCustomer}
          onClose={() => setCustomerDialog(null)}
        />
      )}
      {trainingTarget && (
        <TrainingDialog
          customerName={getFullName(trainingTarget)}
          onSave={handleAddTraining}
          onClose={() => setTrainingTarget(null)}
        />
      )}
      <ConfirmDialog
        open={deleteTarget !== null}
        title="Delete customer?"
        message={
          deleteTarget
            ? `Do you really want to delete ${getFullName(deleteTarget)}? All of their trainings will be deleted too.`
            : ""
        }
        onConfirm={handleDeleteCustomer}
        onCancel={() => setDeleteTarget(null)}
      />
      <Snackbar
        open={message !== ""}
        message={message}
        autoHideDuration={3000}
        onClose={() => setMessage("")}
      />
    </>
  );
}