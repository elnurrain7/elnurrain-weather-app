require("dotenv").config();
const OPENWEATHER_API_KEY = process.env.OPENWEATHER_API_KEY;
// console.log(OPENWEATHER_API_KEY)

const express = require("express");
const app = express();

// app.get("/", (req, res) => {
//   res.send("Weather backend is running");
// });
app.use(express.static(__dirname + "/public"));

app.get("/weather", async (req, res) => {
    const { city } = req.query;

    try {
        // Weather API operations go here
        const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?units=metric&q=${city}&appid=${OPENWEATHER_API_KEY}`;
        const response = await fetch(weatherUrl);

        if (!response.ok) {
            // return res.status(404).json({ error: "City not founds." });
            if (response.status === 404) { 
                return res.status(404).json({ error: "City not found." });
            }
            else {
                return res.status(500).json({ error: "Weather service error." });
            }

        }

        const data = await response.json();
        res.json(data);

    } catch (error) {
        // Handle errors here
        return res.status(502).json({ error: "Unable to reach weather service." });
    }

})

app.listen(3000, () => { console.log("Server running on http://localhost:3000"); });