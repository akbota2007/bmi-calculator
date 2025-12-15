const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));

// GET / - Render the HTML form
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// POST /calculate-bmi - Calculate BMI
app.post('/calculate-bmi', (req, res) => {
    const { weight, height } = req.body;
    
    // Validate inputs
    const weightNum = parseFloat(weight);
    const heightNum = parseFloat(height);
    
    if (isNaN(weightNum) || isNaN(heightNum) || weightNum <= 0 || heightNum <= 0) {
        return res.json({
            success: false,
            message: 'Please enter valid positive numbers for weight and height.'
        });
    }
    
    // Calculate BMI: weight (kg) / height² (m)
    const bmi = weightNum / (heightNum * heightNum);
    const bmiValue = bmi.toFixed(2);
    // Determine category
    let category = '';
    let color = '';
    
    if (bmi < 18.5) {
        category = 'Underweight';
        color = 'blue';
    } else if (bmi >= 18.5 && bmi < 24.9) {
        category = 'Normal weight';
        color = 'green';
    } else if (bmi >= 25 && bmi < 29.9) {
        category = 'Overweight';
        color = 'orange';
    } else {
        category = 'Obese';
        color = 'red';
    }
    
    // Return result
    res.json({
        success: true,
        bmi: bmiValue,
        category: category,
        color: color,
        message: `Your BMI is ${bmiValue}, which is categorized as ${category}.`
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`BMI Calculator server is running on http://localhost:${PORT}`);
});