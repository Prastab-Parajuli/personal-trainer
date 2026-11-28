import { Link, useLocation } from "react-router-dom";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Typography from "@mui/material/Typography";
import PeopleIcon from "@mui/icons-material/People";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import BarChartIcon from "@mui/icons-material/BarChart";

export const DRAWER_WIDTH = 240;

// Navigation links; add a new page here to show it in the sidebar
const navItems = [
  { label: "Customers", path: "/customers", icon: <PeopleIcon /> },
  { label: "Trainings", path: "/trainings", icon: <FitnessCenterIcon /> },
  { label: "Calendar", path: "/calendar", icon: <CalendarMonthIcon /> },
  { label: "Statistics", path: "/statistics", icon: <BarChartIcon /> },
];

// Permanent dark sidebar with the app logo and navigation links
export default function Sidebar() {
  // The current path is used to highlight the active page
  const { pathname } = useLocation();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: DRAWER_WIDTH,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: DRAWER_WIDTH,
          boxSizing: "border-box",
          backgroundColor: "#0f172a",
          color: "#e2e8f0",
          border: 0,
        },
      }}
    >
      <Box sx={{ px: 3, py: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: 1 }}>
          FIT<span style={{ color: "#f59e0b" }}>TRACK</span>
        </Typography>
        <Typography variant="caption" sx={{ color: "#94a3b8" }}>
          Personal trainer
        </Typography>
      </Box>
      <List sx={{ px: 1 }}>
        {navItems.map(item => (
          <ListItemButton
            key={item.path}
            component={Link}
            to={item.path}
            selected={pathname === item.path}
            sx={{
              borderRadius: 2,
              mb: 0.5,
              "&.Mui-selected": { backgroundColor: "primary.main" },
              "&.Mui-selected:hover": { backgroundColor: "primary.dark" },
              "&:hover": { backgroundColor: "#1e293b" },
            }}
          >
            <ListItemIcon sx={{ color: "inherit", minWidth: 40 }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  );
}