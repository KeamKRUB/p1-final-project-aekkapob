'use client'

import { Container, Typography, Box, Paper } from '@mui/material'

export default function TermsOfServicePage() {
  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Paper elevation={2} sx={{ p: 6 }}>
        <Typography variant="h2" component="h1" sx={{ mb: 4, fontWeight: 600 }}>
          Terms of Service
        </Typography>
        
        <Typography variant="body2" sx={{ mb: 4, color: 'text.secondary' }}>
          Last updated: {new Date().toLocaleDateString()}
        </Typography>

        <Box sx={{ '& h3': { mt: 4, mb: 2, fontWeight: 600 }, '& p': { mb: 2, lineHeight: 1.7 } }}>
          <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
            Acceptance of Terms
          </Typography>
          <Typography variant="body1">
            By accessing and using Aekkapob Real Estate services, you accept and agree to be bound by 
            the terms and provision of this agreement. If you do not agree to abide by the above, 
            please do not use this service.
          </Typography>

          <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
            Use License
          </Typography>
          <Typography variant="body1">
            Permission is granted to temporarily download one copy of the materials on Aekkapob Real Estate's 
            website for personal, non-commercial transitory viewing only. This is the grant of a license, 
            not a transfer of title, and under this license you may not:
          </Typography>
          <ul>
            <li>Modify or copy the materials</li>
            <li>Use the materials for any commercial purpose or for any public display</li>
            <li>Attempt to reverse engineer any software contained on the website</li>
            <li>Remove any copyright or other proprietary notations from the materials</li>
          </ul>

          <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
            User Accounts
          </Typography>
          <Typography variant="body1">
            When you create an account with us, you must provide information that is accurate, complete, 
            and current at all times. You are responsible for safeguarding the password and for all 
            activities that occur under your account.
          </Typography>

          <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
            Property Listings
          </Typography>
          <Typography variant="body1">
            All property information is provided for informational purposes only. While we strive to 
            ensure accuracy, we make no warranties about the completeness, reliability, and accuracy 
            of this information. Any action you take upon the information is strictly at your own risk.
          </Typography>

          <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
            Investment Risks
          </Typography>
          <Typography variant="body1">
            Real estate investments carry inherent risks. Past performance does not guarantee future 
            results. You should consult with qualified professionals before making any investment decisions. 
            Aekkapob Real Estate is not responsible for any investment losses.
          </Typography>

          <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
            Prohibited Uses
          </Typography>
          <Typography variant="body1">
            You may not use our service:
          </Typography>
          <ul>
            <li>For any unlawful purpose or to solicit others to perform unlawful acts</li>
            <li>To violate any international, federal, provincial, or state regulations, rules, laws, or local ordinances</li>
            <li>To infringe upon or violate our intellectual property rights or the intellectual property rights of others</li>
            <li>To harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate</li>
            <li>To submit false or misleading information</li>
          </ul>

          <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
            Limitation of Liability
          </Typography>
          <Typography variant="body1">
            In no event shall Aekkapob Real Estate or its suppliers be liable for any damages 
            (including, without limitation, damages for loss of data or profit, or due to business 
            interruption) arising out of the use or inability to use the materials on our website.
          </Typography>

          <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
            Modifications
          </Typography>
          <Typography variant="body1">
            Aekkapob Real Estate may revise these terms of service at any time without notice. 
            By using this website, you are agreeing to be bound by the then current version of 
            these terms of service.
          </Typography>

          <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
            Contact Information
          </Typography>
          <Typography variant="body1">
            If you have any questions about these Terms of Service, please contact us at:
          </Typography>
          <Typography variant="body1" sx={{ mt: 2 }}>
            Email: legal@aekkapob.com<br />
            Phone: +1 (555) 123-4567<br />
            Address: Aekkapob Real Estate, 123 Luxury St, Dream City, Country
          </Typography>
        </Box>
      </Paper>
    </Container>
  )
}