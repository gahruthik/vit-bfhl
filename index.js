const express = require('express');
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

// GET /bfhl route - for testing server status
app.get('/bfhl', (req, res) => {
    res.status(200).json({
        is_success: true,
        message: "Server is running. Use POST /bfhl to test the API."
    });
});

// POST /bfhl route - main API
app.post('/bfhl', (req, res) => {
    try {
        const { data } = req.body;

        if (!data || !Array.isArray(data)) {
            return res.status(400).json({ is_success: false, message: "Invalid input. 'data' must be an array." });
        }

        let even_numbers = [];
        let odd_numbers = [];
        let alphabets = [];
        let special_characters = [];
        let sum = 0;
        let concat_string = "";

        data.forEach(item => {
            if (!isNaN(item)) {
                // Numeric string
                let num = Number(item);
                sum += num;
                if (num % 2 === 0) even_numbers.push(item.toString());
                else odd_numbers.push(item.toString());
            } else if (/^[a-zA-Z]+$/.test(item)) {
                alphabets.push(item.toUpperCase());
                concat_string += item;
            } else {
                special_characters.push(item);
            }
        });

        // Reverse concatenation string with alternating caps
        let revConcat = concat_string.split('')
            .reverse()
            .map((ch, idx) => idx % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase())
            .join('');

        const response = {
            is_success: true,
            user_id: "ga_hruthik",
            email: "gahruthik2005@gmail.com",
            roll_number: "22BCE9999",
            odd_numbers,
            even_numbers,
            alphabets,
            special_characters,
            sum: sum.toString(),
            concat_string: revConcat
        };

        res.status(200).json(response);

    } catch (err) {
        res.status(500).json({ is_success: false, message: err.message });
    }
});

// Start server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
