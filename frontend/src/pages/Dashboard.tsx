import React from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  LinearProgress,
  Chip,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  IconButton,
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  People,
  Assignment,
  CheckCircle,
  Warning,
  Error,
  MoreVert,
  ArrowForward,
} from '@mui/icons-material';

interface StatCardProps {
  title: string;
  value: string | number;
  change: string;
  trend: 'up' | 'down';
  icon: React.ReactNode;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  trend,
  icon,
  color,
}) => (
  <Card>
    <CardContent>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Avatar sx={{ bgcolor: `${color}.light`, color: `${color}.main` }}>
          {icon}
        </Avatar>
        <Chip
          label={change}
          size="small"
          icon={trend === 'up' ? <TrendingUp /> : <TrendingDown />}
          color={trend === 'up' ? 'success' : 'error'}
          sx={{ height: 24 }}
        />
      </Box>
      <Typography variant="h4" fontWeight={600} gutterBottom>
        {value}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {title}
      </Typography>
    </CardContent>
  </Card>
);

export const Dashboard: React.FC = () => {
  const stats = [
    {
      title: 'Active KPIs',
      value: 156,
      change: '+12%',
      trend: 'up' as const,
      icon: <Assignment />,
      color: 'primary',
    },
    {
      title: 'On Track',
      value: '87%',
      change: '+5%',
      trend: 'up' as const,
      icon: <CheckCircle />,
      color: 'success',
    },
    {
      title: 'At Risk',
      value: 23,
      change: '-3%',
      trend: 'down' as const,
      icon: <Warning />,
      color: 'warning',
    },
    {
      title: 'Off Track',
      value: 8,
      change: '-2%',
      trend: 'down' as const,
      icon: <Error />,
      color: 'error',
    },
  ];

  const recentActivities = [
    {
      title: 'Q3 Performance Report Submitted',
      department: 'Finance Department',
      time: '2 hours ago',
      status: 'success',
    },
    {
      title: 'SDBIP 2026/2027 Approved',
      department: 'Infrastructure',
      time: '5 hours ago',
      status: 'success',
    },
    {
      title: 'KPI Target Missed',
      department: 'Community Services',
      time: '1 day ago',
      status: 'warning',
    },
    {
      title: 'Performance Evaluation Due',
      department: 'HR Department',
      time: '2 days ago',
      status: 'info',
    },
  ];

  const upcomingDeadlines = [
    { task: 'Section 52 Report', dueDate: 'Oct 31, 2026', priority: 'high' },
    { task: 'Q4 Performance Review', dueDate: 'Nov 15, 2026', priority: 'medium' },
    { task: 'Annual SDBIP Update', dueDate: 'Dec 1, 2026', priority: 'high' },
    { task: 'Staff Evaluations', dueDate: 'Dec 20, 2026', priority: 'low' },
  ];

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={600} gutterBottom>
          Welcome back, John
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Here's what's happening with your performance management today
        </Typography>
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <StatCard {...stat} />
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
                  Department Performance Overview
                </Typography>
                <IconButton size="small">
                  <MoreVert />
                </IconButton>
              </Box>

              <Box sx={{ mb: 3 }}>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    mb: 1,
                  }}
                >
                  <Typography variant="body2">Finance</Typography>
                  <Typography variant="body2" fontWeight={600}>
                    92%
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={92}
                  sx={{ height: 8, borderRadius: 4 }}
                  color="success"
                />
              </Box>

              <Box sx={{ mb: 3 }}>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    mb: 1,
                  }}
                >
                  <Typography variant="body2">Infrastructure</Typography>
                  <Typography variant="body2" fontWeight={600}>
                    85%
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={85}
                  sx={{ height: 8, borderRadius: 4 }}
                  color="success"
                />
              </Box>

              <Box sx={{ mb: 3 }}>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    mb: 1,
                  }}
                >
                  <Typography variant="body2">Community Services</Typography>
                  <Typography variant="body2" fontWeight={600}>
                    78%
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={78}
                  sx={{ height: 8, borderRadius: 4 }}
                  color="warning"
                />
              </Box>

              <Box sx={{ mb: 3 }}>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    mb: 1,
                  }}
                >
                  <Typography variant="body2">Human Resources</Typography>
                  <Typography variant="body2" fontWeight={600}>
                    65%
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={65}
                  sx={{ height: 8, borderRadius: 4 }}
                  color="error"
                />
              </Box>

              <Box>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    mb: 1,
                  }}
                >
                  <Typography variant="body2">Planning & Development</Typography>
                  <Typography variant="body2" fontWeight={600}>
                    88%
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={88}
                  sx={{ height: 8, borderRadius: 4 }}
                  color="success"
                />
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
                  Recent Activity
                </Typography>
                <Chip label="View All" size="small" icon={<ArrowForward />} />
              </Box>
              <List>
                {recentActivities.map((activity, index) => (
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
                            activity.status === 'success'
                              ? 'success.light'
                              : activity.status === 'warning'
                              ? 'warning.light'
                              : 'info.light',
                        }}
                      >
                        {activity.status === 'success' ? (
                          <CheckCircle />
                        ) : activity.status === 'warning' ? (
                          <Warning />
                        ) : (
                          <Assignment />
                        )}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={activity.title}
                      secondary={`${activity.department} • ${activity.time}`}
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
                        {deadline.task}
                      </Typography>
                      <Chip
                        label={deadline.priority}
                        size="small"
                        color={
                          deadline.priority === 'high'
                            ? 'error'
                            : deadline.priority === 'medium'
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
                Quick Actions
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Chip
                  label="Create New SDBIP"
                  clickable
                  color="primary"
                  sx={{ justifyContent: 'flex-start', py: 2 }}
                />
                <Chip
                  label="Submit Performance Report"
                  clickable
                  color="primary"
                  variant="outlined"
                  sx={{ justifyContent: 'flex-start', py: 2 }}
                />
                <Chip
                  label="View Compliance Status"
                  clickable
                  color="primary"
                  variant="outlined"
                  sx={{ justifyContent: 'flex-start', py: 2 }}
                />
                <Chip
                  label="Generate Report"
                  clickable
                  color="primary"
                  variant="outlined"
                  sx={{ justifyContent: 'flex-start', py: 2 }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};
