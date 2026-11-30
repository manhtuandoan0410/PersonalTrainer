import EditIcon from "@mui/icons-material/Edit";
import IconButton from "@mui/material/IconButton";

import type { Customer } from "../../customerTypes";
import type { GridColDef } from "@mui/x-data-grid";

import { DataGrid } from "@mui/x-data-grid";

type Props = {
  customers: Customer[];
  onEdit: (customer: Customer) => void;
};

function CustomerTable({
  customers,
  onEdit,
}: Props) {
  const columns: GridColDef[] = [
    {
      field: "firstname",
      headerName: "First Name",
      flex: 1,
    },
    {
      field: "lastname",
      headerName: "Last Name",
      flex: 1,
    },
    {
      field: "streetaddress",
      headerName: "Address",
      flex: 1,
    },
    {
      field: "postcode",
      headerName: "Postcode",
      flex: 1,
    },
    {
      field: "city",
      headerName: "City",
      flex: 1,
    },
    {
      field: "email",
      headerName: "Email",
      flex: 1,
    },
    {
      field: "phone",
      headerName: "Phone",
      flex: 1,
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 100,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <IconButton
          color="primary"
          onClick={() => onEdit(params.row)}
        >
          <EditIcon />
        </IconButton>
      ),
    },
  ];

  return (
    // The self link is unique per customer, so it works as the row id
    <DataGrid
      rows={customers}
      columns={columns}
      getRowId={(row) => row._links.self.href}
      showToolbar
    />
  );
}

export default CustomerTable;