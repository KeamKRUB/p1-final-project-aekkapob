'use client'

import { Container, Typography, Box, Paper } from '@mui/material'

export default function PrivacyPolicyPage() {
  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Paper elevation={2} sx={{ p: 6 }}>
        <Typography variant="h2" component="h1" sx={{ mb: 4, fontWeight: 600 }}>
          Privacy Policy
        </Typography>
        
        <Typography variant="body2" sx={{ mb: 4, color: 'text.secondary' }}>
          Last updated: {new Date().getFullYear()}-{String(new Date().getMonth() + 1).padStart(2, '0')}-{String(new Date().getDate()).padStart(2, '0')}
        </Typography>

        <Box sx={{ '& h3': { mt: 4, mb: 2, fontWeight: 600 }, '& p': { mb: 2, lineHeight: 1.7 } }}>
          <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
            Information We Collect
          </Typography>
          
          <Typography variant="h5" component="h3">
            Personal Information
          </Typography>
          <Typography variant="body1">
            We collect information you provide directly to us, such as when you create an account, 
            make a purchase, subscribe to our newsletter, or contact us for support. This may include 
            your name, email address, phone number, and payment information.
          </Typography>

          <Typography variant="h5" component="h3">
            Automatically Collected Information
          </Typography>
          <Typography variant="body1">
            We automatically collect certain information about your device and how you interact with 
            our services, including your IP address, browser type, operating system, referring URLs, 
            and pages visited.
          </Typography>

          <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
            How We Use Your Information
          </Typography>
          <Typography variant="body1">
            We use the information we collect to:
          </Typography>
          <ul>
            <li>Provide, maintain, and improve our services</li>
            <li>Process transactions and send related information</li>
            <li>Send you technical notices and support messages</li>
            <li>Communicate with you about products, services, and events</li>
            <li>Monitor and analyze trends and usage</li>
          </ul>

          <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
            Information Sharing
          </Typography>
          <Typography variant="body1">
            We do not sell, trade, or rent your personal information to third parties. We may share 
            your information in certain limited circumstances, such as:
          </Typography>
          <ul>
            <li>With your consent</li>
            <li>To comply with legal obligations</li>
            <li>To protect our rights and safety</li>
            <li>With service providers who assist us in operating our business</li>
          </ul>

          <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
            Data Security
          </Typography>
          <Typography variant="body1">
            We implement appropriate technical and organizational measures to protect your personal 
            information against unauthorized access, alteration, disclosure, or destruction.
          </Typography>

          <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
            Your Rights
          </Typography>
          <Typography variant="body1">
            You have the right to access, update, or delete your personal information. You may also 
            opt out of certain communications from us. To exercise these rights, please contact us 
            using the information provided below.
          </Typography>

          <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
            Contact Us
          </Typography>
          <Typography variant="body1">
            If you have any questions about this Privacy Policy, please contact us at:
          </Typography>
          <Typography variant="body1" sx={{ mt: 2 }}>
            Email: privacy@aekkapob.com<br />
            Phone: +1 (555) 123-4567<br />
            Address: Aekkapob Real Estate, 123 Luxury St, Dream City, Country
          </Typography>
        </Box>
      </Paper>
    </Container>
  )
}