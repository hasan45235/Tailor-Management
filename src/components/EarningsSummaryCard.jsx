import React, { useEffect, useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Grid,
  useTheme,
  useMediaQuery
} from '@mui/material';
import { TrendingUp } from '@mui/icons-material';

const EarningsSummaryCard = (props) => {
  const { order } = props;
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  // Sample data for last 6 months
  const monthlyEarnings = [
    { month: 'Jan', earnings: 60000 },
    { month: 'Feb', earnings: 55000 },
    { month: 'Mar', earnings: 70000 },
    { month: 'Apr', earnings: 65000 },
    { month: 'May', earnings: 80000 },
    { month: 'Jun', earnings: 75000 },
  ];

  const [fabricEarnings,setFabricEarnings] = useState(0);
  const [stitchingEarnings,setStitchingEarnings] = useState(0);
  const checkEarnings = (orders) => {
    let fabricsEarning = 0;
    let stitchingEarning = 0;
    orders.map((order) => {
      fabricsEarning += order.fabricPrice * order.fabricQuantity;
      stitchingEarning += ((order.typePrice * order.typeQuantity) + order.extraCharges)-order.discount;
    })
    setFabricEarnings(fabricsEarning);
    setStitchingEarnings(stitchingEarning);
    console.log(orders);
    console.log("Fabric Earnings: ", fabricsEarning);
    console.log("Stitching Earnings: ", stitchingEarning);
  }

  const maxEarnings = Math.max(...monthlyEarnings.map(item => item.earnings));

  useEffect(() => {
    checkEarnings(order);
    console.log(order)
  }, [order]);

  return (
    <Card 
      sx={{ 
        maxWidth: 500, 
        mx: 'auto', 
        mt: 3, 
        boxShadow: 3,
        borderRadius: 2
      }}
    >
      <CardContent sx={{ p: 3 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" fontWeight="bold">
            Earnings Summary
          </Typography>
          <TrendingUp color="primary" />
        </Box>

        {/* Total Income */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="body2" color="text.secondary">
            Total Income (This Month)
          </Typography>
          <Typography variant="h4" fontWeight="bold" color="primary">
            PKR 75,000
          </Typography>
        </Box>

        {/* Income Breakdown */}
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={6}>
            <Box sx={{ textAlign: isMobile ? 'left' : 'center' }}>
              <Typography variant="body2" color="text.secondary">
                From Fabrics Only
              </Typography>
              <Typography variant="h6" fontWeight="medium">
                PKR 25,000
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={6}>
            <Box sx={{ textAlign: isMobile ? 'left' : 'center' }}>
              <Typography variant="body2" color="text.secondary">
                From Stitching Orders
              </Typography>
              <Typography variant="h6" fontWeight="medium">
                PKR 50,000
              </Typography>
            </Box>
          </Grid>
        </Grid>

        {/* Chart Section */}
        <Box>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Last 6 Months Earnings
          </Typography>
          
          <Box sx={{ display: 'flex', alignItems: 'flex-end', height: 100, gap: 1 }}>
            {monthlyEarnings.map((item, index) => (
              <Box 
                key={index}
                sx={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  flex: 1 
                }}
              >
                <Typography variant="caption" color="text.secondary">
                  PKR {(item.earnings / 1000).toFixed(0)}k
                </Typography>
                <Box
                  sx={{
                    width: '100%',
                    height: `${(item.earnings / maxEarnings) * 70}px`,
                    backgroundColor: 
                      item.month === 'Jun' ? 'primary.main' : 'primary.light',
                    borderRadius: 1,
                    mt: 0.5
                  }}
                />
                <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5 }}>
                  {item.month}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default EarningsSummaryCard;