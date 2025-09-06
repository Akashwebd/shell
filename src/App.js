import "./App.css";
import {
  Box,
  Grid,
  MenuItem,
  MenuList,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { Provider } from "react-redux";
import store from "./store";
import ManageRoutes from "./routes";

function App() {
  return (
    <Provider store={store}>
      <Box className="outer-container">
        <ManageRoutes />
      </Box>
    </Provider>
  );
}

export default App;
