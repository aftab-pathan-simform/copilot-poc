import React from "react";
import { Card, CardContent, Typography, Box, Paper } from "@mui/material";
import {
  AssignmentTurnedIn,
  Assignment,
  Schedule,
  TrendingUp,
} from "@mui/icons-material";
import { useTask } from "../context/TaskContext";

interface StatCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color }) => (
  <Card sx={{ height: "100%", position: "relative", overflow: "visible" }}>
    <CardContent>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Box>
          <Typography variant="h4" component="div" fontWeight="bold">
            {value}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {title}
          </Typography>
        </Box>
        <Box
          sx={{
            bgcolor: color,
            borderRadius: "50%",
            width: 56,
            height: 56,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
          }}
        >
          {icon}
        </Box>
      </Box>
    </CardContent>
  </Card>
);

const Dashboard: React.FC = () => {
  const { state } = useTask();

  const stats = [
    {
      title: "Total Tasks",
      value: state.totalTasks,
      icon: <Assignment />,
      color: "#2196f3",
    },
    {
      title: "Completed",
      value: state.completedTasks,
      icon: <AssignmentTurnedIn />,
      color: "#4caf50",
    },
    {
      title: "In Progress",
      value: state.inProgressTasks,
      icon: <Schedule />,
      color: "#ff9800",
    },
    {
      title: "Pending",
      value: state.pendingTasks,
      icon: <TrendingUp />,
      color: "#f44336",
    },
  ];

  const completionRate =
    state.totalTasks > 0
      ? Math.round((state.completedTasks / state.totalTasks) * 100)
      : 0;

  return (
    <Box sx={{ flexGrow: 1, p: 3 }}>
      <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
        Task Management Dashboard
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "1fr 1fr",
            md: "repeat(4, 1fr)",
          },
          gap: 3,
          mb: 4,
        }}
      >
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: 3,
        }}
      >
        <Paper sx={{ p: 3, height: 200 }}>
          <Typography variant="h6" gutterBottom>
            Completion Rate
          </Typography>
          <Box sx={{ textAlign: "center", mt: 4 }}>
            <Typography
              variant="h2"
              component="div"
              color="primary"
              fontWeight="bold"
            >
              {completionRate}%
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Tasks Completed
            </Typography>
          </Box>
        </Paper>

        <Paper sx={{ p: 3, height: 200 }}>
          <Typography variant="h6" gutterBottom>
            Task Distribution
          </Typography>
          <Box sx={{ mt: 2 }}>
            <Box
              sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}
            >
              <Typography variant="body2">Completed</Typography>
              <Typography variant="body2">{state.completedTasks}</Typography>
            </Box>
            <Box
              sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}
            >
              <Typography variant="body2">In Progress</Typography>
              <Typography variant="body2">{state.inProgressTasks}</Typography>
            </Box>
            <Box
              sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}
            >
              <Typography variant="body2">Pending</Typography>
              <Typography variant="body2">{state.pendingTasks}</Typography>
            </Box>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
};

export default Dashboard;
