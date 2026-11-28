import { useState, useEffect } from "react";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid";
import dayjs from "dayjs";
import type { TrainingData } from "../types";
import { getTrainings } from "../api";
import SearchField from "./SearchField";

const columns: GridColDef<TrainingData>[] = [
  {
    field: "date",
    headerName: "Date",
    flex: 1,
    // The ISO string sorts correctly, so only the displayed value is formatted
    valueFormatter: (value: string) => dayjs(value).format("DD.MM.YYYY HH:mm"),
  },
  { field: "duration", headerName: "Duration (min)", type: "number", flex: 1 },
  { field: "activity", headerName: "Activity", flex: 1 },
  {
    field: "customer",
    headerName: "Customer",
    flex: 1,
    valueGetter: (_value, row) =>
      row.customer ? `${row.customer.firstname} ${row.customer.lastname}` : "",
  },
];

export default function TrainingList() {
  const [trainings, setTrainings] = useState<TrainingData[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getTrainings()
      .then(data => setTrainings(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <>
      <SearchField label="Search trainings" value={search} onChange={setSearch} />
      <div style={{ height: 600 }}>
        <DataGrid
          rows={trainings}
          columns={columns}
          filterModel={{ items: [], quickFilterValues: search.split(" ").filter(Boolean) }}
          autoPageSize
          disableRowSelectionOnClick
        />
      </div>
    </>
  );
}