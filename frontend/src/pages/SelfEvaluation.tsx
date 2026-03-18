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
} from '@mui/material';
import { ArrowBack, Save, Send } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

export const SelfEvaluation: React.FC = () => {
  const navigate = useNavigate();
  const [overallScore, setOverallScore] = useState(0);

  const evaluationData = {
    employee: 'Sarah Johnson',
    position: 'Senior Manager',
    department: 'Finance',
    period: 'H2 2026',
    supervisor: 'Michael Brown',
  };

  const kpiScores = [
    {
      code: 'FIN-KPI-001',
      description: 'Budget Expenditure Variance',
      target: 3,
      achievement: 2.8,
      weight: 15,
      score: 0,
      evidence: '',
    },
    {
      code: 'FIN-KPI-002',
      description: 'Revenue Collection Rate',
      target: 95,
      achievement: 96,
      weight: 20,
      score: 0,
      evidence: '',
    },
    {
      code: 'FIN-KPI-003',
      description: 'Debt to Revenue Ratio',
      target: 45,
      achievement: 42,
      weight: 15,
      score: 0,
      evidence: '',
    },
  ];

  const competencies = [
    { name: 'Leadership', rating: 0, weight: 10, comment: '' },
    { name: 'Communication', rating: 0, weight: 10, comment: '' },
    { name: 'Problem Solving', rating: 0, weight: 8, comment: '' },
    { name: 'Teamwork', rating: 0, weight: 7, comment: '' },
    { name: 'Innovation', rating: 0, weight: 5, comment: '' },
  ];

  const calculateKPIScore = (achievement: number, target: number, isLowerBetter = false) => {
    if (isLowerBetter) {
      return target > 0 ? Math.min((target / achievement) * 100, 100) : 0;
    }
    return target > 0 ? Math.min((achievement / target) * 100, 100) : 0;
  };

  const calculateCompetencyScore = (rating: number) => {
    return (rating / 5) * 100;
  };

  React.useEffect(() => {
    let totalScore = 0;
    let totalWeight = 0;

    kpiScores.forEach((kpi) => {
      const score = calculateKPIScore(kpi.achievement, kpi.target, kpi.code === 'FIN-KPI-001');
      totalScore += score * (kpi.weight / 100);
      totalWeight += kpi.weight;
    });

    competencies.forEach((comp) => {
      const score = calculateCompetencyScore(comp.rating);
      totalScore += score * (comp.weight / 100);
      totalWeight += comp.weight;
    });

    setOverallScore(totalWeight > 0 ? totalScore : 0);
  }, []);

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
            Self Evaluation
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

      <Alert severity="info" sx={{ mb: 3 }}>
        Complete your self-evaluation by rating your performance on KPIs and competencies. 
        KPI scores are calculated as (Achievement / Target) × 100. Competency scores are (Rating / 5) × 100.
      </Alert>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                KPI Performance (50% Weight)
              </Typography>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>KPI</TableCell>
                      <TableCell align="center">Target</TableCell>
                      <TableCell align="center">Achievement</TableCell>
                      <TableCell align="center">Score</TableCell>
                      <TableCell align="center">Weight</TableCell>
                      <TableCell>Evidence</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {kpiScores.map((kpi, index) => {
                      const score = calculateKPIScore(
                        kpi.achievement,
                        kpi.target,
                        kpi.code === 'FIN-KPI-001'
                      );
                      return (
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
                              label={`${score.toFixed(1)}%`}
                              size="small"
                              color={score >= 90 ? 'success' : score >= 70 ? 'warning' : 'error'}
                            />
                          </TableCell>
                          <TableCell align="center">{kpi.weight}%</TableCell>
                          <TableCell>
                            <TextField
                              size="small"
                              placeholder="Add evidence..."
                              fullWidth
                              multiline
                              rows={1}
                            />
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Competency Assessment (50% Weight)
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Rate yourself on a scale of 1-5 for each competency
              </Typography>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Competency</TableCell>
                      <TableCell align="center">Rating (1-5)</TableCell>
                      <TableCell align="center">Score</TableCell>
                      <TableCell align="center">Weight</TableCell>
                      <TableCell>Comments</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {competencies.map((comp, index) => {
                      const score = calculateCompetencyScore(comp.rating);
                      return (
                        <TableRow key={index}>
                          <TableCell>
                            <Typography variant="body2" fontWeight={600}>
                              {comp.name}
                            </Typography>
                          </TableCell>
                          <TableCell align="center">
                            <Rating
                              value={comp.rating}
                              onChange={(_event, newValue) => {
                                if (competencies[index]) {
                                  competencies[index].rating = newValue || 0;
                                }
                              }}
                              max={5}
                            />
                          </TableCell>
                          <TableCell align="center">
                            <Chip
                              label={`${score.toFixed(1)}%`}
                              size="small"
                              color={score >= 80 ? 'success' : score >= 60 ? 'warning' : 'error'}
                            />
                          </TableCell>
                          <TableCell align="center">{comp.weight}%</TableCell>
                          <TableCell>
                            <TextField
                              size="small"
                              placeholder="Add comments..."
                              fullWidth
                              multiline
                              rows={1}
                            />
                          </TableCell>
                        </TableRow>
                      );
                    })}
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
                Overall Score
              </Typography>
              <Box sx={{ textAlign: 'center', py: 3 }}>
                <Typography variant="h2" fontWeight={600} color="primary.main">
                  {overallScore.toFixed(1)}%
                </Typography>
                <Chip
                  label={
                    overallScore >= 90
                      ? 'Outstanding'
                      : overallScore >= 80
                      ? 'Exceeds Expectations'
                      : overallScore >= 70
                      ? 'Meets Expectations'
                      : 'Needs Improvement'
                  }
                  color={
                    overallScore >= 90
                      ? 'success'
                      : overallScore >= 70
                      ? 'primary'
                      : 'warning'
                  }
                  sx={{ mt: 2 }}
                />
              </Box>
              <Divider sx={{ my: 2 }} />
              <Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">KPI Performance</Typography>
                  <Typography variant="body2" fontWeight={600}>
                    50%
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Competencies</Typography>
                  <Typography variant="body2" fontWeight={600}>
                    50%
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Evaluation Details
              </Typography>
              <Box sx={{ mt: 2 }}>
                <Typography variant="caption" color="text.secondary">
                  Employee
                </Typography>
                <Typography variant="body2" fontWeight={600} gutterBottom>
                  {evaluationData.employee}
                </Typography>

                <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
                  Supervisor
                </Typography>
                <Typography variant="body2" fontWeight={600} gutterBottom>
                  {evaluationData.supervisor}
                </Typography>

                <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
                  Period
                </Typography>
                <Typography variant="body2" fontWeight={600} gutterBottom>
                  {evaluationData.period}
                </Typography>

                <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
                  Status
                </Typography>
                <Chip label="In Progress" size="small" color="primary" />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};
