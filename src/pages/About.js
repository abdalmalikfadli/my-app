import React, { useEffect } from "react";

export default function About() {
  useEffect(() => {
    const currenticon = document.getElementById("anyicon");
    currenticon.href = "/about.ico";
    document.title = "من نحن";
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>عنّا</h1>
      <p>هذه صفحة عن الموقع.</p>
    </div>
  );
}
