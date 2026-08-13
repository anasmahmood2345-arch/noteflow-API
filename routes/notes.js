const express = require("express");

const router = express.Router();

let notes = [
    {
        id: 1,
        title: "Learn JavaScript",
        content: "Practice JavaScript fundamentals."
    },
    {
        id: 2,
        title: "Learn Node.js",
        content: "Build a REST API using Node.js and Express."
    }
];

/* GET ALL NOTES */
router.get("/", (req, res) => {
    res.status(200).json(notes);
});

/* GET SINGLE NOTE */
router.get("/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const note = notes.find(note => note.id === id);

    if (!note) {
        return res.status(404).json({
            message: "Note not found"
        });
    }

    res.status(200).json(note);
});
/* CREATE NOTE */
router.post("/", (req, res) => {

    console.log("POST request received!");
    console.log(req.body);

    const { title, content } = req.body;

    if (!title || title.trim() === "") {

        return res.status(400).json({
            message: "Title is required"
        });

    }

    const newNote = {
        id: notes.length > 0
            ? notes[notes.length - 1].id + 1
            : 1,

        title: title.trim(),

        content: content ? content.trim() : ""
    };

    notes.push(newNote);

    res.status(201).json(newNote);
});
router.put("/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const note = notes.find(note => note.id === id);

    if (!note) {
        return res.status(404).json({
            message: "Note not found"
        });
    }

    const { title, content } = req.body;

    if (!title || title.trim() === "") {
        return res.status(400).json({
            message: "Title is required"
        });
    }

    note.title = title.trim();
    note.content = content ? content.trim() : "";

    res.status(200).json(note);
});
/* DELETE NOTE */
router.delete("/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const noteIndex = notes.findIndex(note => note.id === id);

    if (noteIndex === -1) {

        return res.status(404).json({
            message: "Note not found"
        });

    }

    notes.splice(noteIndex, 1);

    res.status(200).json({
        message: "Note deleted successfully"
    });

});
module.exports = router;
