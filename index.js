"use strict";

const express = require("express");
const app = express();

// define endpoint for exercise 1 here
app.get("/math/circle/:r", (req, res) => {
  //TODO1
  const r = parseFloat(req.params.r);
  if (isNaN(r)) {
    res.status(400).json({ error: "Invalid radius" });
    return;
  }
  const area = Math.PI * r * r;
  const circumference = 2 * Math.PI * r;
  const result = { area: area, circumference: circumference };
  res.json(result);
});

//TODO2
app.get("/math/rectangle/:width/:height", (req, res) => {
  const width = parseFloat(req.params.width);
  const height = parseFloat(req.params.height);
  if (isNaN(width) || isNaN(height)) {
    res.status(400).json({ error: "Invalid width or height" });
    return;
  }
  const area = width * height;
  const perimeter = 2 * (width + height);
  const result = { area: area, perimeter: perimeter };
  res.json(result);
});
//TODO3
app.get("/math/power/:base/:exponent", (req, res) => {
  const base = parseFloat(req.params.base);
  const exponent = parseFloat(req.params.exponent);
  if (isNaN(base) || isNaN(exponent)) {
    res.status(400).json({ error: "Invalid base or exponent" });
    return;
  }
  const result = Math.pow(base, exponent);
  
  if (req.query.root == "true") {
    const result2 = Math.pow(base, 1 / exponent);
    res.json({ result: result, root: result2 });
  }
  res.json({ result: result });
  
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
