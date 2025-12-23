/**
 * PDF Generation Script - Test Runner
 *
 * This script generates a PDF from JSON data using the HTML template.
 * Use this to test your template changes for the overflow bounty.
 *
 * Usage:
 *   node run-pdf-generation.js                    // Uses sample-report-data.json
 *   node run-pdf-generation.js path/to/data.json  // Uses custom JSON file
 */

const puppeteer = require("puppeteer");
const path = require("path");
const fs = require("fs");

// Configuration
const TEMPLATE_FILE = "template.html";
const DEFAULT_DATA_FILE = "sample-report-data.json";
const OUTPUT_FILE = "output-report.pdf";

/**
 * Load JSON report data
 */
function loadReportData(dataPath) {
  console.log(`📂 Loading data from: ${dataPath}`);

  if (!fs.existsSync(dataPath)) {
    console.error(`❌ Error: Data file not found at ${dataPath}`);
    process.exit(1);
  }

  try {
    const rawData = fs.readFileSync(dataPath, "utf8");
    const data = JSON.parse(rawData);
    console.log(`✅ Successfully loaded report data`);
    return data;
  } catch (error) {
    console.error(`❌ Error parsing JSON:`, error.message);
    process.exit(1);
  }
}

/**
 * Load HTML template
 */
function loadTemplate(templatePath) {
  console.log(`📄 Loading template from: ${templatePath}`);

  if (!fs.existsSync(templatePath)) {
    console.error(`❌ Error: Template file not found at ${templatePath}`);
    process.exit(1);
  }

  const template = fs.readFileSync(templatePath, "utf8");
  console.log(`✅ Successfully loaded template`);
  return template;
}

/**
 * Inject data into template
 */
function injectDataIntoTemplate(template, data) {
  console.log(`🔧 Injecting data into template...`);

  // Create a data injection script
  const dataScript = `
    <script>
      window.reportData = ${JSON.stringify(data)};
      console.log('Report data loaded:', window.reportData);
    </script>
  `;

  // Insert before closing </body> tag
  const modifiedTemplate = template.replace("</body>", `${dataScript}</body>`);

  console.log(`✅ Data injected successfully`);
  return modifiedTemplate;
}

/**
 * Generate PDF using Puppeteer
 */
async function generatePDF(htmlContent, outputPath) {
  console.log(`\n🚀 Starting PDF generation...`);

  let browser;
  try {
    // Launch browser
    console.log(`📦 Launching Puppeteer browser...`);
    browser = await puppeteer.launch({
      headless: "new",
      args: [
        "--no-sandbox",
        "--disable-setuid-sandbox",
        "--disable-dev-shm-usage",
      ],
    });

    // Create new page
    const page = await browser.newPage();
    console.log(`📝 Setting page content...`);

    // Set content
    await page.setContent(htmlContent, {
      waitUntil: "networkidle0",
    });

    // Wait a bit for any dynamic content
    await page.waitForTimeout(1000);

    // Generate PDF
    console.log(`🖨️  Generating PDF...`);
    await page.pdf({
      path: outputPath,
      format: "A4",
      printBackground: true,
      margin: {
        top: "10mm",
        right: "10mm",
        bottom: "10mm",
        left: "10mm",
      },
      preferCSSPageSize: false,
    });

    console.log(`✅ PDF generated successfully!`);
    console.log(`📄 Output file: ${outputPath}`);
  } catch (error) {
    console.error(`❌ Error generating PDF:`, error.message);
    throw error;
  } finally {
    if (browser) {
      await browser.close();
      console.log(`🔒 Browser closed`);
    }
  }
}

/**
 * Main execution
 */
async function main() {
  console.log(`\n${"=".repeat(60)}`);
  console.log(`  PDF GENERATION TEST RUNNER - OVERFLOW BOUNTY`);
  console.log(`${"=".repeat(60)}\n`);

  try {
    // Get paths
    const dataFilePath = process.argv[2] || DEFAULT_DATA_FILE;
    const templatePath = TEMPLATE_FILE;
    const outputPath = OUTPUT_FILE;

    // Resolve to absolute paths
    const absDataPath = path.resolve(__dirname, dataFilePath);
    const absTemplatePath = path.resolve(__dirname, templatePath);
    const absOutputPath = path.resolve(__dirname, outputPath);

    // Load data
    const reportData = loadReportData(absDataPath);

    // Load template
    const template = loadTemplate(absTemplatePath);

    // Inject data
    const htmlWithData = injectDataIntoTemplate(template, reportData);

    // Generate PDF
    await generatePDF(htmlWithData, absOutputPath);

    console.log(`\n${"=".repeat(60)}`);
    console.log(`✅ SUCCESS! PDF generation completed`);
    console.log(`${"=".repeat(60)}\n`);
    console.log(`📊 Report Statistics:`);
    console.log(`   - Candidate: ${reportData.overview?.name || "N/A"}`);
    console.log(`   - Services: ${reportData.serviceSummary?.length || 0}`);
    console.log(
      `   - Overall Score: ${reportData.synopsis?.overallScore || 0}`
    );
    console.log(`\n📂 Files:`);
    console.log(`   - Input Data: ${absDataPath}`);
    console.log(`   - Template: ${absTemplatePath}`);
    console.log(`   - Output PDF: ${absOutputPath}`);
    console.log(`\n💡 Next Steps:`);
    console.log(`   1. Open ${OUTPUT_FILE} to review the generated PDF`);
    console.log(`   2. Check for any overflow issues`);
    console.log(`   3. Make changes to ${TEMPLATE_FILE} if needed`);
    console.log(`   4. Run this script again to test your changes\n`);
  } catch (error) {
    console.error(`\n❌ Fatal error:`, error.message);
    console.error(`\nStack trace:`, error.stack);
    process.exit(1);
  }
}

// Run the script
main();
