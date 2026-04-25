const path = require("path");
const ejs = require("ejs");
const puppeteer = require("puppeteer");

const generateInvoice = async (req, res) => {
  try {
    const data = {
      company: {
        name: "Tech Solutions Pvt Ltd",
        address: "Mumbai, India",
        email: "info@tech.com",
      },
      customer: {
        name: "Abhishek Ojha",
        email: "abhishek@gmail.com",
      },
      invoiceNo: "INV-1001",
      date: new Date().toLocaleDateString(),
      items: [
        { name: "Web Development", qty: 1, price: 10000 },
        { name: "Hosting", qty: 1, price: 2000 },
        { name: "Maintenance", qty: 1, price: 3000 },
      ],
    };

    data.grandTotal = data.items.reduce(
      (sum, item) => sum + item.qty * item.price,
      0
    );

    const filePath = path.join(__dirname, "../templates/invoice.ejs");

    const html = await ejs.renderFile(filePath, data);

    const browser = await puppeteer.launch({
      headless: true,
    });

    const page = await browser.newPage();

    await page.setContent(html, { waitUntil: "domcontentloaded" });

    const pdfBuffer = await page.pdf({
      format: "A4",
      printBackground: true,
    });

    await browser.close();

    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": "attachment; filename=invoice.pdf",
    });

    res.send(pdfBuffer);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "PDF generation failed",
    });
  }
};

module.exports = { generateInvoice };