import Head from 'next/head';
import { Container, Typography, Box, Card, CardContent, Grid, LinearProgress, Chip } from '@mui/material';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import AssessmentIcon from '@mui/icons-material/Assessment';
import Link from 'next/link';
import Button from '@mui/material/Button';
import Typography2 from '@mui/material/Typography';

function ScoreCard({ label, score }: { label: string; score: number }) {
  const color = score >= 75 ? 'success' : score >= 50 ? 'warning' : 'error';
  return (
    <Card sx={{ bgcolor: 'background.paper' }}>
      <CardContent>
        <Typography2 variant="h6">{label}</Typography2>
        <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
          <LinearProgress variant="determinate" value={score} color={color} sx={{ flex: 1, mr: 2 }} />
          <Chip label={`${score}/100`} color={color} size="small" />
        </Box>
      </CardContent>
    </Card>
  );
}

export default function Dashboard() {
  return (
    <>
      <Head>
        <title>Dashboard — AuditFlow</title>
      </Head>
      <AppBar position="static" sx={{ bgcolor: 'background.paper' }}>
        <Toolbar>
          <AssessmentIcon sx={{ color: 'primary.main', mr: 1 }} />
          <Typography2 variant="h6" sx={{ flexGrow: 1, color: 'primary.main' }}>
            AuditFlow
          </Typography2>
          <Button color="primary" component={Link} href="/audit/new">
            New Audit
          </Button>
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Typography2 variant="h4" sx={{ mb: 4, color: 'primary.main' }}>
          Compliance Dashboard
        </Typography2>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <ScoreCard label="EU AI Act" score={72} />
          </Grid>
          <Grid item xs={12} md={4}>
            <ScoreCard label="GDPR" score={65} />
          </Grid>
          <Grid item xs={12} md={4}>
            <ScoreCard label="Overall" score={68} />
          </Grid>
          <Grid item xs={12}>
            <Card sx={{ bgcolor: 'background.paper' }}>
              <CardContent>
                <Typography2 variant="h6" sx={{ mb: 2 }}>
                  Recent Audits
                </Typography2>
                <Typography2 color="text.secondary">
                  No audits yet. Start your first compliance audit.
                </Typography2>
                <Button variant="contained" color="primary" sx={{ mt: 2 }} component={Link} href="/audit/new">
                  Start Audit
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </>
  );
}
