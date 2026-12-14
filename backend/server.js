

// app.js
const express = require("express");
const cors = require("cors");
const dataRoutes = require("./routes/dataRoutes");
const app = express();
const PORT = 5504;

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({
    limit: '50mb',
    extended: true
}));

app.use("/", dataRoutes);


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

app.use("/products",
  (req, res, next) => {
    res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
    next();
  },
  express.static("D:\\yjk_uploads\\products")
);

app.use("/categories",
  (req, res, next) => {
    res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
    next();
  },
  express.static("D:\\yjk_uploads\\categories")
);


// const express = require("express");
// const cors = require("cors");
// const dataRoutes = require("./routes/dataRoutes");
// const fs = require("fs");
// const https = require("https");
// const path = require("path");

// const app = express();
// const PORT = 5500;


// app.use(cors());
// app.use(express.json());


// app.use("/", dataRoutes);


// const sslOptions = {
//   key: fs.readFileSync(path.resolve("D:/YJK Technologies/YJKDEV/React/YJKerp/backend/SSL", "Private_Key.pem")), 
//   cert: fs.readFileSync(path.resolve("D:/YJK Technologies/YJKDEV/React/YJKerp/backend/SSL", "STAR_yjktechnologies.pem")), 
//   ca: fs.readFileSync(path.resolve("D:/YJK Technologies/YJKDEV/React/YJKerp/backend/SSL", "Inter_certificate.pem")), 
// };



// https.createServer(sslOptions, app).listen(PORT, () => {
//   console.log(`HTTPS server is running on https://STAR_yjktechnologies:${PORT}`);
// });


