// const OpenAI = require("openai");

// const openai = new OpenAI({
//     apiKey: process.env.OPENAI_API_KEY,
// });

// // 1️⃣ Improve Content
// exports.improveContent = async (req, res) => {
//     try {
//         const { content } = req.body;

//         const response = await openai.chat.completions.create({
//             model: "gpt-4o-mini",
//             messages: [
//                 {
//                     role: "system",
//                     content: "You are a professional technical writing assistant."
//                 },
//                 {
//                     role: "user",
//                     content: `Improve this technical article content:\n\n${content}`
//                 }
//             ],
//         });

//         res.json({
//             improvedContent: response.choices[0].message.content
//         });

//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ message: "AI improvement failed" });
//     }
// };

// // 2️⃣ Generate Summary
// exports.generateSummary = async (req, res) => {
//     try {
//         const { content } = req.body;

//         const response = await openai.chat.completions.create({
//             model: "gpt-4o-mini",
//             messages: [
//                 {
//                     role: "system",
//                     content: "Generate a short 2-3 line summary for this article."
//                 },
//                 {
//                     role: "user",
//                     content: content
//                 }
//             ],
//         });

//         res.json({
//             summary: response.choices[0].message.content
//         });

//     } catch (error) {
//         res.status(500).json({ message: "AI summary failed" });
//     }
// };


// Using mock AI

// 1️⃣ Improve Content (Mock)
exports.improveContent = async (req, res) => {
    try {
        const { content } = req.body;

        const improved = `
Improved Version:

${content}

This article has been rewritten for better clarity, improved grammar, and enhanced technical explanation.
`;

        res.json({
            improvedContent: improved
        });

    } catch (error) {
        res.status(500).json({ message: "AI improvement failed" });
    }
};

// 2️⃣ Generate Summary (Mock)
exports.generateSummary = async (req, res) => {
    try {
        const { content } = req.body;

        const summary = content.substring(0, 120) + "...";

        res.json({
            summary: summary
        });

    } catch (error) {
        res.status(500).json({ message: "AI summary failed" });
    }
};

// 3️⃣ Suggest Tags (Mock)
exports.suggestTags = async (req, res) => {
    try {
        const { content } = req.body;

        const { generateTags } = require("../utils/aiUtils");

        const tags = generateTags(content);

        res.json({
            suggestedTags: tags.split(",")
        });

    } catch (error) {
        res.status(500).json({ message: "Tag suggestion failed" });
    }
};