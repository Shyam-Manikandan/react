// import { useMemo, useRef, useState } from "react";

// import { lendersUsersData } from "../Data/Datastore";

// import { AgGridReact } from "ag-grid-react";
// import {
//   ModuleRegistry,
//   AllCommunityModule,
//   colorSchemeLightWarm,
//   themeQuartz,
// } from "ag-grid-community";
// ModuleRegistry.registerModules([AllCommunityModule]);

// function LendersPage() {
//   const [rowData] = useState(lendersUsersData);

//   const [colDefs] = useState([
//     { field: "lender", headerName: "Lender" },
//     { field: "user", headerName: "User" },
//     { field: "product", headerName: "Product" },
//   ]);
//   const gridRef = useRef<AgGridReact>(null);

//   const myTheme = themeQuartz.withPart(colorSchemeLightWarm).withParams({
//     backgroundColor: "#f9f9faff",
//     foregroundColor: "#101010ff",
//     headerBackgroundColor: "#f9f9faff",
//     rowHoverColor: "rgba(207, 206, 206, 1)",
//   });

//   const defaultColDef = useMemo(
//     () => ({
//       editable: true,
//       filter: true,
//     }),
//     []
//   );

//   return (
//     <div className="table" style={{ height: 500 }}>
//       <h2 className="text-2xl font-bold mb-2">Mortgage Lenders & Users</h2>
//       <AgGridReact
//         theme={myTheme}
//         ref={gridRef}
//         columnDefs={colDefs}
//         defaultColDef={defaultColDef}
//         // quickFilterText={searchText}
//         rowData={rowData}
//         autoSizeStrategy={{
//           type: "fitGridWidth",
//           defaultMinWidth: 100,
//           columnLimits: [{ colId: "lender", minWidth: 150 }],
//         }}
//         pagination={true}
//         paginationAutoPageSize={true}
//         paginationPageSizeSelector={true}
//       />
//     </div>
//   );
// }

// export default LendersPage;

import { useEffect, useState } from "react";

// import Button from "../../shared/accessories/Button";

// import { DataTable } from "../../shared/accessories/DataTable";

// import MasterVariantModal from "./MasterVariantModal";

// import { CellValueChangedEvent } from "ag-grid-community";

// import { AddLarge } from "@carbon/icons-react";

// import SingleDropdown from "../../shared/accessories/SingleDropdown";

const STORAGE_KEY = "variantList";

// Dropdown options

const sourceOptions = [
  { label: "GNMA-360", value: "GNMA-360" },

  { label: "GNMA-180", value: "GNMA-180" },

  { label: "UMBS-360", value: "UMBS-360" },

  { label: "UMBS-180", value: "UMBS-180" },

  { label: "FNMA 30 YF", value: "FNMA 30 YF" },
];

const columnDefs = [
  {
    headerName: "Product Variant Name",

    field: "variantName",

    editable: false,

    maxWidth: 250,
  },

  {
    headerName: "Product Source Name",

    field: "productSource",

    editable: true,

    cellEditor: "agSelectCellEditor",

    cellEditorParams: {
      values: sourceOptions.map((opt) => opt.value),
    },

    maxWidth: 200,
  },

  {
    headerName: "Term",

    field: "term",

    editable: true,

    cellEditor: "agSelectCellEditor",

    cellEditorParams: {
      values: ["180", "240", "300", "360"],
    },

    maxWidth: 120,
  },

  {
    headerName: "Amortization Type",

    field: "amortizationType",

    editable: true,

    cellEditor: "agSelectCellEditor",

    cellEditorParams: {
      values: ["Fixed", "Adjustable Rate"],
    },

    maxWidth: 200,
  },

  {
    headerName: "ARM Index",

    field: "armIndex",

    editable: true,

    cellEditor: "agSelectCellEditor",

    cellEditorParams: {
      values: ["3/6 ARM", "5/6 ARM", "7/6 ARM"],
    },

    maxWidth: 150,
  },

  {
    headerName: "Cap Type",

    field: "capType",

    editable: true,

    cellEditor: "agSelectCellEditor",

    cellEditorParams: {
      values: ["5/1/5 cap", "2/1/5 cap", "1/1/5 cap"],
    },

    maxWidth: 150,
  },
];

const MasterVariantList = () => {
  const [variants, setVariants] = useState<any[]>([]);

  const [filteredVariants, setFilteredVariants] = useState<any[]>([]);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [form, setForm] = useState({ productSource: "" });

  // Load from localStorage on initial load

  useEffect(() => {
    const savedVariants = localStorage.getItem(STORAGE_KEY);

    if (savedVariants) {
      try {
        const parsed = JSON.parse(savedVariants);

        setVariants(parsed);

        setFilteredVariants(parsed);
      } catch (e) {
        console.error("Failed to parse saved variants:", e);

        setVariants([]);

        setFilteredVariants([]);
      }
    }
  }, []);

  // Save to localStorage and filter when variants change

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(variants));

    applyFilter(form.productSource);
  }, [variants]);

  // Handle dropdown filter

  const handleChange = (key: string, value: string) => {
    const updatedForm = { ...form, [key]: value };

    setForm(updatedForm);

    applyFilter(value);
  };

  // Filter logic

  const applyFilter = (source: string) => {
    if (!source) {
      setFilteredVariants(variants);
    } else {
      const filtered = variants.filter(
        (variant) => variant.productSource === source
      );

      setFilteredVariants(filtered);
    }
  };

  const handleAddVariant = (newVariant: any) => {
    const updated = [...variants, newVariant];

    setVariants(updated);

    setIsModalOpen(false);
  };

  const handleCellChange = (params: CellValueChangedEvent) => {
    const updatedData = [...variants];

    const field = params.colDef.field!;

    updatedData[params.rowIndex!] = {
      ...params.data,

      [field]: params.newValue,
    };

    setVariants(updatedData);
  };

  return (
    <div className="p-4 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-2">
          <SingleDropdown
            id="productSource"
            name="productSource"
            label="Product Name"
            options={sourceOptions}
            value={form.productSource}
            onChange={({ value }) => handleChange("productSource", value)}
          />
        </div>
        <Button
          onClick={() => setIsModalOpen(true)}
          label={
            <>
              Create New Variant
              <AddLarge size={16} />
            </>
          }
          className="gap-2"
        />
      </div>

      <div className="ag-theme-alpine w-full max-w-full overflow-auto sm:w-[95%] md:w-[90%] lg:w-[85%] xl:w-[80%] 2xl:w-[75%]">
        <DataTable
          data={filteredVariants}
          column={columnDefs}
          isEditable={true}
          pagination={false}
          searchable={false}
          onCellValueChanged={handleCellChange}
        />
      </div>

      {isModalOpen && (
        <MasterVariantModal
          open={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleAddVariant}
        />
      )}
    </div>
  );
};

export default MasterVariantList;
