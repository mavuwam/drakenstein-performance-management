import React from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  LinearProgress,
} from '@mui/material';
import {
  Add,
  Edit,
  Visibility,
  TrendingUp,
  TrendingDown,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

export const OPMS: React.FC = () => {
  const navigate = useNavigate();
  const sdbips = [
    {
      id: 1,
      name: 'Finance SDBIP 2026/2027',
      department: 'Finance',
      status: 'Approved',
      kpis: 24,
      progress: 92,
    },
    {
      id: 2,
      name: 'Infrastructure SDBIP 2026/2027',
      department: 'Infrastructure',
      status: 'Active',
      kpis: 18,
      progress: 85,
    },
    {
      id: 3,
      name: 'Community Services SDBIP 2026/2027',
      department: 'Community Services',
      status: 'Active',
      kpis: 32,
      progress: 78,
    },
    {
      id: 4,
      name: 'HR SDBIP 2026/2027',
      department: 'Human Resources',
      status: 'Draft',
      kpis: 15,
      progress: 45,
    },
  ];

  const kpiSummary = [
    { label: 'Total KPIs', value: 156, change: '+12', trend: 'up' },
    { label: 'On Track', value: 136, change: '+8', trend: 'up' },
    { label: 'At Risk', value: 12, change: '-3', trend: 'down' },
    { label: 'Off Track', value: 8, change: '-2', trend: 'down' },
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
            Organizational Performance (OPMS)
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage SDBIPs, KPIs, and performance reporting
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<Add />} size="large">
          Create SDBIP
        </Button>
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {kpiSummary.map((item, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card>
              <CardContent>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <Box>
                    <Typography variant="h4" fontWeight={600}>
                      {item.value}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {item.label}
                    </Typography>
                  </Box>
                  <Chip
                    label={item.change}
                    size="small"
                    icon={
                      item.trend === 'up' ? <TrendingUp /> : <TrendingDown />
                    }
                    color={item.trend === 'up' ? 'success' : 'error'}
                  />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Card>
        <CardContent>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 3,
            }}
          >
            <Typography variant="h6" fontWeight={600}>
              Active SDBIPs
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Chip label="All" color="primary" />
              <Chip label="Approved" variant="outlined" />
              <Chip label="Active" variant="outlined" />
              <Chip label="Draft" variant="outlined" />
            </Box>
          </Box>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>SDBIP Name</TableCell>
                  <TableCell>Department</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>KPIs</TableCell>
                  <TableCell>Progress</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {sdbips.map((sdbip) => (
                  <TableRow key={sdbip.id} hover>
                    <TableCell>
                      <Typography variant="body2" fontWeight={600}>
                        {sdbip.name}
                      </Typography>
                    </TableCell>
                    <TableCell>{sdbip.department}</TableCell>
                    <TableCell>
                      <Chip
                        label={sdbip.status}
                        size="small"
                        color={
                          sdbip.status === 'Approved'
                            ? 'success'
                            : sdbip.status === 'Active'
                            ? 'primary'
                            : 'default'
                        }
                      />
                    </TableCell>
                    <TableCell>{sdbip.kpis} KPIs</TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <LinearProgress
                          variant="determinate"
                          value={sdbip.progress}
                          sx={{ flexGrow: 1, height: 6, borderRadius: 3 }}
                          color={
                            sdbip.progress >= 90
                              ? 'success'
                              : sdbip.progress >= 70
                              ? 'warning'
                              : 'error'
                          }
                        />
                        <Typography variant="caption" fontWeight={600}>
                          {sdbip.progress}%
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell align="right">
                      <IconButton
                        size="small"
                        color="primary"
                        onClick={() => navigate('/sdbip-detail')}
                      >
                        <Visibility fontSize="small" />
                      </IconButton>
                      <IconButton size="small" color="primary">
                        <Edit fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  );
};
