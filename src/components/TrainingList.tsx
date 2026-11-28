import { useState, useEffect, useCallback } from "react";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Snackbar from "@mui/material/Snackbar";
import Tooltip from "@mui/material/Tooltip";
import DeleteIcon from "@mui/icons-material/Delete";
import dayjs from "dayjs";
import type { TrainingData } from "../types";
import { deleteTraining, getTrainings } from "../api";
import ConfirmDialog from "./ConfirmDialog";
import PageHeader from "./PageHeader";
import SearchField from "./SearchField";

// Format an ISO date as dd.mm.yyyy hh:mm
const formatDate = (isoDate: string) => dayjs(isoDate).format("DD.MM.YYYY HH:mm");

// Training page: list with search and sorting, plus delete
export default function TrainingList() {
  const [trainings, setTrainings] = useState<TrainingData[]>([]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState(""); // text shown in the snackbar
  const [deleteTarget, setDeleteTarget] = useState<TrainingData | null>(null);

  // Fetch the trainings from the API; also used to refresh the list after a delete
  const loadTrainings = useCallback(() => {
    getTrainings()
      .then(data => setTrainings(data))
      .catch(err => console.error(err));
  }, []);

  useEffect(() => {
    loadTrainings();
  }, [loadTrainings]);

  // Runs after the user confirms the deletion in the Yes/No dialog
  const handleDeleteTraining = async () => {
    if (!deleteTarget) {
      return;
    }
    try {
      await deleteTraining(deleteTarget.id);
      setMessage("Training deleted");
      loadTrainings();
    } catch (err) {
      console.error(err);
      setMessage("Deleting the training failed");
    }
    setDeleteTarget(null);
  };

  // Defined inside the component because the delete button uses its state setter
  const columns: GridColDef<TrainingData>[] = [
    {
      field: "date",
      headerName: "Date",
      flex: 1,
      // The ISO string sorts correctly, so only the displayed value is formatted
      valueFormatter: (value: string) => formatDate(value),
    },
    { field: "duration", headerName: "Duration (min)", type: "number", flex: 1 },
    { field: "activity", headerName: "Activity", flex: 1 },
    {
      // Show the customer's name instead of the whole customer object
      field: "customer",
      headerName: "Customer",
      flex: 1,
      valueGetter: (_value, row) =>
        row.customer ? `${row.customer.firstname} ${row.customer.lastname}` : "",
    },
    {
      // Button column: not sortable or filterable, no column menu
      field: "actions",
      headerName: "Actions",
      width: 100,
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      renderCell: params => (
        <Tooltip title="Delete training">
          <IconButton
            aria-label="Delete training"
            color="error"
            onClick={() => setDeleteTarget(params.row)}
          >
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Trainings"
        subtitle={`${trainings.length} scheduled trainings`}
      />
      <Paper elevation={0} sx={{ p: 2, border: "1px solid #e2e8f0" }}>
        <SearchField label="Search trainings" value={search} onChange={setSearch} />
        <div style={{ height: 560 }}>
          <DataGrid
            rows={trainings}
            columns={columns}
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

      <ConfirmDialog
        open={deleteTarget !== null}
        title="Delete training?"
        message={
          deleteTarget
            ? `Do you really want to delete the ${deleteTarget.activity} training on ${formatDate(deleteTarget.date)}?`
            : ""
        }
        onConfirm={handleDeleteTraining}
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