import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Box,
  Tabs,
  Tab,
  Typography,
  Paper,
  Divider,
  List,
  ListItem,
  ListItemText,
  Fade,
} from "@mui/material";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import SpaIcon from "@mui/icons-material/Spa";
import FavoriteIcon from "@mui/icons-material/Favorite";

const remediesData = {
  Acne: {
    medical: [
      "Apply benzoyl peroxide or salicylic acid cream.",
      "Use retinoid-based products (consult a dermatologist).",
      "For severe acne, antibiotics may be prescribed.",
    ],
    home: [
      "Apply aloe vera or tea tree oil to affected areas.",
      "Use honey and cinnamon masks once a week.",
      "Avoid oily and sugary foods.",
    ],
    lifestyle: [
      "Drink plenty of water daily.",
      "Avoid touching or squeezing pimples.",
      "Cleanse face twice a day using mild soap.",
    ],
  },
  Eczema: {
    medical: [
      "Use corticosteroid creams as prescribed.",
      "Take oral antihistamines for itching relief.",
      "Use non-fragrant moisturizers daily.",
    ],
    home: [
      "Apply coconut oil or shea butter after showers.",
      "Take lukewarm baths with oatmeal powder.",
      "Avoid scented soaps and detergents.",
    ],
    lifestyle: [
      "Wear loose cotton clothes.",
      "Keep nails short to prevent skin damage.",
      "Manage stress through meditation or yoga.",
    ],
  },
  "Fungal Infection": {
    medical: [
      "Use antifungal creams or oral medications.",
      "Keep affected areas clean and dry.",
      "Consult a doctor for persistent infections.",
    ],
    home: [
      "Apply tea tree oil topically.",
      "Use turmeric paste on affected areas.",
      "Avoid sharing personal items.",
    ],
    lifestyle: [
      "Wear breathable clothing.",
      "Change socks and underwear daily.",
      "Maintain good personal hygiene.",
    ],
  },
  Normal: {
    medical: [
      "No specific medical treatment required.",
      "Use sunscreen regularly.",
      "Use gentle cleansers and moisturizers.",
    ],
    home: [
      "Maintain a balanced diet.",
      "Regular hydration.",
      "Use natural skin care products.",
    ],
    lifestyle: [
      "Avoid excessive sun exposure.",
      "Exercise regularly for healthy skin.",
      "Get adequate sleep.",
    ],
  },
  Psoriasis: {
    medical: [
      "Use topical corticosteroids and vitamin D creams.",
      "Undergo phototherapy if recommended by a doctor.",
      "Systemic treatments may be needed for severe cases.",
    ],
    home: [
      "Apply aloe vera gel or oatmeal moisturizer.",
      "Avoid triggers such as smoking or alcohol.",
      "Take warm baths with Epsom salt.",
    ],
    lifestyle: [
      "Maintain a balanced diet rich in omega-3 fatty acids.",
      "Stay hydrated and avoid stress.",
      "Avoid scratching to reduce flare-ups.",
    ],
  },
  Rosacea: {
    medical: [
      "Use metronidazole or azelaic acid creams.",
      "Oral antibiotics for moderate cases.",
      "Laser therapy to reduce redness.",
    ],
    home: [
      "Use green tea extracts topically.",
      "Apply chamomile compresses.",
      "Avoid spicy foods and hot beverages.",
    ],
    lifestyle: [
      "Protect skin from sun exposure.",
      "Use gentle, fragrance-free skin care.",
      "Manage stress effectively.",
    ],
  },
  Vitiligo: {
    medical: [
      "Topical corticosteroids or calcineurin inhibitors.",
      "Phototherapy to restore pigmentation.",
      "Surgical grafting in stable cases.",
    ],
    home: [
      "Use sunscreen to protect depigmented areas.",
      "Apply turmeric paste with mustard oil (traditional remedy).",
      "Diet rich in antioxidants.",
    ],
    lifestyle: [
      "Avoid skin trauma or irritation.",
      "Manage emotional well-being and stress.",
      "Regular skin moisturizing.",
    ],
  },
};

export default function Remedies() {
  const location = useLocation();
  const navigate = useNavigate();
  const disease = location.state?.predictedClass || "Skin Condition";
  const remedies = remediesData[disease] || {
    medical: ["No medical remedies available."],
    home: ["No home remedies found."],
    lifestyle: ["No lifestyle suggestions found."],
  };

  const [tabIndex, setTabIndex] = useState(0);

  const tabContent = [
    { label: "Medical Remedies", icon: <LocalHospitalIcon />, data: remedies.medical },
    { label: "Home Remedies", icon: <SpaIcon />, data: remedies.home },
    { label: "Lifestyle Tips", icon: <FavoriteIcon />, data: remedies.lifestyle },
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e0f7fa, #ffffff)",
        color: "#004d4d",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 3,
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <Paper
        elevation={6}
        sx={{
          bgcolor: "#ffffff",
          color: "#004d4d",
          p: 4,
          borderRadius: 4,
          width: "100%",
          maxWidth: 700,
          boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
        }}
      >
        <Typography
          variant="h4"
          align="center"
          sx={{
            fontWeight: "bold",
            mb: 3,
            color: "#009999",
          }}
        >
          Remedies for {disease}
        </Typography>

        {/* Tabs Header */}
        <Tabs
          value={tabIndex}
          onChange={(e, newValue) => setTabIndex(newValue)}
          centered
          textColor="inherit"
          indicatorColor="secondary"
          sx={{
            "& .MuiTab-root": {
              color: "#009999",
              fontWeight: "bold",
            },
            "& .Mui-selected": {
              color: "#00b3b3",
            },
            mb: 2,
          }}
        >
          <Tab label="Medical" icon={<LocalHospitalIcon />} iconPosition="start" />
          <Tab label="Home" icon={<SpaIcon />} iconPosition="start" />
          <Tab label="Lifestyle" icon={<FavoriteIcon />} iconPosition="start" />
        </Tabs>

        <Divider sx={{ my: 2, bgcolor: "#00b3b3" }} />

        {/* Tab Content */}
        <Fade in timeout={400}>
          <Box>
            <Typography
              variant="h6"
              sx={{
                color: "#009999",
                mb: 1,
                display: "flex",
                alignItems: "center",
                fontWeight: 600,
              }}
            >
              {tabContent[tabIndex].icon}&nbsp;{tabContent[tabIndex].label}
            </Typography>
            <List dense>
              {tabContent[tabIndex].data.map((item, idx) => (
                <ListItem key={idx}>
                  <ListItemText primary={`• ${item}`} />
                </ListItem>
              ))}
            </List>
          </Box>
        </Fade>

        <Divider sx={{ my: 3, bgcolor: "#00b3b3" }} />

        {/* Next Button */}
        <Box sx={{ textAlign: "right" }}>
          <button
            onClick={() => navigate("/feedback")}
            style={{
              background: "linear-gradient(90deg, #009999, #00b3b3)",
              color: "white",
              fontWeight: "bold",
              border: "none",
              borderRadius: 8,
              padding: "10px 28px",
              fontSize: "1.1rem",
              cursor: "pointer",
              boxShadow: "0 4px 12px rgba(0, 153, 153, 0.3)",
              transition: "0.3s",
            }}
          >
            Next
          </button>
        </Box>
      </Paper>
    </Box>
  );
}
