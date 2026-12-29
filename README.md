# 🌤️ Weather App

A full-stack weather application built with **HTML, CSS, JavaScript, Node.js and Express.js**, integrated with the OpenWeather API to retrieve real-time weather information for different cities.

The application demonstrates frontend-backend communication, REST API integration, server-side environment variable management and error handling.

## 📸 Application Preview

<!-- Add your application screenshot here -->

![Weather App Preview](screenshots/weather-app.png)

## ✨ Features

- **City Search:** Search for weather information by entering a city name.
- **Real-Time Weather Data:** Retrieve current weather information using the OpenWeather API.
- **Weather Dashboard:** Display temperature, humidity, wind speed and weather conditions.
- **Dynamic Weather Icons:** Display weather icons based on the returned weather conditions.
- **Input Validation:** Prevent empty city searches.
- **Error Handling:** Handle invalid city names and unsuccessful API requests.
- **Secure API Integration:** Keep the OpenWeather API key on the backend using environment variables.

## 🛠️ Technologies Used

| Technology      | Purpose                         |
| --------------- | ------------------------------- |
| HTML5           | Application structure           |
| CSS3            | Styling and layout              |
| JavaScript      | Frontend functionality          |
| Node.js         | Backend runtime                 |
| Express.js      | Backend server and API routes   |
| dotenv          | Environment variable management |
| OpenWeather API | Weather data provider           |

## 🏗️ Application Architecture

The application follows a client-server architecture.

Instead of allowing the frontend to communicate directly with OpenWeather, requests are handled through an Express.js backend.

**Request flow:**

1. The user enters a city name in the frontend.
2. JavaScript sends a GET request to the Express backend.
3. The backend receives the city through `req.query`.
4. The backend retrieves the API key from environment variables.
5. The backend requests weather information from OpenWeather.
6. The response is parsed and returned to the frontend as JSON.
7. The frontend processes the returned data and updates the dashboard.

```text
User
 |
 v
Frontend (HTML, CSS, JavaScript)
 |
 | GET /weather?city=Lagos
 v
Express.js Backend
 |
 | Retrieves API key from .env
 v
OpenWeather API
 |
 | Weather Data (JSON)
 v
Express.js Backend
 |
 | JSON Response
 v
Frontend Dashboard
```

## 📁 Project Structure

```text
weather-app/
│
├── public/
│   ├── images/
│   ├── index.html
│   ├── scripts.js
│   └── style.css
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## ⚙️ Installation and Setup

Follow these instructions to run the application locally.

### 1. Clone the repository

```bash
git clone https://github.com/elnurrain7/elnurrain-weather-app.git
```

### 2. Navigate into the project directory

```bash
cd elnurrain-weather-app
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

Add your OpenWeather API key:

```env
OPENWEATHER_API_KEY=your_api_key_here
```

You can obtain an API key from [OpenWeather](https://openweathermap.org/api).

**Important:** Never upload your actual `.env` file or API key to GitHub.

### 5. Start the application

```bash
node server.js
```

### 6. Open the application

Visit:

```text
http://localhost:3000
```

## 🔌 Backend API Endpoint

The application exposes the following endpoint:

### Get Weather Information

**Endpoint:**

```http
GET /weather?city={cityName}
```

**Example request:**

```http
GET /weather?city=Lagos
```

**Successful response:**

Returns weather information in JSON format.

**Error responses:**

| HTTP Status | Description                                        |
| ----------- | -------------------------------------------------- |
| 200         | Weather information retrieved successfully         |
| 400         | Invalid or missing city input (planned validation) |
| 404         | City not found                                     |
| 500         | Weather service returned an unsuccessful response  |
| 502         | Unable to reach the weather service                |

## 🔐 Security Considerations

- API credentials are stored in environment variables.
- dotenv loads environment variables into the Node.js application.
- `.gitignore` excludes `.env` and `node_modules/` from version control.
- The frontend communicates with the backend instead of exposing the API key directly.

## 🚀 Future Improvements

Potential improvements for future versions include:

- Five-day weather forecasts.
- Geolocation-based weather detection.
- Search history and favorite cities.
- Loading indicators and improved error notifications.
- Improved mobile responsiveness.
- Deployment to a cloud hosting platform.

## 👨‍💻 Author

**Muhammad Nurrain**

GitHub: [@elnurrain7](https://github.com/elnurrain7)

---

_Built as a practical project to explore full-stack JavaScript development, backend integration and external API consumption._
