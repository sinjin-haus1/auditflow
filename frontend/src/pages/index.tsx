import Head from 'next/head';
import { Container, Box, Typography, Button, AppBar, Toolbar } from '@mui/material';
import AssessmentIcon from '@mui/icons-material/Assessment';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <Head>
        <title>AuditFlow — AI Compliance Audit</title>
        <meta name="description" content="EU AI Act & GDPR compliance auditing for AI startups" />
      </Head>
      <AppBar position="static" sx={{ bgcolor: 'background.paper' }}>
        <Toolbar>
          <AssessmentIcon sx={{ color: 'primary.main', mr: 1 }} />
          <Typography variant="h6" sx={{ flexGrow: 1, color: 'primary.main' }}>
            AuditFlow
          </Typography>
          <Button color="primary" component={Link} href="/dashboard">
            Dashboard
          </Button>
        </Toolbar>
      </AppBar>
      <Container maxWidth="md">
        <Box sx={{ my: 8, textAlign: 'center' }}>
          <Typography variant="h2" sx={{ mb: 2, color: 'primary.main' }}>
            AI Compliance Auditing
          </Typography>
          <Typography variant="h5" sx={{ mb: 4, color: 'text.secondary' }}>
            EU AI Act + GDPR gap analysis for AI startups
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', mt: 4 }}>
            <Button variant="contained" color="primary" size="large" component={Link} href="/audit/new">
              Start New Audit
            </Button>
            <Button variant="outlined" color="primary" size="large" component={Link} href="/dashboard">
              View Dashboard
            </Button>
          </Box>
        </Box>
      </Container>
    </>
  );
}
