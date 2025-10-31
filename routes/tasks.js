const express = require("express");
const router = express.Router();
const pool = require("../db");

// get all task
router.get("/", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM tasks ORDER BY id ASC");

        res.json(result.rows);
    } catch (err) {
        res.status(500).send({ error: err.message});
    }
});

// Create a new task
router.post("/", async (req, res) => {
    try {
        const {title} = req.body;
        const result = await pool.query(
            "INSERT INTO tasks (title) VALUES ($1) RETURNING *", [title]
        );

        res.status(201).json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// update a task
router.put("/:id", async (req, res) => {
    try {
        const {id} = req.params;
        const {completed} = req.body;
        const result = await pool.query(
            "UPDATE tasks SET completed = $1 WHERE id = $2 RETURNING *", [completed, id]
        );

        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// delete a task
router.delete("/:id", async (req, res) => {
    try {
        const {id} = req.params;
        await pool.query("DELETE FROM tasks WHERE id = $1", p[id]);

        res.sendStatus(200);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;