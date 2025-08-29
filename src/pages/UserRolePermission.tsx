import { AgGridReact } from "ag-grid-react";
import { useMemo, useRef, useState } from "react";
import { userRolePermissionData } from "../Data/Datastore";

export default function UserRolePermissions() {
  const refGrid = useRef<AgGridReact>(null);
  const [userData, setUserData] = useState(userRolePermissionData);
  const colDef = useMemo(
    () => [
      {
        field: "user",
        headerName: "Users",
      },
      {
        field: "role",
        headerName: "Role",
        cellRenderer: (params: any) => <MultiSelectDropdown />,

        editable: "true",
        filter: "false",
      },
    ],
    []
  );

  const defaultColDef = useMemo(
    () => ({
      editable: "true",
      filter: "false",
    }),
    []
  );

  return (
    <div className=" h-screen p-10">
      <AgGridReact
        defaultColDef={defaultColDef}
        columnDefs={colDef}
        rowData={userData}
        autoSizeStrategy={{
          type: "fitGridWidth",
          defaultMinWidth: 100,
          columnLimits: [{ colId: "id", minWidth: 10 }],
        }}
        pagination={true}
        paginationAutoPageSize={true}
        paginationPageSizeSelector={true}
      />
    </div>
  );
}

// function dropDown() {
//     return(
//       <select name="User Role" id="role">
//         <option value={"Admin"}></option>
//         <option value={""}></option>
//         <option value={""}></option>
//         <option value={""}></option>
//         <option value={""}></option>

//       </select>
//     );
// }

export function MultiSelectDropdown({ options = [], formFieldName = "items" }) {
  return (
    <label className="relative inline-block">
      <input type="checkbox" className="hidden peer" />
      <div className="cursor-pointer flex items-center after:content-['▼'] peer-checked:after:-rotate-180 after:transition-transform">
        Select items
      </div>
      <div className="absolute mt-1 bg-white border rounded shadow-lg p-2 opacity-0 pointer-events-none transition-opacity peer-checked:opacity-100 peer-checked:pointer-events-auto">
        {options.map((option) => (
          <label
            key={option.value}
            className="flex items-center space-x-2 mb-1"
          >
            <input
              type="checkbox"
              name={formFieldName}
              value={option.value}
              className="form-checkbox"
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </label>
  );
}
