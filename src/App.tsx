import { useState } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { TaskProvider } from "./context/TaskContext";
import Layout from "./components/Layout";
import Dashboard from "./components/Dashboard";
import TaskList from "./components/TaskList";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#1976d2",
    },
    secondary: {
      main: "#dc004e",
    },
  },
});

function App() {
  const [currentPage, setCurrentPage] = useState<"dashboard" | "tasks">(
    "dashboard"
  );

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard />;
      case "tasks":
        return <TaskList />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <TaskProvider>
        <Layout currentPage={currentPage} onPageChange={setCurrentPage}>
          {renderPage()}
        </Layout>
      </TaskProvider>
    </ThemeProvider>
  );
}

export default App;
