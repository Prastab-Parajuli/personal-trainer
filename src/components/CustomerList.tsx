import { useState, useEffect } from "react";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid";
import type { CustomerData } from "../types";
import { getCustomers } from "../api";
import SearchField from "./SearchField";

const columns: GridColDef<CustomerData>[] = [
  { field: "firstname", headerName: "First name", flex: 1 },
  { field: "lastname", headerName: "Last name", flex: 1 },
  { field: "streetaddress", headerName: "Street address", flex: 1 },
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
      <SearchField label="Search customers" value={search} onChange={setSearch} />
      <div style={{ height: 600 }}>
        <DataGrid
          rows={customers}
          columns={columns}
          getRowId={row => row._links!.self.href}
          filterModel={{ items: [], quickFilterValues: search.split(" ").filter(Boolean) }}
          autoPageSize
          disableRowSelectionOnClick
        />
      </div>
    </>
  );
}