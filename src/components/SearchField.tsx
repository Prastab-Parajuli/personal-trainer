import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import SearchIcon from "@mui/icons-material/Search";

type SearchFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
};

export default function SearchField({ label, value, onChange }: SearchFieldProps) {
  return (
    <TextField
      size="small"
      placeholder={label}
      value={value}
      onChange={e => onChange(e.target.value)}
      sx={{ minWidth: 320, mb: 2 }}
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        },
      }}
    />
  );
}