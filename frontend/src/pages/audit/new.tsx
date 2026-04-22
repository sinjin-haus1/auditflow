import Head from 'next/head';
import { useState } from 'react';
import { Container, Typography, Box, TextField, Button, Card, CardContent, MenuItem, Stepper, Step, StepLabel } from '@mui/material';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import AssessmentIcon from '@mui/icons-material/Assessment';
import Link from 'next/link';
import Typography2 from '@mui/material/Typography';
import Alert from '@mui/material/Alert';

const steps = ['Company Info', 'AI Features', 'Data Handling', 'Review'];

const dataTypeOptions = [
  'Name/Email',
  'Phone Number',
  'Address',
  'Payment Info',
  'Location/GPS',
  'Biometric',
  'Health/Medical',
  'Financial',
  'Social Media',
  'Browsing Behavior',
  'IP Address',
  'Device ID',
];

export default function NewAudit() {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    companyName: '',
    website: '',
    productDescription: '',
    aiFeatures: '',
    processesPersonalData: false,
    dataTypes: [] as string[],
    userCount: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleNext = () => setActiveStep((prev) => prev + 1);
  const handleBack = () => setActiveStep((prev) => prev - 1);

  const handleSubmit = () => {
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <>
        <Head><title>Audit Submitted — AuditFlow</title></Head>
        <AppBar position="static" sx={{ bgcolor: 'background.paper' }}>
          <Toolbar>
            <AssessmentIcon sx={{ color: 'primary.main', mr: 1 }} />
            <Typography2 variant="h6" sx={{ flexGrow: 1, color: 'primary.main' }}>AuditFlow</Typography2>
          </Toolbar>
        </AppBar>
        <Container maxWidth="sm" sx={{ mt: 8, textAlign: 'center' }}>
          <Alert severity="success" sx={{ mb: 3 }}>
            Audit submitted! Your compliance report is being generated.
          </Alert>
          <Button component={Link} href="/dashboard" variant="contained" color="primary">
            View Dashboard
          </Button>
        </Container>
      </>
    );
  }

  return (
    <>
      <Head><title>New Audit — AuditFlow</title></Head>
      <AppBar position="static" sx={{ bgcolor: 'background.paper' }}>
        <Toolbar>
          <AssessmentIcon sx={{ color: 'primary.main', mr: 1 }} />
          <Typography2 variant="h6" sx={{ flexGrow: 1, color: 'primary.main' }}>AuditFlow</Typography2>
          <Button color="primary" component={Link} href="/dashboard">Dashboard</Button>
        </Toolbar>
      </AppBar>
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Typography2 variant="h4" sx={{ mb: 4, color: 'primary.main' }}>New Compliance Audit</Typography2>
        <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}><StepLabel>{label}</StepLabel></Step>
          ))}
        </Stepper>
        <Card sx={{ bgcolor: 'background.paper', p: 2 }}>
          <CardContent>
            {activeStep === 0 && (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <TextField
                  label="Company Name"
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  fullWidth
                />
                <TextField
                  label="Website"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  fullWidth
                />
                <TextField
                  label="Product Description"
                  value={formData.productDescription}
                  onChange={(e) => setFormData({ ...formData, productDescription: e.target.value })}
                  multiline
                  rows={3}
                  fullWidth
                />
              </Box>
            )}
            {activeStep === 1 && (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Typography2 variant="body1" sx={{ mb: 1 }}>
                  Describe your AI features (one per line)
                </Typography2>
                <TextField
                  label="AI Features"
                  value={formData.aiFeatures}
                  onChange={(e) => setFormData({ ...formData, aiFeatures: e.target.value })}
                  multiline
                  rows={5}
                  fullWidth
                  helperText="e.g., AI chatbot, facial recognition, content moderation, recommendation engine"
                />
              </Box>
            )}
            {activeStep === 2 && (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <TextField
                  select
                  label="Do you process personal data?"
                  value={formData.processesPersonalData ? 'yes' : 'no'}
                  onChange={(e) => setFormData({ ...formData, processesPersonalData: e.target.value === 'yes' })}
                  fullWidth
                >
                  <MenuItem value="no">No</MenuItem>
                  <MenuItem value="yes">Yes</MenuItem>
                </TextField>
                <TextField
                  select
                  label="Approximate User Count"
                  value={formData.userCount}
                  onChange={(e) => setFormData({ ...formData, userCount: e.target.value })}
                  fullWidth
                >
                  {['< 100', '100 - 1,000', '1,000 - 10,000', '10,000 - 100,000', '100,000+'].map((v) => (
                    <MenuItem key={v} value={v}>{v}</MenuItem>
                  ))}
                </TextField>
              </Box>
            )}
            {activeStep === 3 && (
              <Box>
                <Typography2 variant="h6" sx={{ mb: 2 }}>Review Your Audit</Typography2>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  <Typography2><strong>Company:</strong> {formData.companyName}</Typography2>
                  <Typography2><strong>Website:</strong> {formData.website}</Typography2>
                  <Typography2><strong>Description:</strong> {formData.productDescription}</Typography2>
                  <Typography2><strong>AI Features:</strong> {formData.aiFeatures}</Typography2>
                  <Typography2><strong>Processes Personal Data:</strong> {formData.processesPersonalData ? 'Yes' : 'No'}</Typography2>
                  <Typography2><strong>User Count:</strong> {formData.userCount}</Typography2>
                </Box>
              </Box>
            )}
            <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
              <Button disabled={activeStep === 0} onClick={handleBack} variant="outlined" color="primary">
                Back
              </Button>
              <Box sx={{ flex: 1 }} />
              {activeStep < steps.length - 1 ? (
                <Button onClick={handleNext} variant="contained" color="primary">
                  Next
                </Button>
              ) : (
                <Button onClick={handleSubmit} variant="contained" color="secondary">
                  Submit Audit
                </Button>
              )}
            </Box>
          </CardContent>
        </Card>
      </Container>
    </>
  );
}
