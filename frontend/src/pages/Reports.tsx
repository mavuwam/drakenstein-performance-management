import React from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
  IconButton,
  Divider,
  Avatar,
} from '@mui/material';
import {
  Description,
  PictureAsPdf,
  TableChart,
  Schedule,
  Download,
  Visibility,
  TrendingUp,
  Assessment,
  BarChart,
  PieChart,
} from '@mui/icons-material';

export const Reports: React.FC = () => {
  const reportTemplates = [
    {
      title: 'Section 52 Quarterly Report',
      description: 'MFMA quarterly performance report',
      icon: <Description />,
      color: 'primary',
      frequency: 'Quarterly',
    },
    {
      title: 'Section 72 Mid-Year Report',
      description: 'MFMA mid-year budget and performance',
      icon: <Assessment />,
      color: 'secondary',
      frequency: 'Bi-Annual',
    },
    {
      title: 'Section 46 Annual Report',
      description: 'MFMA annual financial statements',
      icon: <BarChart />,
      color: 'success',
      frequency: 'Annual',
    },
    {
      title: 'SDBIP Performance Report',
      description: 'Service delivery and budget implementation',
      icon: <TrendingUp />,
      color: 'warning',
      frequency: 'Monthly',
    },
    {
      title: 'KPI Achievement Report',
      description: 'Key performance indicators summary',
      icon: <PieChart />,
      color: 'info',
      frequency: 'Monthly',
    },
    {
      title: 'Department Performance',
      description: 'Departmental performance analysis',
      icon: <TableChart />,
      color: 'error',
      frequency: 'Quarterly',
    },
  ];

  const recentReports = [
    {
      name: 'Q3 2026 Section 52 Report',
      type: 'PDF',
      date: 'Oct 20, 2026',
      size: '2.4 MB',
      status: 'Completed',
      downloads: 24,
    },
    {
      name: 'September KPI Report',
      type: 'Excel',
      date: 'Oct 15, 2026',
      size: '1.8 MB',
      status: 'Completed',
      downloads: 18,
    },
    {
      name: 'Mid-Year Performance 2026',
      type: 'PDF',
      date: 'Oct 10, 2026',
      size: '3.2 MB',
      status: 'Completed',
      downloads: 45,
    },
    {
      name: 'Finance Department Q3',
      type: 'Excel',
      date: 'Oct 5, 2026',
      size: '1.2 MB',
      status: 'Completed',
      downloads: 12,
    },
  ];

  const scheduledReports = [
    {
      name: 'Monthly KPI Summary',
      schedule: 'Every 1st of month',
      nextRun: 'Nov 1, 2026',
      recipients: 5,
    },
    {
      name: 'Weekly Performance Digest',
      schedule: 'Every Monday',
      nextRun: 'Oct 28, 2026',
      recipients: 12,
    },
    {
      name: 'Quarterly Compliance Report',
      schedule: 'End of quarter',
      nextRun: 'Dec 31, 2026',
      recipients: 8,
    },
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
            Reports & Analytics
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Generate, schedule, and download performance reports
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<Description />} size="large">
          Custom Report
        </Button>
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Report Templates
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Select a template to generate a new report
              </Typography>

              <Grid container spacing={2}>
                {reportTemplates.map((template, index) => (
                  <Grid item xs={12} sm={6} key={index}>
                    <Card
                      sx={{
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        '&:hover': {
                          transform: 'translateY(-4px)',
                          boxShadow: 4,
                        },
                      }}
                    >
                      <CardContent>
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: 2,
                          }}
                        >
                          <Avatar
                            sx={{
                              bgcolor: `${template.color}.light`,
                              color: `${template.color}.main`,
                            }}
                          >
                            {template.icon}
                          </Avatar>
                          <Box sx={{ flexGrow: 1 }}>
                            <Typography variant="body1" fontWeight={600}>
                              {template.title}
                            </Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              sx={{ display: 'block', mb: 1 }}
                            >
                              {template.description}
                            </Typography>
                            <Chip
                              label={template.frequency}
                              size="small"
                              sx={{ height: 20 }}
                            />
                          </Box>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>

          <Card sx={{ mt: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Recent Reports
              </Typography>
              <List>
                {recentReports.map((report, index) => (
                  <React.Fragment key={index}>
                    <ListItem
                      sx={{
                        borderRadius: 2,
                        mb: 1,
                        bgcolor: 'background.default',
                      }}
                    >
                      <ListItemIcon>
                        <Avatar
                          sx={{
                            bgcolor:
                              report.type === 'PDF'
                                ? 'error.light'
                                : 'success.light',
                          }}
                        >
                          {report.type === 'PDF' ? (
                            <PictureAsPdf />
                          ) : (
                            <TableChart />
                          )}
                        </Avatar>
                      </ListItemIcon>
                      <ListItemText
                        primary={
                          <Box
                            sx={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                            }}
                          >
                            <Typography variant="body1" fontWeight={600}>
                              {report.name}
                            </Typography>
                            <Box sx={{ display: 'flex', gap: 1 }}>
                              <IconButton size="small" color="primary">
                                <Visibility fontSize="small" />
                              </IconButton>
                              <IconButton size="small" color="primary">
                                <Download fontSize="small" />
                              </IconButton>
                            </Box>
                          </Box>
                        }
                        secondary={
                          <Box
                            sx={{
                              display: 'flex',
                              gap: 2,
                              mt: 0.5,
                              alignItems: 'center',
                            }}
                          >
                            <Typography variant="caption">
                              {report.date}
                            </Typography>
                            <Typography variant="caption">
                              {report.size}
                            </Typography>
                            <Chip
                              label={`${report.downloads} downloads`}
                              size="small"
                              sx={{ height: 18 }}
                            />
                          </Box>
                        }
                      />
                    </ListItem>
                    {index < recentReports.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Quick Stats
              </Typography>
              <Box sx={{ mt: 3 }}>
                <Box sx={{ mb: 3 }}>
                  <Typography variant="h3" fontWeight={600} color="primary.main">
                    156
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Reports Generated This Month
                  </Typography>
                </Box>
                <Divider sx={{ my: 2 }} />
                <Box sx={{ mb: 3 }}>
                  <Typography variant="h3" fontWeight={600} color="success.main">
                    2,847
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Downloads
                  </Typography>
                </Box>
                <Divider sx={{ my: 2 }} />
                <Box>
                  <Typography variant="h3" fontWeight={600} color="warning.main">
                    12
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Scheduled Reports
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>

          <Card sx={{ mt: 3 }}>
            <CardContent>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mb: 2,
                }}
              >
                <Typography variant="h6" fontWeight={600}>
                  Scheduled Reports
                </Typography>
                <Schedule color="primary" />
              </Box>
              <List>
                {scheduledReports.map((report, index) => (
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
                    <Typography variant="body2" fontWeight={600}>
                      {report.name}
                    </Typography>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ display: 'block', mt: 0.5 }}
                    >
                      {report.schedule}
                    </Typography>
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        width: '100%',
                        mt: 1,
                      }}
                    >
                      <Chip
                        label={`Next: ${report.nextRun}`}
                        size="small"
                        sx={{ height: 20 }}
                      />
                      <Chip
                        label={`${report.recipients} recipients`}
                        size="small"
                        variant="outlined"
                        sx={{ height: 20 }}
                      />
                    </Box>
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>

          <Card sx={{ mt: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Export Options
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 2 }}>
                <Button
                  variant="outlined"
                  startIcon={<PictureAsPdf />}
                  fullWidth
                  sx={{ justifyContent: 'flex-start' }}
                >
                  Export as PDF
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<TableChart />}
                  fullWidth
                  sx={{ justifyContent: 'flex-start' }}
                >
                  Export as Excel
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<Description />}
                  fullWidth
                  sx={{ justifyContent: 'flex-start' }}
                >
                  Export as CSV
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};
