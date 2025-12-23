const puppeteer = require("puppeteer");
const path = require("path");
const fs = require("fs");

// Function to load report data from JSON file or use defaults
function loadReportData(reportPath = null) {
  if (reportPath && fs.existsSync(reportPath)) {
    try {
      const report = JSON.parse(fs.readFileSync(reportPath, "utf8"));
      return {
        candidateName: report.overview?.name || "Candidate Name",
        candidateId: `TP-CAN/${Date.now()
          .toString()
          .slice(-6)}/${new Date().getFullYear()}`,
        reportId: `TP-RV/${new Date().getFullYear()}/${new Date()
          .toLocaleDateString("en-IN", { month: "2-digit", day: "2-digit" })
          .replace("/", "")}/${Math.random()
          .toString(36)
          .substr(2, 6)
          .toUpperCase()}`,
        generatedDate: new Date().toLocaleDateString("en-IN"),
        overallScore: report.synopsis?.overallScore || 0,
        overallStatus: getOverallStatus(report),
        keyFlags: extractKeyFlags(report),
        // Add more fields as needed
      };
    } catch (error) {
      console.warn(
        "⚠️ Could not load report data, using defaults:",
        error.message
      );
    }
  }

  // Default data
  return {
    candidateName: "Shehzaan Abdul Bashir Mansuri",
    candidateId: "TP-CAN/7842/2025",
    reportId: "TP-RV/2025/11/00128",
    generatedDate: new Date().toLocaleDateString("en-IN"),
    overallScore: 94,
    overallStatus: "Green",
    keyFlags: [
      "EPFO DOB mismatch — minor",
      "No criminal records found",
      "Mobile active & email deliverable",
    ],
  };
}

// Helper function to determine overall status
function getOverallStatus(report) {
  const score = report.synopsis?.overallScore || 0;
  const hasRedStatus = report.serviceSummary?.some(
    (service) => service.status?.toLowerCase() === "red"
  );

  if (hasRedStatus) return "Red";
  if (score >= 80) return "Green";
  if (score >= 60) return "Amber";
  return "Red";
}

// Helper function to extract key flags
function extractKeyFlags(report) {
  const flags = [];
  const serviceSummary = report.serviceSummary || [];

  serviceSummary.forEach((service) => {
    if (
      (service.status === "Red" || service.status === "Amber") &&
      service.remark
    ) {
      flags.push(
        `${service.service || service.serviceName}: ${service.remark}`
      );
    }
  });

  if (flags.length === 0) {
    flags.push("All checks completed successfully");
  }

  return flags.slice(0, 3); // Limit to 3 flags
}

// Get report path from command line arguments or use default
const reportPath = process.argv[2]; // Pass JSON report path as first argument
const reportData = loadReportData(reportPath);

(async () => {
  try {
    console.log("🚀 Starting PDF generation...");
    console.log(`📊 Using data for: ${reportData.candidateName}`);

    // 1. Launch the browser
    const browser = await puppeteer.launch({
      headless: "new",
      args: ["--no-sandbox", "--disable-setuid-sandbox"], // Safer for server environments
    });
    const page = await browser.newPage();

    // 2. Load and modify the HTML template with dynamic data
    const templatePath = path.join(__dirname, "validation_report.html");
    let htmlContent = fs.readFileSync(templatePath, "utf8");

    // Replace placeholders with dynamic data
    htmlContent = htmlContent
      .replace(/Shehzaan Abdul Bashir Mansuri/g, reportData.candidateName)
      .replace(/TP-CAN\/7842\/2025/g, reportData.candidateId)
      .replace(/TP-RV\/2025\/11\/00128/g, reportData.reportId)
      .replace(/10-Nov-2025/g, reportData.generatedDate)
      .replace(/94/g, reportData.overallScore)
      .replace(/Green/g, reportData.overallStatus)
      .replace(/EPFO DOB mismatch — minor/g, reportData.keyFlags[0] || "")
      .replace(/No criminal records found/g, reportData.keyFlags[1] || "")
      .replace(
        /Mobile active & email deliverable/g,
        reportData.keyFlags[2] || ""
      );

    // Set the modified HTML content
    await page.setContent(htmlContent, {
      waitUntil: "networkidle0",
    });

    // 3. Generate the PDF
    const timestamp = Date.now();
    const safeName = reportData.candidateName
      .replace(/[^a-zA-Z0-9\s]/g, "")
      .replace(/\s+/g, "_");
    const pdfFileName = `TrueProfile_Report_${safeName}_${timestamp}.pdf`;

    await page.pdf({
      path: pdfFileName,
      printBackground: true, // Essential for background colors (pills, headers)
      preferCSSPageSize: true, // Respects the @page { size: A4 } rule in CSS
      displayHeaderFooter: false, // We typically handle headers/footers in HTML/CSS
      margin: {
        top: "0px",
        right: "0px",
        bottom: "0px",
        left: "0px",
      },
    });

    console.log(`✅ PDF created successfully: ${pdfFileName}`);
    console.log(`📄 File saved at: ${path.resolve(pdfFileName)}`);

    // 4. Close the browser
    await browser.close();
  } catch (error) {
    console.error("❌ Error generating PDF:", error);
    process.exit(1);
  }
})();
