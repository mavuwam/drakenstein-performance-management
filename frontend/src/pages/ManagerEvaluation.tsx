import React, { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Rating,
  Chip,
  Alert,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import { ArrowBack, Save, Send, Warning } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

export const ManagerEvaluation: React.FC = () => {
  const navigate = useNavigate();
  const [commentDialogOpen, setCommentDialogOpen] = useState(false);
  const [selectedKPI, setSelectedKPI] = useState<string>('');

  const evaluationData = {
    employee: 'Sarah Johnson',
    position: 'Senior Manager',
    department: 'Finance',
    period: 'H2 2026',
    supervisor: 'Michael Brown',
    selfScore: 87.5,
  };

  const kpiComparison = [
    {
      code: 'FIN-KPI-001',
      description: 'Budget Expenditure Variance',
      target: 3,
      achievement: 2.8,
      weight: 15,
      selfScore: 93.3,
      managerScore: 93.3,
      difference: 0,
      managerComment: '',
    },
    {
      code: 'FIN-KPI-002',
      description: 'Revenue Collection Rate',
      target: 95,
      achievement: 96,
      weight: 20,
      selfScore: 101.1,
      managerScore: 95.0,
      difference: -6.1,
      managerComment: '',
    },
    {
      code: 'FIN-KPI-003',
      description: 'Debt to Revenue Ratio',
      target: 45,
      achievement: 42,
      weight: 15,
      selfScore: 93.3,
      managerScore: 93.3,
      difference: 0,
      managerComment: '',
    },
  ];

  const competencyComparison = [
    { name: 'Leadership', weight: 10, selfRating: 4, managerRating: 4, selfScore: 80, managerScore: 80, difference: 0 },
    { name: 'Communication', weight: 10, selfRating: 5, managerRating: 4, selfScore: 100, managerScore: 80, difference: -20 },
    { name: 'Problem Solving', weight: 8, selfRating: 4, managerRating: 4, selfScore: 80, managerScore: 80, difference: 0 },
    { name: 'Teamwork', weight: 7, selfRating: 5, managerRating: 5, selfScore: 100, managerScore: 100, difference: 0 },
    { name: 'Innovation', weight: 5, selfRating: 3, managerRating: 4, selfScore: 60, managerScore: 80, difference: 20 },
  ];

  const handleScoreChange = (index: number, newScore: number, type: 'kpi' | 'competency') => {
    if (type === 'kpi' && kpiComparison[index]) {
      const diff = Math.abs(newScore - kpiComparison[index].selfScore);
      
      if (diff > 10) {
        setSelectedKPI(kpiComparison[index].code);
        setCommentDialogOpen(true);
      }
      
      kpiComparison[index].managerScore = newScore;
      kpiComparison[index].difference = newScore - kpiComparison[index].selfScore;
    }
  };

  const calculateOverallScore = (useManager: boolean) => {
    let totalScore = 0;
    let totalWeight = 0;

    kpiComparison.forEach((kpi) => {
      const score = useManager ? kpi.managerScore : kpi.selfScore;
      totalScore += score * (kpi.weight / 100);
      totalWeight += kpi.weight;
    });

    competencyComparison.forEach((comp) => {
      const score = useManager ? comp.managerScore : comp.selfScore;
      totalScore += score * (comp.weight / 100);
      totalWeight += comp.weight;
    });

    return totalWeight > 0 ? totalScore : 0;
  };

  const managerScore = calculateOverallScore(true);
  const scoreDifference = managerScore - evaluationData.selfScore;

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
            Manager Evaluation
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {evaluationData.employee} • {evaluationData.position}
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
            <Chip label={evaluationData.period} variant="outlined" />
            <Chip label={evaluationData.department} variant="outlined" />
          </Box>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button variant="outlined" startIcon={<Save />}>
            Save Draft
          </Button>
          <Button variant="contained" startIcon={<Send />}>
            Submit Evaluation
          </Button>
        </Box>
      </Box>

      <Alert severity="warning" sx={{ mb: 3 }} icon={<Warning />}>
        Scores that differ by more than 10% from the employee's self-assessment require a comment explaining the difference.
      </Alert>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                KPI Performance Comparison
              </Typography>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>KPI</TableCell>
                      <TableCell align="center">Target</TableCell>
                      <TableCell align="center">Actual</TableCell>
                      <TableCell align="center">Self Score</TableCell>
                      <TableCell align="center">Manager Score</TableCell>
                      <TableCell align="center">Difference</TableCell>
                      <TableCell>Comment</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {kpiComparison.map((kpi, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          <Typography variant="body2" fontWeight={600}>
                            {kpi.code}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {kpi.description}
                          </Typography>
                        </TableCell>
                        <TableCell align="center">{kpi.target}</TableCell>
                        <TableCell align="center">
                          <Typography variant="body2" fontWeight={600}>
                            {kpi.achievement}
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          <Chip
                            label={`${kpi.selfScore.toFixed(1)}%`}
                            size="small"
                            variant="outlined"
                          />
                        </TableCell>
                        <TableCell align="center">
                          <TextField
                            size="small"
                            type="number"
                            defaultValue={kpi.managerScore}
                            onChange={(e) => handleScoreChange(index, parseFloat(e.target.value), 'kpi')}
                            sx={{ width: 80 }}
                            inputProps={{ min: 0, max: 100, step: 0.1 }}
                          />
                        </TableCell>
                        <TableCell align="center">
                          <Chip
                            label={`${kpi.difference > 0 ? '+' : ''}${kpi.difference.toFixed(1)}%`}
                            size="small"
                            color={
                              Math.abs(kpi.difference) > 10
                                ? 'error'
                                : Math.abs(kpi.difference) > 5
                                ? 'warning'
                                : 'default'
                            }
                          />
                        </TableCell>
                        <TableCell>
                          <TextField
                            size="small"
                            placeholder={Math.abs(kpi.difference) > 10 ? 'Required' : 'Optional'}
                            fullWidth
                            multiline
                            rows={1}
                            error={Math.abs(kpi.difference) > 10 && !kpi.managerComment}
                          />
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
                Competency Assessment Comparison
              </Typography>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Competency</TableCell>
                      <TableCell align="center">Self Rating</TableCell>
                      <TableCell align="center">Manager Rating</TableCell>
                      <TableCell align="center">Self Score</TableCell>
                      <TableCell align="center">Manager Score</TableCell>
                      <TableCell align="center">Difference</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {competencyComparison.map((comp, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          <Typography variant="body2" fontWeight={600}>
                            {comp.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Weight: {comp.weight}%
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          <Rating value={comp.selfRating} readOnly max={5} size="small" />
                        </TableCell>
                        <TableCell align="center">
                          <Rating
                            value={comp.managerRating}
                            onChange={(_event, newValue) => {
                              if (competencyComparison[index]) {
                                competencyComparison[index].managerRating = newValue || 0;
                                competencyComparison[index].managerScore = ((newValue || 0) / 5) * 100;
                                competencyComparison[index].difference =
                                  competencyComparison[index].managerScore - comp.selfScore;
                              }
                            }}
                            max={5}
                            size="small"
                          />
                        </TableCell>
                        <TableCell align="center">
                          <Chip
                            label={`${comp.selfScore}%`}
                            size="small"
                            variant="outlined"
                          />
                        </TableCell>
                        <TableCell align="center">
                          <Chip
                            label={`${comp.managerScore}%`}
                            size="small"
                            color="primary"
                          />
                        </TableCell>
                        <TableCell align="center">
                          <Chip
                            label={`${comp.difference > 0 ? '+' : ''}${comp.difference}%`}
                            size="small"
                            color={
                              Math.abs(comp.difference) > 20
                                ? 'error'
                                : Math.abs(comp.difference) > 10
                                ? 'warning'
                                : 'default'
                            }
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
                Score Comparison
              </Typography>
              <Box sx={{ mb: 3 }}>
                <Typography variant="caption" color="text.secondary">
                  Employee Self Score
                </Typography>
                <Typography variant="h4" fontWeight={600} color="text.secondary">
                  {evaluationData.selfScore.toFixed(1)}%
                </Typography>
              </Box>
              <Divider sx={{ my: 2 }} />
              <Box sx={{ mb: 3 }}>
                <Typography variant="caption" color="text.secondary">
                  Manager Score
                </Typography>
                <Typography variant="h4" fontWeight={600} color="primary.main">
                  {managerScore.toFixed(1)}%
                </Typography>
                <Chip
                  label={
                    managerScore >= 90
                      ? 'Outstanding'
                      : managerScore >= 80
                      ? 'Exceeds Expectations'
                      : managerScore >= 70
                      ? 'Meets Expectations'
                      : 'Needs Improvement'
                  }
                  color={
                    managerScore >= 90
                      ? 'success'
                      : managerScore >= 70
                      ? 'primary'
                      : 'warning'
                  }
                  sx={{ mt: 2 }}
                />
              </Box>
              <Divider sx={{ my: 2 }} />
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Difference
                </Typography>
                <Typography
                  variant="h5"
                  fontWeight={600}
                  color={scoreDifference >= 0 ? 'success.main' : 'error.main'}
                >
                  {scoreDifference > 0 ? '+' : ''}
                  {scoreDifference.toFixed(1)}%
                </Typography>
              </Box>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Overall Comments
              </Typography>
              <TextField
                fullWidth
                multiline
                rows={8}
                placeholder="Provide overall feedback on the employee's performance..."
                sx={{ mt: 2 }}
              />
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Dialog open={commentDialogOpen} onClose={() => setCommentDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Comment Required</DialogTitle>
        <DialogContent>
          <Alert severity="warning" sx={{ mb: 2 }}>
            The score difference for {selectedKPI} exceeds 10%. Please provide a comment explaining the difference.
          </Alert>
          <TextField
            fullWidth
            multiline
            rows={4}
            label="Comment"
            placeholder="Explain why your score differs significantly from the employee's self-assessment..."
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCommentDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => setCommentDialogOpen(false)}>
            Save Comment
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
