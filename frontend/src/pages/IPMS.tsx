import React from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Avatar,
  Chip,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  LinearProgress,
  IconButton,
} from '@mui/material';
import { Add, CheckCircle, Schedule, Warning, Visibility } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

export const IPMS: React.FC = () => {
  const navigate = useNavigate();
  const stats = [
    { label: 'Total Employees', value: 2500, color: 'primary' },
    { label: 'Completed Plans', value: 2156, color: 'success' },
    { label: 'Pending Evaluations', value: 234, color: 'warning' },
    { label: 'Overdue', value: 110, color: 'error' },
  ];

  const evaluations = [
    {
      name: 'Sarah Johnson',
      position: 'Senior Manager',
      department: 'Finance',
      status: 'Completed',
      score: 92,
      avatar: 'SJ',
    },
    {
      name: 'Michael Brown',
      position: 'Director',
      department: 'Infrastructure',
      status: 'In Progress',
      score: 0,
      avatar: 'MB',
    },
    {
      name: 'Emily Davis',
      position: 'Manager',
      department: 'Community Services',
      status: 'Pending',
      score: 0,
      avatar: 'ED',
    },
    {
      name: 'David Wilson',
      position: 'Officer',
      department: 'HR',
      status: 'Completed',
      score: 88,
      avatar: 'DW',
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
            Individual Performance (IPMS)
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage performance plans, evaluations, and development
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button variant="outlined" onClick={() => navigate('/pdp')}>
            Manage PDPs
          </Button>
          <Button variant="outlined" onClick={() => navigate('/moderation')}>
            Moderation Panel
          </Button>
          <Button variant="contained" startIcon={<Add />} size="large">
            Create Performance Plan
          </Button>
        </Box>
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
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Recent Evaluations
              </Typography>
              <List>
                {evaluations.map((evaluation, index) => (
                  <ListItem
                    key={index}
                    sx={{
                      borderRadius: 2,
                      mb: 1,
                      bgcolor: 'background.default',
                    }}
                    secondaryAction={
                      <IconButton
                        edge="end"
                        color="primary"
                        onClick={() => {
                          if (evaluation.status === 'Completed') {
                            navigate('/manager-evaluation');
                          } else {
                            navigate('/self-evaluation');
                          }
                        }}
                      >
                        <Visibility />
                      </IconButton>
                    }
                  >
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: 'primary.main' }}>
                        {evaluation.avatar}
                      </Avatar>
                    </ListItemAvatar>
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
                            {evaluation.name}
                          </Typography>
                          <Chip
                            label={evaluation.status}
                            size="small"
                            color={
                              evaluation.status === 'Completed'
                                ? 'success'
                                : evaluation.status === 'In Progress'
                                ? 'primary'
                                : 'default'
                            }
                          />
                        </Box>
                      }
                      secondary={
                        <Box>
                          <Typography variant="body2" color="text.secondary">
                            {evaluation.position} • {evaluation.department}
                          </Typography>
                          {evaluation.score > 0 && (
                            <Box
                              sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1,
                                mt: 1,
                              }}
                            >
                              <LinearProgress
                                variant="determinate"
                                value={evaluation.score}
                                sx={{ flexGrow: 1, height: 6, borderRadius: 3 }}
                                color="success"
                              />
                              <Typography variant="caption" fontWeight={600}>
                                {evaluation.score}%
                              </Typography>
                            </Box>
                          )}
                        </Box>
                      }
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
                Evaluation Cycle
              </Typography>
              <Box sx={{ mt: 3 }}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    mb: 3,
                    p: 2,
                    bgcolor: 'success.light',
                    borderRadius: 2,
                  }}
                >
                  <CheckCircle sx={{ color: 'success.dark' }} />
                  <Box>
                    <Typography variant="body2" fontWeight={600}>
                      H1 Evaluations
                    </Typography>
                    <Typography variant="caption">Completed</Typography>
                  </Box>
                </Box>

                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    mb: 3,
                    p: 2,
                    bgcolor: 'primary.light',
                    borderRadius: 2,
                  }}
                >
                  <Schedule sx={{ color: 'primary.dark' }} />
                  <Box>
                    <Typography variant="body2" fontWeight={600}>
                      H2 Evaluations
                    </Typography>
                    <Typography variant="caption">In Progress</Typography>
                  </Box>
                </Box>

                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    p: 2,
                    bgcolor: 'grey.100',
                    borderRadius: 2,
                  }}
                >
                  <Warning sx={{ color: 'text.secondary' }} />
                  <Box>
                    <Typography variant="body2" fontWeight={600}>
                      Annual Review
                    </Typography>
                    <Typography variant="caption">Upcoming</Typography>
                  </Box>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};
