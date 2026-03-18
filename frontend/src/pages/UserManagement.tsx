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
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Avatar,
  InputAdornment,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Search,
  Lock,
  CheckCircle,
  Block,
} from '@mui/icons-material';

export const UserManagement: React.FC = () => {
  const [userDialogOpen, setUserDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const stats = [
    { label: 'Total Users', value: 2500, color: 'primary' },
    { label: 'Active', value: 2345, color: 'success' },
    { label: 'Inactive', value: 155, color: 'warning' },
    { label: 'Administrators', value: 12, color: 'info' },
  ];

  const users = [
    {
      name: 'Sarah Johnson',
      email: 'sarah.johnson@drakenstein.gov.za',
      role: 'Manager',
      department: 'Finance',
      status: 'Active',
      lastLogin: '2026-10-25 14:32',
      avatar: 'SJ',
    },
    {
      name: 'Michael Brown',
      email: 'michael.brown@drakenstein.gov.za',
      role: 'Administrator',
      department: 'Infrastructure',
      status: 'Active',
      lastLogin: '2026-10-25 16:45',
      avatar: 'MB',
    },
    {
      name: 'Emily Davis',
      email: 'emily.davis@drakenstein.gov.za',
      role: 'Manager',
      department: 'Community Services',
      status: 'Active',
      lastLogin: '2026-10-24 09:15',
      avatar: 'ED',
    },
    {
      name: 'David Wilson',
      email: 'david.wilson@drakenstein.gov.za',
      role: 'Employee',
      department: 'HR',
      status: 'Inactive',
      lastLogin: '2026-10-15 11:20',
      avatar: 'DW',
    },
    {
      name: 'Lisa Anderson',
      email: 'lisa.anderson@drakenstein.gov.za',
      role: 'HOD',
      department: 'Finance',
      status: 'Active',
      lastLogin: '2026-10-25 17:00',
      avatar: 'LA',
    },
  ];

  const roles = [
    { name: 'Administrator', count: 12, permissions: 'Full system access' },
    { name: 'HOD', count: 45, permissions: 'Department management' },
    { name: 'Manager', count: 234, permissions: 'Team management' },
    { name: 'Employee', count: 2209, permissions: 'Basic access' },
  ];

  return (
    <Box>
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
            User Management
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage system users, roles, and permissions
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<Add />} onClick={() => setUserDialogOpen(true)}>
          Add User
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
                  System Users
                </Typography>
                <TextField
                  size="small"
                  placeholder="Search users..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search />
                      </InputAdornment>
                    ),
                  }}
                  sx={{ width: 300 }}
                />
              </Box>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>User</TableCell>
                      <TableCell>Role</TableCell>
                      <TableCell>Department</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>Last Login</TableCell>
                      <TableCell align="right">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {users.map((user, index) => (
                      <TableRow key={index} hover>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Avatar sx={{ bgcolor: 'primary.main' }}>
                              {user.avatar}
                            </Avatar>
                            <Box>
                              <Typography variant="body2" fontWeight={600}>
                                {user.name}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {user.email}
                              </Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={user.role}
                            size="small"
                            color={
                              user.role === 'Administrator'
                                ? 'error'
                                : user.role === 'HOD'
                                ? 'warning'
                                : user.role === 'Manager'
                                ? 'primary'
                                : 'default'
                            }
                          />
                        </TableCell>
                        <TableCell>{user.department}</TableCell>
                        <TableCell>
                          <Chip
                            label={user.status}
                            size="small"
                            color={user.status === 'Active' ? 'success' : 'default'}
                            icon={user.status === 'Active' ? <CheckCircle /> : <Block />}
                          />
                        </TableCell>
                        <TableCell>
                          <Typography variant="caption">{user.lastLogin}</Typography>
                        </TableCell>
                        <TableCell align="right">
                          <IconButton size="small" color="primary">
                            <Edit fontSize="small" />
                          </IconButton>
                          <IconButton size="small" color="primary">
                            <Lock fontSize="small" />
                          </IconButton>
                          <IconButton size="small" color="error">
                            <Delete fontSize="small" />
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
                User Roles
              </Typography>
              <Box sx={{ mt: 2 }}>
                {roles.map((role, index) => (
                  <Box
                    key={index}
                    sx={{
                      mb: 2,
                      p: 2,
                      bgcolor: 'background.default',
                      borderRadius: 2,
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        mb: 1,
                      }}
                    >
                      <Typography variant="body2" fontWeight={600}>
                        {role.name}
                      </Typography>
                      <Chip label={role.count} size="small" color="primary" />
                    </Box>
                    <Typography variant="caption" color="text.secondary">
                      {role.permissions}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Department Hierarchy
              </Typography>
              <Box sx={{ mt: 2 }}>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" fontWeight={600} gutterBottom>
                    Finance
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    456 users • 3 HODs • 45 Managers
                  </Typography>
                </Box>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" fontWeight={600} gutterBottom>
                    Infrastructure
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    389 users • 2 HODs • 38 Managers
                  </Typography>
                </Box>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" fontWeight={600} gutterBottom>
                    Community Services
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    567 users • 4 HODs • 56 Managers
                  </Typography>
                </Box>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" fontWeight={600} gutterBottom>
                    Human Resources
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    234 users • 2 HODs • 23 Managers
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" fontWeight={600} gutterBottom>
                    Corporate Services
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    854 users • 5 HODs • 72 Managers
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Dialog open={userDialogOpen} onClose={() => setUserDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Add New User</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="First Name" required />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Last Name" required />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Email Address" type="email" required />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Employee Number" required />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="ID Number" required />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Department" select required>
                <MenuItem value="finance">Finance</MenuItem>
                <MenuItem value="infrastructure">Infrastructure</MenuItem>
                <MenuItem value="community">Community Services</MenuItem>
                <MenuItem value="hr">Human Resources</MenuItem>
                <MenuItem value="corporate">Corporate Services</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Role" select required>
                <MenuItem value="employee">Employee</MenuItem>
                <MenuItem value="manager">Manager</MenuItem>
                <MenuItem value="hod">HOD</MenuItem>
                <MenuItem value="admin">Administrator</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Position/Title"
                placeholder="e.g., Senior Financial Manager"
                required
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setUserDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => setUserDialogOpen(false)}>
            Add User
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
