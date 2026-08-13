const express = require("express");

const app = express();

const PORT = 3000;

app.use(express.json());

const notesRouter = require("./routes/notes");

app.use("/api/notes", notesRouter);

app.get("/", (req, res) => {
    res.json({
        message: "Welcome to NoteFlow API"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});