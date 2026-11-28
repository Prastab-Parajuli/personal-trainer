import TextField from "@mui/material/TextField";

type SearchFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
};

export default function SearchField({ label, value, onChange }: SearchFieldProps) {
  return (
    <TextField
      size="small"
      label={label}
      value={value}
      onChange={e => onChange(e.target.value)}
      sx={{ minWidth: 280, mb: 2 }}
    />
  );
}