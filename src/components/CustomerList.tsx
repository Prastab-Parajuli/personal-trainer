import { useState, useEffect } from "react";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid";
import Paper from "@mui/material/Paper";
import type { CustomerData } from "../types";
import { getCustomers } from "../api";
import SearchField from "./SearchField";
import PageHeader from "./PageHeader";

const columns: GridColDef<CustomerData>[] = [
  { field: "firstname", headerName: "First name", flex: 1 },
  { field: "lastname", headerName: "Last name", flex: 1 },
  { field: "streetaddress", headerName: "Street address", flex: 1.2 },
  { field: "postcode", headerName: "Postcode" },
  { field: "city", headerName: "City", flex: 1 },
  { field: "email", headerName: "Email", flex: 1.5 },
  { field: "phone", headerName: "Phone", flex: 1 },
];

export default function CustomerList() {
  const [customers, setCustomers] = useState<CustomerData[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getCustomers()
      .then(data => setCustomers(data._embedded.customers))
      .catch(err => console.error(err));
  }, []);

  return (
    <>
      <PageHeader
        title="Customers"
        subtitle={`${customers.length} customers in the database`}
      />
      <Paper elevation={0} sx={{ p: 2, border: "1px solid #e2e8f0" }}>
        <SearchField
          label="Search customers"
          value={search}
          onChange={setSearch}
        />
        <div style={{ height: 560 }}>
          <DataGrid
            rows={customers}
            columns={columns}
            getRowId={row => row._links!.self.href}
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
    </>
  );
}