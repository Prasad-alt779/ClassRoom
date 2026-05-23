const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
    res.send("Get for post");
})
router.get("/:id", (req, res) => {
    res.send("post for post id");
})

router.post("/", (req, res) => {
    res.send("posts for posts");
})
router.delete("/:id", (req, res) => {
    res.send("delete for user");
})

module.exports = router;