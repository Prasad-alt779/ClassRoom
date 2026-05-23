const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
    res.send("get for user");
})

router.get("/:id", (req, res) => {
    res.send("GET for show user");
})

router.post("/", (req, res) => {
    res.send("post for user");
})

router.delete("/:id", (req, res) => {
    res.send("Delete for user");
})

module.exports = router;