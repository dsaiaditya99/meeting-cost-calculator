const express = require("express");

const router = express.Router();

const Meeting =
  require("../models/Meeting");

router.post("/save", async (req, res) => {

  try {

    const meeting =
      await Meeting.create(req.body);

    res.status(201).json(meeting);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
});

router.get("/", async (req, res) => {

  try {

    const meetings =
      await Meeting.find().sort({
        createdAt: -1,
      });

    res.json(meetings);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
});

router.delete("/:id", async (req, res) => {

  try {

    await Meeting.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Meeting deleted",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;