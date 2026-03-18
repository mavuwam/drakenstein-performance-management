import React, { useState } from 'react';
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
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  IconButton,
} from '@mui/material';
import { ArrowBack, Add, Edit, Visibility, CheckCircle } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

export const PDPManagement: React.FC = () => {
  const navigate = useNavigate();
  const [pdpDialogOpen, setPdpDialogOpen] = useState(false);

  const stats = [
    { label: 'Total PDPs', value: 2500, color: 'primary' },
    { label: 'In Progress', value: 1856, color: 'info' },
    { label: 'Completed', value: 534, color: 'success' },
    { label: 'Overdue', value: 110, color: 'error' },
  ];

  const pdps = [
    {
      employee: 'Sarah Johnson',
      position: 'Senior Manager',
      department: 'Finance',
      totalActivities: 8,
      completed: 6,
      inProgress: 2,
      progress: 75,
      status: 'In Progress',
      dueDate: '2026-12-31',
    },
    {
      employee: 'Michael Brown',
      position: 'Director',
      department: 'Infrastructure',
      totalActivities: 6,
      completed: 6,
      inProgress: 0,
      progress: 100,
      status: 'Completed',
      dueDate: '2026-11-30',
    },
    {
      employee: 'Emily Davis',
      position: 'Manager',
      department: 'Community Services',
      totalActivities: 10,
      completed: 4,
      inProgress: 6,
      progress: 40,
      status: 'In Progress',
      dueDate: '2026-12-31',
    },
    {
      employee: 'David Wilson',
      position: 'Officer',
      department: 'HR',
      totalActivities: 5,
      completed: 2,
      inProgress: 3,
      progress: 40,
      status: 'At Risk',
      dueDate: '2026-10-31',
    },
  ];

  const developmentActivities = [
    {
      activity: 'Advanced Financial Management Course',
      type: 'Training',
      startDate: '2026-09-01',
      endDate: '2026-11-30',
      status: 'Completed',
      progress: 100,
    },
    {
      activity: 'Leadership Development Program',
      type: 'Workshop',
      startDate: '2026-10-01',
      endDate: '2026-12-31',
      status: 'In Progress',
      progress: 65,
    },
    {
      activity: 'Budget Planning Certification',
      type: 'Certification',
      startDate: '2026-11-01',
      endDate: '2027-02-28',
      status: 'In Progress',
      progress: 30,
    },
    {
      activity: 'Mentorship Program',
      type: 'Mentoring',
      startDate: '2026-09-01',
      endDate: '2027-03-31',
      status: 'In Progress',
      progress: 50,
    },
  ];

  return (
    <Box>
      <Button
        startIcon={<ArrowBack />}
        onClick={() => navigate('/ipms')}
        sx={{ mb: 3 }}
      >
        Back to IPMS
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
          <Typography variant="h4" fontWeight={600} gutterBottom>
            Personal Development Plans (PDP)
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage employee development plans and track progress
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<Add />} onClick={() => setPdpDialogOpen(true)}>
          Create PDP
        </Button>
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card>
              <CardContent>
                <Typography variant="h4" fontWeight={600} gutterBottom>
                  {stat.value}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {stat.label}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Employee Development Plans
              </Typography>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Employee</TableCell>
                      <TableCell align="center">Activities</TableCell>
                      <TableCell align="center">Progress</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>Due Date</TableCell>
                      <TableCell align="right">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {pdps.map((pdp, index) => (
                      <TableRow key={index} hover>
                        <TableCell>
                          <Typography variant="body2" fontWeight={600}>
                            {pdp.employee}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {pdp.position} • {pdp.department}
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          <Typography variant="body2">
                            {pdp.completed}/{pdp.totalActivities}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {pdp.inProgress} in progress
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <LinearProgress
                              variant="determinate"
                              value={pdp.progress}
                              sx={{ width: 80, height: 6, borderRadius: 3 }}
                              color={
                                pdp.progress >= 90
                                  ? 'success'
                                  : pdp.progress >= 50
                                  ? 'primary'
                                  : 'warning'
                              }
                            />
                            <Typography variant="caption" fontWeight={600}>
                              {pdp.progress}%
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={pdp.status}
                            size="small"
                            color={
                              pdp.status === 'Completed'
                                ? 'success'
                                : pdp.status === 'In Progress'
                                ? 'primary'
                                : 'warning'
                            }
                          />
                        </TableCell>
                        <TableCell>{pdp.dueDate}</TableCell>
                        <TableCell align="right">
                          <IconButton size="small" color="primary">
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
                My Development Activities
              </Typography>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Activity</TableCell>
                      <TableCell>Type</TableCell>
                      <TableCell>Start Date</TableCell>
                      <TableCell>End Date</TableCell>
                      <TableCell>Progress</TableCell>
                      <TableCell>Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {developmentActivities.map((activity, index) => (
                      <TableRow key={index} hover>
                        <TableCell>
                          <Typography variant="body2" fontWeight={600}>
                            {activity.activity}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip label={activity.type} size="small" variant="outlined" />
                        </TableCell>
                        <TableCell>{activity.startDate}</TableCell>
                        <TableCell>{activity.endDate}</TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <LinearProgress
                              variant="determinate"
                              value={activity.progress}
                              sx={{ width: 80, height: 6, borderRadius: 3 }}
                              color={
                                activity.progress >= 90
                                  ? 'success'
                                  : activity.progress >= 50
                                  ? 'primary'
                                  : 'warning'
                              }
                            />
                            <Typography variant="caption" fontWeight={600}>
                              {activity.progress}%
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={activity.status}
                            size="small"
                            color={
                              activity.status === 'Completed'
                                ? 'success'
                                : 'primary'
                            }
                            icon={activity.status === 'Completed' ? <CheckCircle /> : undefined}
                          />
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
                Development Categories
              </Typography>
              <Box sx={{ mt: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="body2">Training Courses</Typography>
                  <Chip label="856" size="small" color="primary" />
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="body2">Workshops</Typography>
                  <Chip label="432" size="small" color="primary" />
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="body2">Certifications</Typography>
                  <Chip label="298" size="small" color="primary" />
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="body2">Mentoring</Typography>
                  <Chip label="567" size="small" color="primary" />
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2">Job Shadowing</Typography>
                  <Chip label="347" size="small" color="primary" />
                </Box>
              </Box>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Upcoming Deadlines
              </Typography>
              <Box sx={{ mt: 2 }}>
                <Box sx={{ mb: 2, p: 2, bgcolor: 'error.light', borderRadius: 2 }}>
                  <Typography variant="body2" fontWeight={600} color="error.dark">
                    Budget Planning Certification
                  </Typography>
                  <Typography variant="caption" color="error.dark">
                    Due: 2026-10-31 (5 days)
                  </Typography>
                </Box>
                <Box sx={{ mb: 2, p: 2, bgcolor: 'warning.light', borderRadius: 2 }}>
                  <Typography variant="body2" fontWeight={600} color="warning.dark">
                    Leadership Development
                  </Typography>
                  <Typography variant="caption" color="warning.dark">
                    Due: 2026-11-30 (35 days)
                  </Typography>
                </Box>
                <Box sx={{ p: 2, bgcolor: 'info.light', borderRadius: 2 }}>
                  <Typography variant="body2" fontWeight={600} color="info.dark">
                    Mentorship Program
                  </Typography>
                  <Typography variant="caption" color="info.dark">
                    Due: 2026-12-31 (66 days)
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Dialog open={pdpDialogOpen} onClose={() => setPdpDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Create Personal Development Plan</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Employee" select defaultValue="">
                <MenuItem value="sarah">Sarah Johnson</MenuItem>
                <MenuItem value="michael">Michael Brown</MenuItem>
                <MenuItem value="emily">Emily Davis</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Period" defaultValue="2026/2027" />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Development Goals"
                multiline
                rows={3}
                placeholder="Describe the employee's development goals..."
              />
            </Grid>
            <Grid item xs={12}>
              <Typography variant="subtitle2" gutterBottom>
                Development Activities
              </Typography>
              <Button variant="outlined" startIcon={<Add />} size="small">
                Add Activity
              </Button>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPdpDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => setPdpDialogOpen(false)}>
            Create PDP
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
