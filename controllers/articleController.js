const db = require("../config/db");

const { generateSummary, generateTags } = require("../utils/aiUtils");


// CREATE ARTICLE
exports.createArticle = (req, res) => {
    const { title, content, category, tags } = req.body;
    const author_id = req.user.id;

    if (!title || !content) {
        return res.status(400).json({ message: "Title and content required" });
    }

    // const summary = content.substring(0, 150); // Temporary summary (AI later)

    const summary = generateSummary(content);

// If user didn’t provide tags, auto-generate
const finalTags = tags && tags.trim() !== ""
    ? tags
    : generateTags(content);




    db.query(
        "INSERT INTO articles (title, content, summary, category, tags, author_id) VALUES (?, ?, ?, ?, ?, ?)",
        // [title, content, summary, category, tags, author_id],
        [title, content, summary, category, finalTags, author_id],
        (err, result) => {
            if (err) return res.status(500).json(err);

            res.status(201).json({ message: "Article created successfully" });
        }
    );
};

// GET ALL ARTICLES (Public)
// exports.getAllArticles = (req, res) => {

//     const { search, category } = req.query;

//     let query = `
//         SELECT articles.*, users.username 
//         FROM articles
//         JOIN users ON articles.author_id = users.id
//         WHERE 1=1
//     `;

//     const values = [];

//     if (search) {
//         query += ` AND (title LIKE ? OR content LIKE ? OR tags LIKE ?)`;
//         values.push(`%${search}%`, `%${search}%`, `%${search}%`);
//     }

//     if (category) {
//         query += ` AND category = ?`;
//         values.push(category);
//     }

//     db.query(query, values, (err, result) => {
//         if (err) return res.status(500).json(err);
//         res.json(result);
//     });
// };

//get all article also by name
exports.getAllArticles = (req, res) => {

    const { search, category } = req.query;

    let query = `
        SELECT articles.*, users.username 
        FROM articles
        JOIN users ON articles.author_id = users.id
        WHERE 1=1
    `;

    const values = [];

    if (search) {
        query += `
            AND (
                LOWER(articles.title) LIKE ? OR
                LOWER(articles.content) LIKE ? OR
                LOWER(articles.tags) LIKE ? OR
                LOWER(users.username) LIKE ?
            )
        `;
        const searchValue = `%${search.toLowerCase()}%`;
        values.push(searchValue, searchValue, searchValue, searchValue);
    }

    if (category) {
        query += ` AND articles.category = ?`;
        values.push(category);
    }

    db.query(query, values, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
};

// GET SINGLE ARTICLE
exports.getArticleById = (req, res) => {

    db.query(
        `SELECT articles.*, users.username 
         FROM articles
         JOIN users ON articles.author_id = users.id
         WHERE articles.id = ?`,
        [req.params.id],
        (err, result) => {
            if (err) return res.status(500).json(err);

            if (result.length === 0)
                return res.status(404).json({ message: "Article not found" });

            res.json(result[0]);
        }
    );
};

// UPDATE ARTICLE (Author only)
exports.updateArticle = (req, res) => {
    const { title, content, category, tags } = req.body;
    const articleId = req.params.id;
    const userId = req.user.id;

    db.query(
        "SELECT * FROM articles WHERE id = ?",
        [articleId],
        (err, result) => {
            if (result.length === 0)
                return res.status(404).json({ message: "Article not found" });

            if (result[0].author_id !== userId)
                return res.status(403).json({ message: "Unauthorized" });

            db.query(
                "UPDATE articles SET title=?, content=?, category=?, tags=? WHERE id=?",
                [title, content, category, tags, articleId],
                (err) => {
                    if (err) return res.status(500).json(err);
                    res.json({ message: "Article updated successfully" });
                }
            );
        }
    );
};

// DELETE ARTICLE (Author only)
exports.deleteArticle = (req, res) => {
    const articleId = req.params.id;
    const userId = req.user.id;

    db.query(
        "SELECT * FROM articles WHERE id = ?",
        [articleId],
        (err, result) => {

            if (result.length === 0)
                return res.status(404).json({ message: "Article not found" });

            if (result[0].author_id !== userId)
                return res.status(403).json({ message: "Unauthorized" });

            db.query(
                "DELETE FROM articles WHERE id = ?",
                [articleId],
                (err) => {
                    if (err) return res.status(500).json(err);
                    res.json({ message: "Article deleted successfully" });
                }
            );
        }
    );
};