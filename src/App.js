// 

import React, { useState, useEffect } from "react";
import Header from "./Components/Header";
import Profile from "./Components/Profile";
import Skills from "./Components/Skills";
import Experience from "./Components/Experience";
import Education from "./Components/Education";
import EditForm from "./Components/EditForm";
import profileData from "./data/profileData";

import jsPDF from "jspdf";
import html2canvas from "html2canvas";

import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {

  const [dark, setDark] = useState(false);

  const [data, setData] = useState(() => {
    const saved = localStorage.getItem("resumeData");
    return saved ? JSON.parse(saved) : profileData;
  });

  useEffect(() => {
    localStorage.setItem("resumeData", JSON.stringify(data));
  }, [data]);

  const downloadPDF = () => {
    const input = document.getElementById("resume");
    if (!input) return;

    html2canvas(input).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");

      const pdf = new jsPDF("p", "mm", "a4");
      const width = 210;
      const height = (canvas.height * width) / canvas.width;

      pdf.addImage(imgData, "PNG", 0, 0, width, height);
      pdf.save("resume.pdf");
    });
  };

  return (
    <div className={dark ? "dark bg-dark text-light min-vh-100 p-4" : "bg-light text-dark min-vh-100 p-4"}>

      <div className="container">

        {/* Header */}
        <Header />

        {/* Controls */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <button
              className="btn btn-outline-primary me-2"
              onClick={() => setDark(!dark)}
            >
              Toggle Theme
            </button>

            <button
              className="btn btn-success"
              onClick={downloadPDF}
            >
              Download PDF
            </button>
          </div>
        </div>

        {/* Main Layout */}
        <div className="row g-4">

          {/* Left - Edit */}
          <div className="col-md-4">
            <EditForm data={data} setData={setData} />
          </div>

          {/* Right - Resume */}
          <div className="col-md-8">
            <div id="resume" className="resume-card p-4">
              <Profile data={data} />
              <Skills skills={data.skills} />
              <Experience experience={data.experience} />
              <Education education={data.education} />
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default App;