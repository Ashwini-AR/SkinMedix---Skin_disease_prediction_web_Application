import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom';

// Import specific Material UI icons
import HomeIcon from '@mui/icons-material/Home';
import InfoIcon from '@mui/icons-material/Info';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import AssessmentIcon from '@mui/icons-material/Assessment';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import FeedbackIcon from '@mui/icons-material/Feedback';

const Navbar = ({ loggedInUser }) => {
  // Define menu items with icons and routes
  const menuItems = [
    { label: 'Home', to: '/', icon: <HomeIcon /> },
    { label: 'Metadata', to: '/metadata', icon: <InfoIcon /> },
    { label: 'Upload', to: '/upload', icon: <CloudUploadIcon /> },
    { label: 'Result', to: '/result', icon: <AssessmentIcon /> },
    { label: 'Remedies', to: '/remedies', icon: <LocalHospitalIcon /> },
    { label: 'Feedback', to: '/feedback', icon: <FeedbackIcon /> },
  ];

  return (
    <AppBar
      position="static"
      elevation={3}
      sx={{
        background: 'linear-gradient(90deg, #009999, #00b3b3)',
        color: '#ffffff',
      }}
    >
      <Toolbar>
        <Typography
          variant="h6"
          component="div"
          sx={{
            flexGrow: 1,
            fontWeight: 600,
            letterSpacing: '0.5px',
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          SkinMedix – Smart Medical Assistant for Skin Conditions
        </Typography>

        <Box sx={{ display: 'flex', gap: 1 }}>
          {menuItems.map(({ label, to, icon }) =>
            loggedInUser ? (
              <Button
                key={to}
                color="inherit"
                component={Link}
                to={to}
                startIcon={icon}
                sx={{
                  textTransform: 'none',
                  fontWeight: 500,
                  '&:hover': {
                    backgroundColor: 'rgba(255,255,255,0.15)',
                    transform: 'translateY(-1px)',
                    transition: 'all 0.2s ease',
                  },
                }}
              >
                {label}
              </Button>
            ) : (
              <Button
                key={to}
                color="inherit"
                disabled
                startIcon={icon}
                sx={{
                  opacity: 0.5,
                  textTransform: 'none',
                }}
              >
                {label}
              </Button>
            )
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
