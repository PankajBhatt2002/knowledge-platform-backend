const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

//signup
exports.signup = async (req, res) => {

    try {
        const {username, email, password } = req.body;

        if( !username || !email || !password ) {

            return res.status(400).json({ message: "All fields are required" });
        }

        //check if email exists
        db.query("select * from users where email = ?", [email], async(err, result) => {
        
            if(result.length > 0){

                return res.status(400).json({ message: "Email already exists" });
            }

            const hashedPassword = await bcrypt.hash(password, 10);

            db.query(
                "INSERT into users (username, email, password) VALUES (?, ?, ?)",
                [username, email, hashedPassword],
                (err, result) => {
                    if (err) return res.status(500).json(err);

                    res.status(201).json({ message: "User registered successfully" });
                }
            );
        });
    }
    catch (error) {
        res.status(500).json({ message: "Server error" });
    }


};




//login
exports.login = (req, res) => {
    const { email, password } = req.body;

    db.query("SELECT * FROM users WHERE email = ?", [email], async (err, result) => {

        if (result.length === 0) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const user = result[0];

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const token = jwt.sign(
            { id: user.id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({
            token,
            user: {
                id: user.id,
                username: user.username,
                email: user.email
            }
        });
    });
};
