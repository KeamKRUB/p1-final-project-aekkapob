'use client'

import { Container, Typography, Box, Paper } from '@mui/material'

export default function CookiePolicyPage() {
  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Paper elevation={2} sx={{ p: 6 }}>
        <Typography variant="h2" component="h1" sx={{ mb: 4, fontWeight: 600 }}>
          Cookie Policy
        </Typography>
        
        <Typography variant="body2" sx={{ mb: 4, color: 'text.secondary' }}>
          Last updated: {new Date().toLocaleDateString()}
        </Typography>

        <Box sx={{ '& h3': { mt: 4, mb: 2, fontWeight: 600 }, '& p': { mb: 2, lineHeight: 1.7 } }}>
          <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
            What Are Cookies
          </Typography>
          <Typography variant="body1">
            Cookies are small text files that are placed on your computer or mobile device when you 
            visit our website. They are widely used to make websites work more efficiently and to 
            provide information to website owners.
          </Typography>

          <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
            How We Use Cookies
          </Typography>
          <Typography variant="body1">
            We use cookies to:
          </Typography>
          <ul>
            <li>Remember your preferences and settings</li>
            <li>Understand how you use our website</li>
            <li>Improve your browsing experience</li>
            <li>Provide personalized content and advertisements</li>
            <li>Analyze website traffic and performance</li>
          </ul>

          <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
            Types of Cookies We Use
          </Typography>
          
          <Typography variant="h5" component="h3">
            Essential Cookies
          </Typography>
          <Typography variant="body1">
            These cookies are necessary for the website to function properly. They enable basic 
            functions like page navigation and access to secure areas of the website. The website 
            cannot function properly without these cookies.
          </Typography>

          <Typography variant="h5" component="h3">
            Analytics Cookies
          </Typography>
          <Typography variant="body1">
            These cookies help us understand how visitors interact with our website by collecting 
            and reporting information anonymously. This helps us improve our website's performance 
            and user experience.
          </Typography>

          <Typography variant="h5" component="h3">
            Functionality Cookies
          </Typography>
          <Typography variant="body1">
            These cookies allow the website to remember choices you make (such as your username, 
            language, or region) and provide enhanced, more personal features.
          </Typography>

          <Typography variant="h5" component="h3">
            Marketing Cookies
          </Typography>
          <Typography variant="body1">
            These cookies are used to track visitors across websites. They are used to display 
            ads that are relevant and engaging for individual users and thereby more valuable for 
            publishers and third-party advertisers.
          </Typography>

          <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
            Third-Party Cookies
          </Typography>
          <Typography variant="body1">
            We may also use third-party cookies from trusted partners such as:
          </Typography>
          <ul>
            <li>Google Analytics for website analytics</li>
            <li>Social media platforms for social sharing features</li>
            <li>Advertising networks for targeted advertising</li>
            <li>Payment processors for secure transactions</li>
          </ul>

          <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
            Managing Cookies
          </Typography>
          <Typography variant="body1">
            You can control and manage cookies in various ways:
          </Typography>
          <ul>
            <li>Most web browsers allow you to control cookies through their settings</li>
            <li>You can set your browser to refuse cookies or alert you when cookies are being sent</li>
            <li>You can delete cookies that have already been set</li>
            <li>You can use browser add-ons or extensions to manage cookies</li>
          </ul>
          <Typography variant="body1">
            Please note that disabling cookies may affect the functionality of our website and 
            your user experience.
          </Typography>

          <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
            Cookie Retention
          </Typography>
          <Typography variant="body1">
            Different types of cookies are stored for different periods:
          </Typography>
          <ul>
            <li>Session cookies are deleted when you close your browser</li>
            <li>Persistent cookies remain on your device for a set period or until you delete them</li>
            <li>Most of our cookies expire within 12 months of your last visit</li>
          </ul>

          <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
            Updates to This Policy
          </Typography>
          <Typography variant="body1">
            We may update this Cookie Policy from time to time to reflect changes in our practices 
            or for other operational, legal, or regulatory reasons. Please check this page periodically 
            for updates.
          </Typography>

          <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
            Contact Us
          </Typography>
          <Typography variant="body1">
            If you have any questions about our use of cookies, please contact us at:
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