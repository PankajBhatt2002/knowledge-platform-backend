

// exports.generateSummary = (content) => {
//     if (!content) return "";

//     // Remove extra spaces
//     const cleanContent = content.replace(/\s+/g, " ").trim();

//     // Generate 2–3 line summary style
//     const summary = cleanContent.substring(0, 180);

//     return summary.length < cleanContent.length
//         ? summary + "..."
//         : summary;
// };

exports.generateSummary = (content) => {
    if (!content) return "";

    // Remove HTML tags
    let textOnly = content.replace(/<[^>]*>/g, "");

    // Replace HTML entities like &nbsp;
    textOnly = textOnly.replace(/&nbsp;/g, " ");

    // Remove extra spaces
    const cleanContent = textOnly.replace(/\s+/g, " ").trim();

    const summary = cleanContent.substring(0, 180);

    return summary.length < cleanContent.length
        ? summary + "..."
        : summary;
};


exports.generateTags = (content) => {
    if (!content) return "";

    const lower = content.toLowerCase();

    const possibleTags = [
        "javascript",
        "node",
        "react",
        "mysql",
        "authentication",
        "api",
        "backend",
        "frontend",
        "jwt",
        "database"
    ];

    const matched = possibleTags.filter(tag =>
        lower.includes(tag)
    );

    return matched.join(",");
};