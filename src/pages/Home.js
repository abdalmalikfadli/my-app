import React, { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    const currenticon = document.getElementById("anyicon");
    currenticon.href = "/home.ico";
    document.title = "الصفحة الرئيسية";
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>الصفحة الرئيسية</h1>
      <p>مرحبًا بك في موقعنا.</p>
    </div>
  );
}
