import { Avatar } from "@mui/material";
import { Box } from "@mui/system";
import { forwardRef } from "react";

const ResumePreview = forwardRef(({ data }, ref) => {
  const {
    basics = {},
    summary = "",
    experiences = [],
    education = [],
    skills = [],
    portfolio = [],
  } = data;

  return (
    <>
      <div
        ref={ref}
        className="resume-canvas"
        style={{
          maxWidth: 800,
          margin: "0 auto",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            mb: 2,
          }}
        >
          <Avatar
            src={basics.img}
            sx={{ textAlign: "center", width: 110, height: 110 }}
          />
        </Box>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 8,
          }}
        >
          <div>
            <h2 style={{ margin: 0 }}>{basics.fullName || "Your Name"}</h2>
            <div style={{ color: "#6b7280" }}>
              {basics.title || "Your title"}
            </div>
          </div>
          <div style={{ textAlign: "right", color: "#374151" }}>
            <div>{basics.email}</div>
            <div>{basics.phone}</div>
            <div>{basics.location}</div>
          </div>
        </div>

        {summary && <p style={{ lineHeight: 1.4 }}>{summary}</p>}

        <hr />

        <section>
          <h3 style={{ margin: "8px 0" }}>Experience</h3>
          {experiences.length === 0 && (
            <div style={{ color: "#9CA3AF" }}>No experience yet</div>
          )}
          {experiences.map((e, idx) => (
            <div key={idx} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <strong>{e.position || "Position"}</strong>
                <span style={{ color: "#6b7280" }}>
                  {e.start} - {e.end}
                </span>
              </div>
              <div style={{ fontStyle: "italic" }}>{e.company}</div>
              <div>{e.details}</div>
            </div>
          ))}
        </section>

        <hr />

        <section>
          <h3 style={{ margin: "8px 0" }}>Education</h3>
          {education.length === 0 && (
            <div style={{ color: "#9CA3AF" }}>No education yet</div>
          )}
          {education.map((ed, idx) => (
            <div key={idx} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <strong>{ed.degree || "Degree"}</strong>
                <span style={{ color: "#6b7280" }}>
                  {ed.start} - {ed.end}
                </span>
              </div>
              <div style={{ fontStyle: "italic" }}>{ed.school}</div>
            </div>
          ))}
        </section>

        <hr />

        <section>
          <h3 style={{ margin: "8px 0" }}>Skills</h3>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {skills.map((s, idx) => (
              <span
                key={idx}
                style={{
                  background: "#f3f4f6",
                  padding: "6px 8px",
                  borderRadius: 6,
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </section>

        <hr />

        <section>
          <h3 style={{ margin: "8px 0" }}>Portfolio</h3>
          {portfolio.map((item, i) => (
            <div
              style={{ display: "flex", justifyContent: "space-evenly" }}
              key={i}
            >
              <strong>{item.title} </strong>
              <a href={item.url}>{item.url}</a>
              <br />
            </div>
          ))}
        </section>
      </div>
    </>
  );
});

export default ResumePreview;
