import React, { useState, useRef } from "react";
import {
  Box,
  Button,
  Typography,
  Divider,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from "@mui/material";
import ResumeForm from "./components/ResumeForm";
import ResumePreview from "./components/ResumePreview";
import { exportToPdf } from "./utils/exportPdf";
import translations from "./data/translations";

export default function App() {
  const [data, setData] = useState({
    basics: {
      img: "",
      fullName: "",
      title: "",
      email: "",
      phone: "",
      location: "",
    },
    summary: "",
    experiences: [],
    education: [],
    skills: [],
    portfolio: [{ title: "", url: "" }],
  });

  const [lang, setLang] = useState("en");
  const canvasRef = useRef();

  const handleChange = (patch) => setData((p) => ({ ...p, ...patch }));

  return (
    <Box sx={{ padding: 3 }}>
      <Typography
        variant="h4"
        fontWeight={800}
        sx={{ textAlign: "center" }}
        gutterBottom
      >
        CV Designer
      </Typography>

      <Box className="app-shell">
        <Box className="left card">
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Typography variant="h6">{translations[lang].editor}</Typography>
            <Box sx={{ display: "flex", gap: 2 }}>
              <FormControl size="small">
                <InputLabel>Lang</InputLabel>
                <Select
                  value={lang}
                  label="Lang"
                  onChange={(e) => setLang(e.target.value)}
                >
                  <MenuItem value="en">English</MenuItem>
                  <MenuItem value="es">Español</MenuItem>
                  <MenuItem value="fr">Français</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Box>

          <Divider sx={{ mb: 2 }} />

          <ResumeForm data={data} onChange={handleChange} lang={lang} />
        </Box>

        <Box className="right">
          <Box
            className="card"
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography variant="h6">{translations[lang].preview}</Typography>
            <Box className="controls">
              <Button
                variant="contained"
                color="primary"
                onClick={() => exportToPdf(canvasRef)}
              >
                Export PDF
              </Button>
            </Box>
          </Box>

          <Box
            className="card template-preview"
            sx={{ flex: 1, overflow: "auto" }}
          >
            <ResumePreview ref={canvasRef} data={data} lang={lang} />
          </Box>

          <Typography className="footer-note">
            Tip: Fill details on the left — preview updates live. Add multiple
            experiences/education entries.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
