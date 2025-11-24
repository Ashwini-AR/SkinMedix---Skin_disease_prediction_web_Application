import React, { useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Card, CardContent, Typography, Button, CircularProgress, Box } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const ResultPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { predicted_class, confidence } = location.state || {};

  const prediction = predicted_class || "No prediction available";
  const confidencePercent = confidence || 0;

  const conditionDetailsMap = {
    Psoriasis:
      "Psoriasis is a chronic autoimmune condition that causes rapid skin cell growth, leading to scaling and inflammation. Common symptoms are red patches, silvery scales, itching, and dryness.",
    Acne: "Acne occurs when hair follicles become clogged with oil and dead skin cells, leading to pimples, blackheads, and whiteheads.",
    Eczema: "Eczema is a condition causing inflamed, itchy, cracked, and rough skin, often triggered by allergens or stress.",
    "Fungal Infection":
      "Fungal infections, also called mycosis, occur when fungus grows on or inside the skin. They are quite common and can cause red, itchy, scaly, or flaky patches.",
    Normal: "Healthy skin with no detected issues.",
    Rosacea:
      "Rosacea is a chronic skin condition characterized by redness, visible blood vessels, and sometimes acne-like breakouts.",
    Vitiligo:
      "Vitiligo is a disorder in which white patches of skin develop due to loss of pigment cells.",
  };

  const conditionDetails =
    conditionDetailsMap[prediction] || "Detailed description not available.";
  const pdfRef = useRef();

  const handleSaveAsPDF = () => {
    const input = pdfRef.current;
    html2canvas(input, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "pt",
        format: "a4",
      });
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("skin_disease_prediction.pdf");
    });
  };

  const handleNextClick = () => {
    navigate("/remedies", { state: { predictedClass: prediction } });
  };

  return (
    <Box
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      minWidth="100vw"
      sx={{
        background: "linear-gradient(135deg, #e0f7fa, #ffffff)",
        px: 2,
        textAlign: "center",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <Card
        sx={{
          maxWidth: 520,
          width: "100%",
          boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
          borderRadius: "16px",
          bgcolor: "#ffffff",
          color: "#1e3a3a",
          p: 2,
        }}
        ref={pdfRef}
      >
        <CardContent>
          <Typography
            variant="h4"
            gutterBottom
            align="center"
            sx={{ color: "#008080", fontWeight: 700 }}
          >
            Prediction Result
          </Typography>

          <Box display="flex" flexDirection="column" alignItems="center" mb={2}>
            <Typography variant="h5" sx={{ fontWeight: 700, color: "#006666" }}>
              {prediction}
            </Typography>
            <CircularProgress
              variant="determinate"
              value={confidencePercent}
              size={70}
              thickness={5}
              sx={{ mt: 2, mb: 1, color: "#00b3b3" }}
            />
            <Typography variant="body1" sx={{ fontWeight: 600, color: "#004d4d" }}>
              Confidence: {confidencePercent}%
            </Typography>
          </Box>

          <Typography
            variant="body2"
            mx={1}
            sx={{ color: "#004d4d", lineHeight: 1.6 }}
            gutterBottom
          >
            {conditionDetails}
          </Typography>

          <Button
            variant="contained"
            fullWidth
            onClick={handleSaveAsPDF}
            sx={{
              mt: 2,
              background: "linear-gradient(90deg, #009999, #00b3b3)",
              color: "white",
              fontWeight: 600,
              borderRadius: "8px",
              "&:hover": {
                background: "linear-gradient(90deg, #00b3b3, #00cccc)",
              },
            }}
          >
            Save Result as PDF
          </Button>

          <Typography
            variant="caption"
            display="block"
            align="center"
            sx={{ mt: 2, color: "#007777" }}
          >
            This prediction is for informational purposes only. Please consult a skin specialist for confirmation.
          </Typography>
        </CardContent>
      </Card>

      <Box
        sx={{
          maxWidth: 520,
          width: "100%",
          mt: 3,
          display: "flex",
          justifyContent: "flex-end",
        }}
      >
        <Button
          variant="contained"
          endIcon={<ArrowForwardIcon />}
          onClick={handleNextClick}
          sx={{
            background: "linear-gradient(90deg, #00b3b3, #009999)",
            color: "white",
            fontWeight: 600,
            borderRadius: "8px",
            "&:hover": {
              background: "linear-gradient(90deg, #00cccc, #009999)",
            },
          }}
        >
          Show Remedies
        </Button>
      </Box>
    </Box>
  );
};

export default ResultPage;
