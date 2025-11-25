import React from 'react'
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Box,  Typography } from "@mui/material";

const OrdersPieChart = (props) => {
  const { delivered, cancelled, inprogress, pending } = props;

  const data = [
    { name: "Pending", value: pending },
    { name: "In Progress", value: inprogress },
    { name: "Delivered", value: delivered },
    { name: "Cancelled", value: cancelled },
  ];

  // Custom colors for each status
  const COLORS = {
    Pending: "#FFBB28",     // yellow/orange
    "In Progress": "#0088FE", // blue
    Delivered: "#00C49F",   // green
    Cancelled: "#FF4C4C",   // red
  };

  return (
    <Box sx={{width:"100%"}}>
      
        <Typography variant="h6" fontWeight={600} mb={2}>
          Order Status Overview
        </Typography>

        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              outerRadius={100}
              dataKey="value"
              label={({ name, value }) => `${name}: ${value}`}
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={COLORS[entry.name]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value, name) => [`${value} Orders`, name]}
              contentStyle={{ backgroundColor: "#f5f5f5", borderRadius: "10px" }}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
    </Box>
  );
};

export default OrdersPieChart;
