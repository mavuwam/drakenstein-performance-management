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
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
} from '@mui/material';
import {
  Add,
  CheckCircle,
  Warning,
  Error,
  Schedule,
  Visibility,
  Description,
  Gavel,
  Security,
} from '@mui/icons-material';

export const Compliance: React.FC = () => {
  const stats = [
    { label: 'Total Requirements', value: 48, color: 'primary' },
    { label: 'Compliant', value: 38, color: 'success' },
    { label: 'Partial', value: 7, color: 'warning' },
    { label: 'Non-Compliant', value: 3, color: 'error' },
  ];

  const requirements = [
    {
      id: 1,
      code: 'MFMA-52',
      title: 'Section 52 Quarterly Report',
      category: 'Legal',
      frequency: 'Quarterly',
      dueDate: 'Oct 31, 2026',
      status: 'Compliant',
      department: 'Finance',
      progress: 100,
    },
    {
      id: 2,
      code: 'POPIA-01',
      title: 'Data Protection Impact Assessment',
      category: 'Regulatory',
      frequency: 'Annual',
      dueDate: 'Nov 15, 2026',
      status: 'Partial',
      department: 'IT',
      progress: 65,
    },
    {
      id: 3,
      code: 'MFMA-72',
      title: 'Mid-Year Performance Report',
      category: 'Legal',
      frequency: 'Bi-Annual',
      dueDate: 'Dec 31, 2026',
      status: 'Compliant',
      department: 'Finance',
      progress: 100,
    },
    {
      id: 4,
      code: 'mSCOA-01',
      title: 'Chart of Accounts Compliance',
      category: 'Policy',
      frequency: 'Monthly',
      dueDate: 'Oct 25, 2026',
      status: 'Non-Compliant',
      department: 'Finance',
      progress: 35,
    },
    {
      id: 5,
      code: 'MFMA-46',
      title: 'Annual Financial Statements',
      category: 'Legal',
      frequency: 'Annual',
      dueDate: 'Jan 31, 2027',
      status: 'Partial',
      department: 'Finance',
      progress: 45,
    },
  ];

  const recentActions = [
    {
      title: 'Section 52 Report Submitted',
      date: '2 hours ago',
      user: 'Sarah Johnson',
      status: 'success',
    },
    {
      title: 'POPIA Assessment Updated',
      date: '5 hours ago',
      user: 'Michael Brown',
      status: 'info',
    },
    {
      title: 'mSCOA Compliance Overdue',
      date: '1 day ago',
      user: 'System',
      status: 'error',
    },
    {
      title: 'Evidence Document Uploaded',
      date: '2 days ago',
      user: 'Emily Davis',
      status: 'success',
    },
  ];

  const upcomingDeadlines = [
    { requirement: 'mSCOA Monthly Report', dueDate: 'Oct 25, 2026', days: 2 },
    { requirement: 'Section 52 Q4 Report', dueDate: 'Oct 31, 2026', days: 8 },
    { requirement: 'POPIA Assessment', dueDate: 'Nov 15, 2026', days: 23 },
    { requirement: 'Mid-Year Report', dueDate: 'Dec 31, 2026', days: 69 },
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
            Compliance Management
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Track regulatory requirements and ensure compliance
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<Add />} size="large">
          Add Requirement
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
                  Compliance Requirements
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Chip label="All" color="primary" />
                  <Chip label="Legal" variant="outlined" />
                  <Chip label="Regulatory" variant="outlined" />
                  <Chip label="Policy" variant="outlined" />
                </Box>
              </Box>

              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Code</TableCell>
                      <TableCell>Requirement</TableCell>
                      <TableCell>Category</TableCell>
                      <TableCell>Due Date</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>Progress</TableCell>
                      <TableCell align="right">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {requirements.map((req) => (
                      <TableRow key={req.id} hover>
                        <TableCell>
                          <Typography variant="body2" fontWeight={600}>
                            {req.code}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">{req.title}</Typography>
                          <Typography variant="caption" color="text.secondary">
                            {req.department} • {req.frequency}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={req.category}
                            size="small"
                            variant="outlined"
                          />
                        </TableCell>
                        <TableCell>{req.dueDate}</TableCell>
                        <TableCell>
                          <Chip
                            label={req.status}
                            size="small"
                            color={
                              req.status === 'Compliant'
                                ? 'success'
                                : req.status === 'Partial'
                                ? 'warning'
                                : 'error'
                            }
                            icon={
                              req.status === 'Compliant' ? (
                                <CheckCircle />
                              ) : req.status === 'Partial' ? (
                                <Warning />
                              ) : (
                                <Error />
                              )
                            }
                          />
                        </TableCell>
                        <TableCell>
                          <Box
                            sx={{ display: 'flex', alignItems: 'center', gap: 1 }}
                          >
                            <LinearProgress
                              variant="determinate"
                              value={req.progress}
                              sx={{
                                width: 60,
                                height: 6,
                                borderRadius: 3,
                              }}
                              color={
                                req.progress >= 90
                                  ? 'success'
                                  : req.progress >= 60
                                  ? 'warning'
                                  : 'error'
                              }
                            />
                            <Typography variant="caption" fontWeight={600}>
                              {req.progress}%
                            </Typography>
                          </Box>
                        </TableCell>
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

          <Card sx={{ mt: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Recent Compliance Actions
              </Typography>
              <List>
                {recentActions.map((action, index) => (
                  <ListItem
                    key={index}
                    sx={{
                      borderRadius: 2,
                      mb: 1,
                      bgcolor: 'background.default',
                    }}
                  >
                    <ListItemAvatar>
                      <Avatar
                        sx={{
                          bgcolor:
                            action.status === 'success'
                              ? 'success.light'
                              : action.status === 'error'
                              ? 'error.light'
                              : 'info.light',
                        }}
                      >
                        {action.status === 'success' ? (
                          <CheckCircle />
                        ) : action.status === 'error' ? (
                          <Error />
                        ) : (
                          <Description />
                        )}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={action.title}
                      secondary={`${action.user} • ${action.date}`}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Upcoming Deadlines
              </Typography>
              <List>
                {upcomingDeadlines.map((deadline, index) => (
                  <ListItem
                    key={index}
                    sx={{
                      borderRadius: 2,
                      mb: 1,
                      bgcolor: 'background.default',
                      flexDirection: 'column',
                      alignItems: 'flex-start',
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        width: '100%',
                        mb: 1,
                      }}
                    >
                      <Typography variant="body2" fontWeight={600}>
                        {deadline.requirement}
                      </Typography>
                      <Chip
                        label={`${deadline.days}d`}
                        size="small"
                        color={
                          deadline.days <= 7
                            ? 'error'
                            : deadline.days <= 30
                            ? 'warning'
                            : 'default'
                        }
                        sx={{ height: 20 }}
                      />
                    </Box>
                    <Typography variant="caption" color="text.secondary">
                      Due: {deadline.dueDate}
                    </Typography>
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>

          <Card sx={{ mt: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Compliance Categories
              </Typography>
              <Box sx={{ mt: 2 }}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    mb: 2,
                    p: 2,
                    bgcolor: 'primary.light',
                    borderRadius: 2,
                  }}
                >
                  <Gavel sx={{ color: 'primary.dark' }} />
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="body2" fontWeight={600}>
                      Legal (MFMA)
                    </Typography>
                    <Typography variant="caption">18 requirements</Typography>
                  </Box>
                  <Typography variant="h6" fontWeight={600}>
                    94%
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    mb: 2,
                    p: 2,
                    bgcolor: 'success.light',
                    borderRadius: 2,
                  }}
                >
                  <Security sx={{ color: 'success.dark' }} />
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="body2" fontWeight={600}>
                      Regulatory (POPIA)
                    </Typography>
                    <Typography variant="caption">12 requirements</Typography>
                  </Box>
                  <Typography variant="h6" fontWeight={600}>
                    87%
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    p: 2,
                    bgcolor: 'warning.light',
                    borderRadius: 2,
                  }}
                >
                  <Description sx={{ color: 'warning.dark' }} />
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="body2" fontWeight={600}>
                      Policy (mSCOA)
                    </Typography>
                    <Typography variant="caption">18 requirements</Typography>
                  </Box>
                  <Typography variant="h6" fontWeight={600}>
                    72%
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};
