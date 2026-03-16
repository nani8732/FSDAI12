const express = require('express'); 
const app = express(); 
 
// The port must be dynamic for cloud pla orms 
const PORT = process.env.PORT || 3000; 
 
app.get('/', (req, res) => { 
    res.json({ 
        status: "Success", 
        message: "Final Demo Deployment is Live!", 
        environment: process.env.NODE_ENV || "development", 
        mestamp: new Date().toISOString() 
    }); 
}); 
 
app.listen(PORT, () => { 
    console.log(`Server is running on http://localhost:${PORT}`); 
});