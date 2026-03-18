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
  Stepper,
  Step,
  StepLabel,
  TextField,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
} from '@mui/material';
import { ArrowBack, CheckCircle, Warning, Info } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

export const ModerationPanel: React.FC = () => {
  const navigate = useNavigate();
  const [moderationDialogOpen, setModerationDialogOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<string>('');

  const moderationData = {
    period: 'H2 2026',
    department: 'Finance',
    totalEmployees: 45,
    completed: 38,
    pending: 7,
  };

  const evaluations = [
    {
      employee: 'Sarah Johnson',
      position: 'Senior Manager',
      managerScore: 87.5,
      level1Score: 89.0,
      level1Adjustment: 1.5,
      level2Score: 88.5,
      level2Adjustment: -0.5,
      level3Score: 0,
      level3Adjustment: 0,
      currentLevel: 2,
      status: 'Level 2 Complete',
      maxAdjustment: 10,
    },
    {
      employee: 'Michael Brown',
      position: 'Director',
      managerScore: 92.0,
      level1Score: 93.5,
      level1Adjustment: 1.5,
      level2Score: 94.0,
      level2Adjustment: 0.5,
      level3Score: 0,
      level3Adjustment: 0,
      currentLevel: 2,
      status: 'Level 2 Complete',
      maxAdjustment: 10,
    },
    {
      employee: 'Emily Davis',
      position: 'Manager',
      managerScore: 78.5,
      level1Score: 80.0,
      level1Adjustment: 1.5,
      level2Score: 0,
      level2Adjustment: 0,
      level3Score: 0,
      level3Adjustment: 0,
      currentLevel: 1,
      status: 'Level 1 Complete',
      maxAdjustment: 10,
    },
    {
      employee: 'David Wilson',
      position: 'Officer',
      managerScore: 85.0,
      level1Score: 0,
      level1Adjustment: 0,
      level2Score: 0,
      level2Adjustment: 0,
      level3Score: 0,
      level3Adjustment: 0,
      currentLevel: 0,
      status: 'Pending Level 1',
      maxAdjustment: 10,
    },
  ];

  const moderationLevels = [
    { level: 'Level 1', moderator: 'HOD Review', maxAdjustment: '±10%' },
    { level: 'Level 2', moderator: 'Senior Management', maxAdjustment: '±10%' },
    { level: 'Level 3', moderator: 'Executive Review', maxAdjustment: '±10%' },
  ];

  const handleModerate = (employee: string) => {
    setSelectedEmployee(employee);
    setModerationDialogOpen(true);
  };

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
            Moderation Panel
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Three-level moderation process for performance evaluations
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
            <Chip label={moderationData.period} variant="outlined" />
            <Chip label={moderationData.department} variant="outlined" />
          </Box>
        </Box>
      </Box>

      <Alert severity="info" sx={{ mb: 3 }} icon={<Info />}>
        Each moderation level can adjust scores by a maximum of ±10%. Total cumulative adjustment across all three levels cannot exceed ±30%.
      </Alert>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Evaluations Pending Moderation
              </Typography>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Employee</TableCell>
                      <TableCell align="center">Manager Score</TableCell>
                      <TableCell align="center">Level 1</TableCell>
                      <TableCell align="center">Level 2</TableCell>
                      <TableCell align="center">Level 3</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell align="right">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {evaluations.map((evaluation, index) => (
                      <TableRow key={index} hover>
                        <TableCell>
                          <Typography variant="body2" fontWeight={600}>
                            {evaluation.employee}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {evaluation.position}
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          <Chip
                            label={`${evaluation.managerScore.toFixed(1)}%`}
                            size="small"
                            variant="outlined"
                          />
                        </TableCell>
                        <TableCell align="center">
                          {evaluation.level1Score > 0 ? (
                            <Box>
                              <Chip
                                label={`${evaluation.level1Score.toFixed(1)}%`}
                                size="small"
                                color="success"
                              />
                              <Typography variant="caption" color="text.secondary" display="block">
                                {evaluation.level1Adjustment > 0 ? '+' : ''}
                                {evaluation.level1Adjustment.toFixed(1)}%
                              </Typography>
                            </Box>
                          ) : (
                            <Chip label="Pending" size="small" />
                          )}
                        </TableCell>
                        <TableCell align="center">
                          {evaluation.level2Score > 0 ? (
                            <Box>
                              <Chip
                                label={`${evaluation.level2Score.toFixed(1)}%`}
                                size="small"
                                color="success"
                              />
                              <Typography variant="caption" color="text.secondary" display="block">
                                {evaluation.level2Adjustment > 0 ? '+' : ''}
                                {evaluation.level2Adjustment.toFixed(1)}%
                              </Typography>
                            </Box>
                          ) : (
                            <Chip label="Pending" size="small" />
                          )}
                        </TableCell>
                        <TableCell align="center">
                          {evaluation.level3Score > 0 ? (
                            <Box>
                              <Chip
                                label={`${evaluation.level3Score.toFixed(1)}%`}
                                size="small"
                                color="success"
                              />
                              <Typography variant="caption" color="text.secondary" display="block">
                                {evaluation.level3Adjustment > 0 ? '+' : ''}
                                {evaluation.level3Adjustment.toFixed(1)}%
                              </Typography>
                            </Box>
                          ) : (
                            <Chip label="Pending" size="small" />
                          )}
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={evaluation.status}
                            size="small"
                            color={
                              evaluation.status.includes('Complete')
                                ? 'success'
                                : 'warning'
                            }
                          />
                        </TableCell>
                        <TableCell align="right">
                          <Button
                            size="small"
                            variant="outlined"
                            onClick={() => handleModerate(evaluation.employee)}
                            disabled={evaluation.currentLevel >= 3}
                          >
                            Moderate
                          </Button>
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
                Moderation Statistics
              </Typography>
              <Grid container spacing={2} sx={{ mt: 1 }}>
                <Grid item xs={12} sm={4}>
                  <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'background.default', borderRadius: 2 }}>
                    <Typography variant="h4" fontWeight={600}>
                      {moderationData.totalEmployees}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Total Evaluations
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'success.light', borderRadius: 2 }}>
                    <Typography variant="h4" fontWeight={600} color="success.dark">
                      {moderationData.completed}
                    </Typography>
                    <Typography variant="body2" color="success.dark">
                      Completed
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'warning.light', borderRadius: 2 }}>
                    <Typography variant="h4" fontWeight={600} color="warning.dark">
                      {moderationData.pending}
                    </Typography>
                    <Typography variant="body2" color="warning.dark">
                      Pending
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Moderation Process
              </Typography>
              <Stepper orientation="vertical" activeStep={-1}>
                {moderationLevels.map((level, index) => (
                  <Step key={index}>
                    <StepLabel>
                      <Typography variant="body2" fontWeight={600}>
                        {level.level}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {level.moderator}
                      </Typography>
                      <Typography variant="caption" color="primary.main" display="block">
                        Max Adjustment: {level.maxAdjustment}
                      </Typography>
                    </StepLabel>
                  </Step>
                ))}
              </Stepper>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Moderation Rules
              </Typography>
              <Box sx={{ mt: 2 }}>
                <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                  <CheckCircle color="success" fontSize="small" />
                  <Typography variant="body2">
                    Each level can adjust by ±10%
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                  <CheckCircle color="success" fontSize="small" />
                  <Typography variant="body2">
                    Maximum cumulative adjustment: ±30%
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                  <CheckCircle color="success" fontSize="small" />
                  <Typography variant="body2">
                    Comments required for adjustments
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Warning color="warning" fontSize="small" />
                  <Typography variant="body2">
                    Sequential approval required
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Dialog open={moderationDialogOpen} onClose={() => setModerationDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Moderate Evaluation - {selectedEmployee}</DialogTitle>
        <DialogContent>
          <Alert severity="warning" sx={{ mb: 3 }}>
            You can adjust the score by a maximum of ±10% at this moderation level.
          </Alert>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Typography variant="caption" color="text.secondary">
                Current Score
              </Typography>
              <Typography variant="h5" fontWeight={600}>
                87.5%
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Moderated Score"
                type="number"
                defaultValue={87.5}
                inputProps={{ min: 77.5, max: 97.5, step: 0.1 }}
                helperText="Range: 77.5% - 97.5% (±10%)"
              />
            </Grid>
            <Grid item xs={12}>
              <Divider sx={{ my: 2 }} />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Moderation Comments"
                multiline
                rows={4}
                placeholder="Provide justification for the score adjustment..."
                required
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setModerationDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => setModerationDialogOpen(false)}>
            Submit Moderation
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
