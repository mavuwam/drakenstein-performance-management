import React from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Divider,
  Avatar,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import {
  ArrowBack,
  Edit,
  TrendingUp,
  AttachFile,
  Person,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

export const KPIDetail: React.FC = () => {
  const navigate = useNavigate();

  const kpiData = {
    code: 'FIN-KPI-001',
    description: 'Budget Expenditure Variance',
    strategicObjective: 'Financial Sustainability',
    baseline: '5%',
    annualTarget: '≤3%',
    measurementUnit: 'percentage',
    frequency: 'Monthly',
    responsibleUser: 'Sarah Johnson',
    department: 'Finance',
    weight: 15,
    status: 'On Track',
    currentPerformance: 2.8,
  };

  const mscoaSegments = {
    function: '1 - Executive and Council',
    funding: '01 - National Government',
    item: '3000 - Compensation of Employees',
    regional: 'R01 - Ward 1',
    project: 'P001 - Infrastructure Development',
    costing: 'C001 - Direct Costs',
  };

  const quarterlyTargets = [
    { quarter: 'Q1', target: '3.5%', actual: '3.2%', status: 'On Track', variance: '-0.3%' },
    { quarter: 'Q2', target: '3.2%', actual: '2.9%', status: 'On Track', variance: '-0.3%' },
    { quarter: 'Q3', target: '3.0%', actual: '2.8%', status: 'On Track', variance: '-0.2%' },
    { quarter: 'Q4', target: '2.8%', actual: '-', status: 'Pending', variance: '-' },
  ];

  const performanceHistory = [
    { month: 'January', actual: '3.4%', target: '3.5%', expenditure: 'R 45.2M', status: 'On Track' },
    { month: 'February', actual: '3.1%', target: '3.5%', expenditure: 'R 43.8M', status: 'On Track' },
    { month: 'March', actual: '3.2%', target: '3.5%', expenditure: 'R 44.5M', status: 'On Track' },
    { month: 'April', actual: '2.9%', target: '3.2%', expenditure: 'R 42.1M', status: 'On Track' },
    { month: 'May', actual: '2.8%', target: '3.2%', expenditure: 'R 41.9M', status: 'On Track' },
    { month: 'June', actual: '3.0%', target: '3.2%', expenditure: 'R 43.2M', status: 'On Track' },
  ];

  return (
    <Box>
      <Button
        startIcon={<ArrowBack />}
        onClick={() => navigate('/opms')}
        sx={{ mb: 3 }}
      >
        Back to OPMS
      </Button>

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          mb: 4,
        }}
      >
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
            <Typography variant="h4" fontWeight={600}>
              {kpiData.code}
            </Typography>
            <Chip
              label={kpiData.status}
              color="success"
              icon={<TrendingUp />}
            />
          </Box>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            {kpiData.description}
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
            <Chip label={`Weight: ${kpiData.weight}%`} variant="outlined" />
            <Chip label={kpiData.frequency} variant="outlined" />
            <Chip label={kpiData.measurementUnit} variant="outlined" />
          </Box>
        </Box>
        <Button variant="contained" startIcon={<Edit />}>
          Edit KPI
        </Button>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                KPI Details
              </Typography>
              <Grid container spacing={2} sx={{ mt: 1 }}>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption" color="text.secondary">
                    Strategic Objective
                  </Typography>
                  <Typography variant="body1" fontWeight={600}>
                    {kpiData.strategicObjective}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption" color="text.secondary">
                    Baseline
                  </Typography>
                  <Typography variant="body1" fontWeight={600}>
                    {kpiData.baseline}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption" color="text.secondary">
                    Annual Target
                  </Typography>
                  <Typography variant="body1" fontWeight={600}>
                    {kpiData.annualTarget}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption" color="text.secondary">
                    Current Performance
                  </Typography>
                  <Typography variant="body1" fontWeight={600} color="success.main">
                    {kpiData.currentPerformance}%
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption" color="text.secondary">
                    Responsible Officer
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                    <Avatar sx={{ width: 24, height: 24, bgcolor: 'primary.main' }}>
                      <Person sx={{ fontSize: 16 }} />
                    </Avatar>
                    <Typography variant="body1" fontWeight={600}>
                      {kpiData.responsibleUser}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption" color="text.secondary">
                    Department
                  </Typography>
                  <Typography variant="body1" fontWeight={600}>
                    {kpiData.department}
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                mSCOA Segments
              </Typography>
              <List>
                {Object.entries(mscoaSegments).map(([key, value], index) => (
                  <React.Fragment key={key}>
                    <ListItem>
                      <ListItemText
                        primary={key.charAt(0).toUpperCase() + key.slice(1)}
                        secondary={value}
                        primaryTypographyProps={{ fontWeight: 600, variant: 'body2' }}
                      />
                    </ListItem>
                    {index < Object.entries(mscoaSegments).length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Performance History
              </Typography>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Month</TableCell>
                      <TableCell>Target</TableCell>
                      <TableCell>Actual</TableCell>
                      <TableCell>Expenditure</TableCell>
                      <TableCell>Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {performanceHistory.map((row, index) => (
                      <TableRow key={index}>
                        <TableCell>{row.month}</TableCell>
                        <TableCell>{row.target}</TableCell>
                        <TableCell>
                          <Typography variant="body2" fontWeight={600}>
                            {row.actual}
                          </Typography>
                        </TableCell>
                        <TableCell>{row.expenditure}</TableCell>
                        <TableCell>
                          <Chip label={row.status} size="small" color="success" />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Quarterly Targets
              </Typography>
              {quarterlyTargets.map((quarter, index) => (
                <Box key={index} sx={{ mb: 2 }}>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      mb: 1,
                    }}
                  >
                    <Typography variant="body2" fontWeight={600}>
                      {quarter.quarter}
                    </Typography>
                    <Chip
                      label={quarter.status}
                      size="small"
                      color={quarter.status === 'On Track' ? 'success' : 'default'}
                      sx={{ height: 20 }}
                    />
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                    <Typography variant="caption" color="text.secondary">
                      Target: {quarter.target}
                    </Typography>
                    <Typography variant="caption" fontWeight={600}>
                      Actual: {quarter.actual}
                    </Typography>
                  </Box>
                  {quarter.variance !== '-' && (
                    <Typography variant="caption" color="success.main">
                      Variance: {quarter.variance}
                    </Typography>
                  )}
                  {index < quarterlyTargets.length - 1 && <Divider sx={{ mt: 2 }} />}
                </Box>
              ))}
            </CardContent>
          </Card>

          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Submit Performance
              </Typography>
              <TextField
                fullWidth
                label="Actual Value"
                type="number"
                sx={{ mb: 2 }}
                helperText="Enter actual performance value"
              />
              <TextField
                fullWidth
                label="Actual Expenditure (R)"
                type="number"
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                label="Comments"
                multiline
                rows={3}
                sx={{ mb: 2 }}
              />
              <Button
                variant="contained"
                fullWidth
                startIcon={<AttachFile />}
                sx={{ mb: 2 }}
              >
                Upload Evidence
              </Button>
              <Button variant="contained" fullWidth color="primary">
                Submit Report
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Evidence Documents
              </Typography>
              <List>
                <ListItem sx={{ bgcolor: 'background.default', borderRadius: 1, mb: 1 }}>
                  <ListItemText
                    primary="Q3_Budget_Report.pdf"
                    secondary="Uploaded: Oct 15, 2026"
                    primaryTypographyProps={{ variant: 'body2' }}
                  />
                </ListItem>
                <ListItem sx={{ bgcolor: 'background.default', borderRadius: 1 }}>
                  <ListItemText
                    primary="Expenditure_Analysis.xlsx"
                    secondary="Uploaded: Oct 10, 2026"
                    primaryTypographyProps={{ variant: 'body2' }}
                  />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};
