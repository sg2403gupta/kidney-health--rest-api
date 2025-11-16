const express = require("express");
const app = express();

const users = [
  {
    name: "Rohan",
    kidneys: [
      {
        healthy: false,
      },
      {
        healthy: true,
      },
    ],
  },
];

app.use(express.json());

app.get("/", function (req, res) {
  const rohanKidney = users[0].kidneys;
  const noOfKidney = rohanKidney.length;

  let healthyKidney = 0;
  for (let i = 0; i < rohanKidney.length; i++) {
    if (rohanKidney[i].healthy) {
      healthyKidney += 1;
    }
  }

  const noOfUnhealtyKidneys = noOfKidney - healthyKidney;

  res.json({
    noOfKidney,
    healthyKidney,
    noOfUnhealtyKidneys,
  });
});

//Posts kidneys data..
app.post("/", function (req, res) {
  const isHealthy = req.body.isHealthy;
  users[0].kidneys.push({
    healthy: isHealthy,
  });
  res.json({
    msg: "true",
  });
});

//Updates kidneys data...
app.put("/", function (req, res) {
  for (let i = 0; i < users[0].kidneys.length; i++) {
    users[0].kidneys[i].healthy = true;
  }
  res.json({
    msg: "Your kidney updates...",
  });
});

//Deletes unhealthy kidneys
app.delete("/", function (req, res) {
  if (checkAtleastOneUnhealthyKidney()) {
    const newKidneys = [];
    for (let i = 0; i < users[0].kidneys.length; i++) {
      if (users[0].kidneys[i].healthy) {
        newKidneys.push({
          healthy: true,
        });
      }
    }

    users[0].kidneys = newKidneys;
    res.json({
      msg: "Done..",
    });
  } else {
    res.status(411).json({
      msg: "You have no unhealthy kidney",
    });
  }
});

//function to check atleast one unhealthy kidney
function checkAtleastOneUnhealthyKidney() {
  let atleastOneUnhealthyKidney = false;
  for (let i = 0; i < users[0].kidneys.length; i++) {
    if (!users[0].kidneys[i].healthy) {
      atleastOneUnhealthyKidney = true;
    }
  }
  return atleastOneUnhealthyKidney;
}

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
