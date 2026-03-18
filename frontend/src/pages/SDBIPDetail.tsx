import React, { useState } from 'react';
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
  IconButton,
  Stepper,
  Step,
  StepLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  LinearProgress,
} from '@mui/material';
import {
  ArrowBack,
  Edit,
  Visibility,
  CheckCircle,
  History,
  Add,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

export const SDBIPDetail: React.FC = () => {
  const navigate = useNavigate();
  const [approvalDialogOpen, setApprovalDialogOpen] = useState(false);

  const sdbipData = {
    name: 'Finance SDBIP 2026/2027',
    department: 'Finance',
    version: '2.1',
    status: 'Approved',
    createdDate: '2026-07-01',
    approvedDate: '2026-08-15',
    financialYear: '2026/2027',
    totalKPIs: 24,
    progress: 92,
  };

  const approvalSteps = [
    { label: 'Draft Created', date: '2026-07-01', user: 'Sarah Johnson' },
    { label: 'HOD Review', date: '2026-07-15', user: 'Michael Brown' },
    { label: 'CFO Approval', date: '2026-08-01', user: 'Emily Davis' },
    { label: 'Council Approval', date: '2026-08-15', user: 'David Wilson' },
  ];

  const kpis = [
    {
      code: 'FIN-KPI-001',
      description: 'Budget Expenditure Variance',
      target: '≤3%',
      weight: 15,
      status: 'On Track',
      progress: 93,
      responsible: 'Sarah Johnson',
    },
    {
      code: 'FIN-KPI-002',
      description: 'Revenue Collection Rate',
      target: '≥95%',
      weight: 20,
      status: 'On Track',
      progress: 96,
      responsible: 'Michael Brown',
    },
    {
      code: 'FIN-KPI-003',
      description: 'Debt to Revenue Ratio',
      target: '≤45%',
      weight: 15,
      status: 'At Risk',
      progress: 78,
      responsible: 'Emily Davis',
    },
    {
      code: 'FIN-KPI-004',
      description: 'Financial Report Submission',
      target: '100% on time',
      weight: 10,
      status: 'On Track',
      progress: 100,
      responsible: 'David Wilson',
    },
  ];

  const versions = [
    { version: '2.1', date: '2026-08-15', status: 'Current', changes: 'Updated Q3 targets' },
    { version: '2.0', date: '2026-07-01', status: 'Superseded', changes: 'Annual revision' },
    { version: '1.0', date: '2025-07-01', status: 'Archived', changes: 'Initial version' },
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
              {sdbipData.name}
            </Typography>
            <Chip label={sdbipData.status} color="success" icon={<CheckCircle />} />
            <Chip label={`v${sdbipData.version}`} variant="outlined" />
          </Box>
          <Typography variant="body1" color="text.secondary" gutterBottom>
            {sdbipData.department} • {sdbipData.financialYear}
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
            <Chip label={`${sdbipData.totalKPIs} KPIs`} variant="outlined" />
            <Chip label={`Progress: ${sdbipData.progress}%`} variant="outlined" />
          </Box>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button variant="outlined" startIcon={<History />}>
            View History
          </Button>
          <Button variant="contained" startIcon={<Edit />}>
            Edit SDBIP
          </Button>
        </Box>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card sx={{ mb: 3 }}>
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
                  Key Performance Indicators
                </Typography>
                <Button startIcon={<Add />} variant="outlined" size="small">
                  Add KPI
                </Button>
              </Box>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Code</TableCell>
                      <TableCell>Description</TableCell>
                      <TableCell>Target</TableCell>
                      <TableCell>Weight</TableCell>
                      <TableCell>Progress</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell align="right">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {kpis.map((kpi, index) => (
                      <TableRow key={index} hover>
                        <TableCell>
                          <Typography variant="body2" fontWeight={600}>
                            {kpi.code}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">{kpi.description}</Typography>
                          <Typography variant="caption" color="text.secondary">
                            Responsible: {kpi.responsible}
                          </Typography>
                        </TableCell>
                        <TableCell>{kpi.target}</TableCell>
                        <TableCell>{kpi.weight}%</TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <LinearProgress
                              variant="determinate"
                              value={kpi.progress}
                              sx={{ width: 60, height: 6, borderRadius: 3 }}
                              color={
                                kpi.progress >= 90
                                  ? 'success'
                                  : kpi.progress >= 70
                                  ? 'warning'
                                  : 'error'
                              }
                            />
                            <Typography variant="caption" fontWeight={600}>
                              {kpi.progress}%
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={kpi.status}
                            size="small"
                            color={
                              kpi.status === 'On Track'
                                ? 'success'
                                : kpi.status === 'At Risk'
                                ? 'warning'
                                : 'error'
                            }
                          />
                        </TableCell>
                        <TableCell align="right">
                          <IconButton
                            size="small"
                            color="primary"
                            onClick={() => navigate('/kpi-detail')}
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

          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Version History
              </Typography>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Version</TableCell>
                      <TableCell>Date</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>Changes</TableCell>
                      <TableCell align="right">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {versions.map((version, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          <Typography variant="body2" fontWeight={600}>
                            v{version.version}
                          </Typography>
                        </TableCell>
                        <TableCell>{version.date}</TableCell>
                        <TableCell>
                          <Chip
                            label={version.status}
                            size="small"
                            color={version.status === 'Current' ? 'success' : 'default'}
                          />
                        </TableCell>
                        <TableCell>{version.changes}</TableCell>
                        <TableCell align="right">
                          <IconButton size="small" color="primary">
                            <Visibility fontSize="small" />
                          </IconButton>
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
                Approval Workflow
              </Typography>
              <Stepper orientation="vertical" activeStep={4}>
                {approvalSteps.map((step, index) => (
                  <Step key={index} completed>
                    <StepLabel>
                      <Typography variant="body2" fontWeight={600}>
                        {step.label}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {step.date} • {step.user}
                      </Typography>
                    </StepLabel>
                  </Step>
                ))}
              </Stepper>
              <Button
                variant="outlined"
                fullWidth
                sx={{ mt: 3 }}
                onClick={() => setApprovalDialogOpen(true)}
              >
                Request Re-approval
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                SDBIP Details
              </Typography>
              <Box sx={{ mt: 2 }}>
                <Typography variant="caption" color="text.secondary">
                  Created Date
                </Typography>
                <Typography variant="body2" fontWeight={600} gutterBottom>
                  {sdbipData.createdDate}
                </Typography>

                <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
                  Approved Date
                </Typography>
                <Typography variant="body2" fontWeight={600} gutterBottom>
                  {sdbipData.approvedDate}
                </Typography>

                <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
                  Financial Year
                </Typography>
                <Typography variant="body2" fontWeight={600} gutterBottom>
                  {sdbipData.financialYear}
                </Typography>

                <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
                  Total KPIs
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  {sdbipData.totalKPIs}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Dialog open={approvalDialogOpen} onClose={() => setApprovalDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Request Re-approval</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Reason for Re-approval"
            multiline
            rows={4}
            sx={{ mt: 2 }}
            placeholder="Explain why this SDBIP needs re-approval..."
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setApprovalDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => setApprovalDialogOpen(false)}>
            Submit Request
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
