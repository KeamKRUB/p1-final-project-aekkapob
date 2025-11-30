'use client'

import { Container, Typography, Box, Paper } from '@mui/material'

export default function CompliancePage() {
  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Paper elevation={2} sx={{ p: 6 }}>
        <Typography variant="h2" component="h1" sx={{ mb: 4, fontWeight: 600 }}>
          Compliance
        </Typography>
        
        <Typography variant="body2" sx={{ mb: 4, color: 'text.secondary' }}>
          Last updated: {new Date().toLocaleDateString()}
        </Typography>

        <Box sx={{ '& h3': { mt: 4, mb: 2, fontWeight: 600 }, '& p': { mb: 2, lineHeight: 1.7 } }}>
          <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
            Regulatory Compliance
          </Typography>
          <Typography variant="body1">
            Aekkapob Real Estate is committed to conducting business in accordance with all applicable 
            laws, regulations, and industry standards. We maintain the highest standards of integrity 
            and transparency in all our operations.
          </Typography>

          <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
            Data Protection Compliance
          </Typography>
          
          <Typography variant="h5" component="h3">
            GDPR Compliance
          </Typography>
          <Typography variant="body1">
            We comply with the General Data Protection Regulation (GDPR) for all European Union 
            residents. This includes:
          </Typography>
          <ul>
            <li>Lawful basis for processing personal data</li>
            <li>Data subject rights including access, rectification, and erasure</li>
            <li>Data protection by design and by default</li>
            <li>Data breach notification procedures</li>
            <li>Regular data protection impact assessments</li>
          </ul>

          <Typography variant="h5" component="h3">
            CCPA Compliance
          </Typography>
          <Typography variant="body1">
            We comply with the California Consumer Privacy Act (CCPA) for California residents, 
            providing rights to:
          </Typography>
          <ul>
            <li>Know what personal information is collected</li>
            <li>Delete personal information</li>
            <li>Opt-out of the sale of personal information</li>
            <li>Non-discrimination for exercising privacy rights</li>
          </ul>

          <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
            Financial Regulations
          </Typography>
          <Typography variant="body1">
            As a real estate and investment platform, we comply with relevant financial regulations:
          </Typography>
          <ul>
            <li>Anti-Money Laundering (AML) requirements</li>
            <li>Know Your Customer (KYC) procedures</li>
            <li>Securities and Exchange Commission (SEC) guidelines</li>
            <li>Real Estate Settlement Procedures Act (RESPA)</li>
            <li>Fair Housing Act compliance</li>
          </ul>

          <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
            Security Standards
          </Typography>
          
          <Typography variant="h5" component="h3">
            Information Security
          </Typography>
          <Typography variant="body1">
            We implement industry-standard security measures including:
          </Typography>
          <ul>
            <li>SSL/TLS encryption for data transmission</li>
            <li>AES-256 encryption for data storage</li>
            <li>Multi-factor authentication systems</li>
            <li>Regular security audits and penetration testing</li>
            <li>Employee security training programs</li>
          </ul>

          <Typography variant="h5" component="h3">
            Payment Card Industry (PCI) Compliance
          </Typography>
          <Typography variant="body1">
            All payment processing is handled in compliance with PCI DSS standards to ensure 
            the secure handling of credit card information.
          </Typography>

          <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
            Accessibility Compliance
          </Typography>
          <Typography variant="body1">
            We are committed to making our platform accessible to all users and comply with:
          </Typography>
          <ul>
            <li>Web Content Accessibility Guidelines (WCAG) 2.1 Level AA</li>
            <li>Americans with Disabilities Act (ADA) requirements</li>
            <li>Section 508 of the Rehabilitation Act</li>
          </ul>

          <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
            Environmental Compliance
          </Typography>
          <Typography variant="body1">
            We are committed to environmental responsibility and comply with:
          </Typography>
          <ul>
            <li>Environmental impact assessment requirements</li>
            <li>Green building standards and certifications</li>
            <li>Energy efficiency regulations</li>
            <li>Sustainable development practices</li>
          </ul>

          <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
            Audit and Monitoring
          </Typography>
          <Typography variant="body1">
            We conduct regular compliance audits and monitoring activities:
          </Typography>
          <ul>
            <li>Annual third-party compliance audits</li>
            <li>Continuous monitoring of regulatory changes</li>
            <li>Internal compliance training and assessments</li>
            <li>Incident reporting and remediation procedures</li>
          </ul>

          <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
            Reporting Violations
          </Typography>
          <Typography variant="body1">
            If you become aware of any potential compliance violations, please report them 
            immediately through our secure reporting channels. We maintain a strict non-retaliation 
            policy for good faith reports.
          </Typography>

          <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
            Contact Us
          </Typography>
          <Typography variant="body1">
            For compliance-related inquiries, please contact our Compliance Officer:
          </Typography>
          <Typography variant="body1" sx={{ mt: 2 }}>
            Email: compliance@aekkapob.com<br />
            Phone: +1 (555) 123-4567<br />
            Address: Aekkapob Real Estate, 123 Luxury St, Dream City, Country
          </Typography>
        </Box>
      </Paper>
    </Container>
  )
}