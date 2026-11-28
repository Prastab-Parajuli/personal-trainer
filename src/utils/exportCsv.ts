import type { CustomerData, CustomerFormValues } from "../types";

// Use ";" instead if the file will be opened in a Finnish-language Excel
const CSV_SEPARATOR = ",";

// Only the real customer data goes to the file: no id, links or button columns
const csvColumns: { header: string; key: keyof CustomerFormValues }[] = [
  { header: "First name", key: "firstname" },
  { header: "Last name", key: "lastname" },
  { header: "Street address", key: "streetaddress" },
  { header: "Postcode", key: "postcode" },
  { header: "City", key: "city" },
  { header: "Email", key: "email" },
  { header: "Phone", key: "phone" },
];

// Wrap the value in quotes and double any quotes inside it,
// so commas and quotes in the data cannot break the CSV format
function escapeCsvValue(value: string) {
  return `"${value.replace(/"/g, '""')}"`;
}

// Builds a CSV file from all the customers and downloads it in the browser
export function exportCustomersToCsv(customers: CustomerData[]) {
  const headerRow = csvColumns
    .map(column => escapeCsvValue(column.header))
    .join(CSV_SEPARATOR);

  const dataRows = customers.map(customer =>
    csvColumns
      .map(column => escapeCsvValue(String(customer[column.key] ?? "")))
      .join(CSV_SEPARATOR),
  );

  const csv = [headerRow, ...dataRows].join("\r\n");

  // The BOM character at the start makes Excel read ä, ö and å correctly
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });

  // Create a temporary link and click it to start the download
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "customers.csv";
  link.click();
  URL.revokeObjectURL(url);
}