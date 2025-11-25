import React, { useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { Box, Typography } from "@mui/material";
import dayjs from "dayjs";

const OrderBarChart = ({ orders }) => {

    
  // 1️⃣ Group orders by day and status
  const chartData = useMemo(() => {
    // Get past 7 days
    const days = Array.from({ length: 7 }, (_, i) =>
      dayjs().subtract(6 - i, "day")
    );

    return days.map((day) => {
      const dateStr = day.format("MMM DD");
      const dayOrders = orders.filter((order) =>
        dayjs(order.orderDate).isSame(day, "day")
      );

      const completed = dayOrders.filter((o) => o.status === "completed").length;
      const delivered = dayOrders.filter((o) => o.status === "delivered").length;

      return { date: dateStr, completed, delivered };
    });
  }, [orders]);

  // 2️⃣ Chart rendering
  return (
    <Box sx={{ width: "100%" }}>
      <Typography variant="h6" gutterBottom>
        Orders Overview (Past 7 Days)
      </Typography>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
          <XAxis dataKey="date" fontSize="12px" />
          <YAxis />
          <Tooltip shared={false}
          />
          <Legend />
          <Bar dataKey="completed" fill="#ff9800" name="Completed Orders" />
          <Bar dataKey="delivered" fill="#4caf50" name="Delivered Orders" />
        </BarChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default OrderBarChart;
