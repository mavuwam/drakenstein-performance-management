import React from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  LinearProgress,
  Chip,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
} from '@mui/material';
import {
  Add,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  Warning,
  Error,
  Assessment,
} from '@mui/icons-material';

export const Performance: React.FC = () => {
  const kpiPerformance = [
    {
      department: 'Finance',
      kpis: 24,
      onTrack: 22,
      atRisk: 2,
      offTrack: 0,
      overall: 92,
      trend: 'up',
    },
    {
      department: 'Infrastructure',
      kpis: 18,
      onTrack: 15,
      atRisk: 2,
      offTrack: 1,
      overall: 85,
      trend: 'up',
    },
    {
      department: 'Community Services',
      kpis: 32,
      onTrack: 25,
      atRisk: 5,
      offTrack: 2,
      overall: 78,
      trend: 'down',
    },
    {
      department: 'Human Resources',
      kpis: 15,
      onTrack: 10,
      atRisk: 3,
      offTrack: 2,
      overall: 65,
      trend: 'down',
    },
    {
      department: 'Planning & Development',
      kpis: 21,
      onTrack: 18,
      atRisk: 2,
      offTrack: 1,
      overall: 88,
      trend: 'up',
    },
  ];

  const topPerformers = [
    { name: 'Water Services', score: 98, department: 'Infrastructure' },
    { name: 'Budget Management', score: 96, department: 'Finance' },
    { name: 'Waste Collection', score: 94, department: 'Community Services' },
    { name: 'Road Maintenance', score: 92, department: 'Infrastructure' },
  ];

  const needsAttention = [
    { name: 'Staff Training', score: 58, department: 'HR' },
    { name: 'Community Engagement', score: 62, department: 'Community Services' },
    { name: 'IT Infrastructure', score: 65, department: 'IT' },
  ];

  return (
    <Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 4,
        }}
      >
        <Box>
          <Typography variant="h4" fontWeight={600} gutterBottom>
            Performance Tracking
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Monitor KPI performance across all departments
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<Add />} size="large">
          Submit Report
        </Button>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Department Performance
              </Typography>
              {kpiPerformance.map((dept, index) => (
                <Box key={index} sx={{ mb: 3 }}>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      mb: 1,
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography variant="body1" fontWeight={600}>
                        {dept.department}
                      </Typography>
                      <Chip
                        label={dept.trend === 'up' ? '+5%' : '-3%'}
                        size="small"
                        icon={
                          dept.trend === 'up' ? <TrendingUp /> : <TrendingDown />
                        }
                        color={dept.trend === 'up' ? 'success' : 'error'}
                        sx={{ height: 20 }}
                      />
                    </Box>
                    <Typography variant="h6" fontWeight={600}>
                      {dept.overall}%
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={dept.overall}
                    sx={{ height: 10, borderRadius: 5, mb: 1 }}
                    color={
                      dept.overall >= 90
                        ? 'success'
                        : dept.overall >= 70
                        ? 'warning'
                        : 'error'
                    }
                  />
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Chip
                      label={`${dept.onTrack} On Track`}
                      size="small"
                      color="success"
                      variant="outlined"
                    />
                    <Chip
                      label={`${dept.atRisk} At Risk`}
                      size="small"
                      color="warning"
                      variant="outlined"
                    />
                    <Chip
                      label={`${dept.offTrack} Off Track`}
                      size="small"
                      color="error"
                      variant="outlined"
                    />
                  </Box>
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Top Performers
              </Typography>
              <List>
                {topPerformers.map((item, index) => (
                  <ListItem
                    key={index}
                    sx={{
                      borderRadius: 2,
                      mb: 1,
                      bgcolor: 'success.light',
                    }}
                  >
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: 'success.main' }}>
                        <CheckCircle />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={item.name}
                      secondary={item.department}
                    />
                    <Typography variant="h6" fontWeight={600}>
                      {item.score}%
                    </Typography>
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>

          <Card sx={{ mt: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Needs Attention
              </Typography>
              <List>
                {needsAttention.map((item, index) => (
                  <ListItem
                    key={index}
                    sx={{
                      borderRadius: 2,
                      mb: 1,
                      bgcolor: 'error.light',
                    }}
                  >
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: 'error.main' }}>
                        <Warning />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={item.name}
                      secondary={item.department}
                    />
                    <Typography variant="h6" fontWeight={600}>
                      {item.score}%
                    </Typography>
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};
