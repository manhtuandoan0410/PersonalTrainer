import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";

import type { TrainingInfo } from "../../trainingTypes";
import type { GridColDef } from "@mui/x-data-grid";

import { DataGrid } from "@mui/x-data-grid";

type Props = {
  trainings: TrainingInfo[];
  onDelete?: (training: TrainingInfo) => void;
};

export default function TrainingTable({ trainings, onDelete }: Props) {
  const columns: GridColDef<TrainingInfo>[] = [
    {
      field: "date",
      headerName: "Date",
      flex: 1,
      renderCell: (params) => new Date(params.row.date).toLocaleString(),
    },
    { field: "activity", headerName: "Activity", flex: 1 },
    { field: "duration", headerName: "Duration (min)", flex: 1 },
    {
      field: "customer",
      headerName: "Customer",
      flex: 1,
      renderCell: (params) =>
        params.row.customer
          ? `${params.row.customer.firstname} ${params.row.customer.lastname}`
          : "Unknown",
    },
  ];

  // The delete column is only added when the parent passes onDelete
  if (onDelete) {
    columns.push({
      field: "actions",
      headerName: "Actions",
      width: 100,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <IconButton
          color="error"
          aria-label="Delete training"
          onClick={() => onDelete(params.row)}
        >
          <DeleteIcon />
        </IconButton>
      ),
    });
  }

  return <DataGrid rows={trainings} columns={columns} showToolbar />;
}
