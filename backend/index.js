const express = require("express");
const cors = require("cors")
const app = express();

const invoiceRoutes = require("./routes/invoiceRoutes");

app.use(express.json());
app.use(cors())

app.use("/api/invoice", invoiceRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});