import { Box, TextField, Button, Typography } from "@mui/material";

export default function ResumeForm({ data, onChange }) {
  const {
    basics,
    summary,
    experiences = [],
    education = [],
    skills = [],
    portfolio = [],
  } = data;

  const updateBasics = (patch) => onChange({ basics: { ...basics, ...patch } });
  const updateSummary = (val) => onChange({ summary: val });

  const addExperience = () => {
    const next = [
      ...experiences,
      { company: "", position: "", start: "", end: "", details: "" },
    ];
    onChange({ experiences: next });
  };
  const updateExperience = (idx, patch) => {
    const next = experiences.map((e, i) =>
      i === idx ? { ...e, ...patch } : e
    );
    onChange({ experiences: next });
  };
  const removeExperience = (idx) => {
    const next = experiences.filter((_, i) => i !== idx);
    onChange({ experiences: next });
  };

  const addEducation = () => {
    const next = [...education, { school: "", degree: "", start: "", end: "" }];
    onChange({ education: next });
  };
  const updateEducation = (idx, patch) => {
    const next = education.map((e, i) => (i === idx ? { ...e, ...patch } : e));
    onChange({ education: next });
  };
  const removeEducation = (idx) => {
    const next = education.filter((_, i) => i !== idx);
    onChange({ education: next });
  };

  const addSkill = () => onChange({ skills: [...skills, ""] });
  const updateSkill = (idx, val) => {
    const next = skills.map((s, i) => (i === idx ? val : s));
    onChange({ skills: next });
  };
  const removeSkill = (idx) =>
    onChange({ skills: skills.filter((_, i) => i !== idx) });

  /*
  Portfolio section: lets user add, update, and remove projects (title + url).
*/
  const addPortfolio = () => {
    // Avoid adding duplicate empty entries
    if (portfolio.some((p) => p.title === "" && p.url === "")) return;

    const next = [...portfolio, { title: "", url: "" }];
    onChange({ portfolio: next });
  };

  const updatePortfolio = (idx, patch) => {
    const next = portfolio.map((item, i) =>
      i === idx ? { ...item, ...patch } : item
    );
    onChange({ portfolio: next });
  };

  const removePortfolio = (idx) => {
    const next = portfolio.filter((_, i) => i !== idx);
    onChange({ portfolio: next });
  };

  return (
    <Box>
      <Typography variant="subtitle1" sx={{ mb: 1 }}>
        Basic
      </Typography>

      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        sx={{ mb: 2 }}
      >
        <Button variant="contained" component="label">
          Upload Image
          <input
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => {
              const file = e.target.files[0];
              if (file) {
                const imgUrl = URL.createObjectURL(file);
                updateBasics({ img: imgUrl }); // ✅ save preview URL into state
              }
            }}
          />
        </Button>
      </Box>

      <Box className="form-row" sx={{ mb: 2 }}>
        <TextField
          label="Full name"
          value={basics.fullName}
          onChange={(e) => updateBasics({ fullName: e.target.value })}
        />
        <TextField
          label="Title"
          value={basics.title}
          onChange={(e) => updateBasics({ title: e.target.value })}
        />
      </Box>

      <Box className="form-row" sx={{ mb: 2 }}>
        <TextField
          label="Email"
          value={basics.email}
          onChange={(e) => updateBasics({ email: e.target.value })}
        />
        <TextField
          label="Phone"
          value={basics.phone}
          onChange={(e) => updateBasics({ phone: e.target.value })}
        />
      </Box>

      <TextField
        fullWidth
        label="Location"
        value={basics.location}
        onChange={(e) => updateBasics({ location: e.target.value })}
        sx={{ mb: 2 }}
      />

      <TextField
        fullWidth
        multiline
        minRows={3}
        label="Summary"
        value={summary}
        onChange={(e) => updateSummary(e.target.value)}
        sx={{ mb: 2 }}
      />

      <Typography variant="subtitle1" sx={{ mb: 1 }}>
        Experience
      </Typography>
      {experiences.map((exp, idx) => (
        <Box key={idx} sx={{ mb: 1, borderLeft: "3px solid #eee", pl: 2 }}>
          <Box className="form-row" sx={{ mb: 1 }}>
            <TextField
              label="Position"
              value={exp.position}
              onChange={(e) =>
                updateExperience(idx, { position: e.target.value })
              }
            />
            <TextField
              label="Company"
              value={exp.company}
              onChange={(e) =>
                updateExperience(idx, { company: e.target.value })
              }
            />
          </Box>
          <Box className="form-row" sx={{ mb: 1 }}>
            <TextField
              label="From"
              value={exp.start}
              onChange={(e) => updateExperience(idx, { start: e.target.value })}
            />
            <TextField
              label="To"
              value={exp.end}
              onChange={(e) => updateExperience(idx, { end: e.target.value })}
            />
          </Box>
          <TextField
            fullWidth
            multiline
            minRows={2}
            label="Details"
            value={exp.details}
            onChange={(e) => updateExperience(idx, { details: e.target.value })}
            sx={{ mb: 1 }}
          />
          <Button
            size="small"
            color="error"
            onClick={() => removeExperience(idx)}
          >
            Remove
          </Button>
        </Box>
      ))}
      <Button variant="outlined" onClick={addExperience} sx={{ mb: 2 }}>
        Add Experience
      </Button>

      <Typography variant="subtitle1" sx={{ mb: 1 }}>
        Education
      </Typography>
      {education.map((ed, idx) => (
        <Box key={idx} sx={{ mb: 1, borderLeft: "3px solid #eee", pl: 2 }}>
          <Box className="form-row" sx={{ mb: 1 }}>
            <TextField
              label="School"
              value={ed.school}
              onChange={(e) => updateEducation(idx, { school: e.target.value })}
            />
            <TextField
              label="Degree"
              value={ed.degree}
              onChange={(e) => updateEducation(idx, { degree: e.target.value })}
            />
          </Box>
          <Box className="form-row" sx={{ mb: 1 }}>
            <TextField
              label="From"
              value={ed.start}
              onChange={(e) => updateEducation(idx, { start: e.target.value })}
            />
            <TextField
              label="To"
              value={ed.end}
              onChange={(e) => updateEducation(idx, { end: e.target.value })}
            />
          </Box>
          <Button
            size="small"
            color="error"
            onClick={() => removeEducation(idx)}
          >
            Remove
          </Button>
        </Box>
      ))}
      <Button variant="outlined" onClick={addEducation} sx={{ mb: 2 }}>
        Add Education
      </Button>

      <Typography variant="subtitle1" sx={{ mb: 1 }}>
        Skills
      </Typography>
      <Box sx={{ mb: 1 }}>
        {skills.map((s, i) => (
          <Box key={i} className="form-row" sx={{ mb: 1 }}>
            <TextField
              value={s}
              onChange={(e) => updateSkill(i, e.target.value)}
              sx={{ flex: 1 }}
            />
            <Button color="error" onClick={() => removeSkill(i)}>
              Remove
            </Button>
          </Box>
        ))}
        <Button variant="outlined" onClick={addSkill}>
          Add Skill
        </Button>
      </Box>

      <Typography variant="subtitle1" sx={{ mb: 1 }}>
        Portfolio
      </Typography>
      <Box sx={{ mb: 1 }}>
        {portfolio.map((item, i) => (
          <Box key={i} className="form-row" sx={{ mb: 1 }}>
            {/* Project title input */}
            <TextField
              label="Title"
              value={item.title}
              onChange={(e) => updatePortfolio(i, { title: e.target.value })}
              sx={{ flex: 1 }}
            />
            {/* Project link input */}
            <TextField
              label="Link"
              value={item.url}
              onChange={(e) => updatePortfolio(i, { url: e.target.value })}
              sx={{ flex: 1 }}
            />
            <Button color="error" onClick={() => removePortfolio(i)}>
              Remove
            </Button>
          </Box>
        ))}
        <Button variant="outlined" onClick={addPortfolio}>
          Add Portfolio
        </Button>
      </Box>
    </Box>
  );
}
