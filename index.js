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

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
