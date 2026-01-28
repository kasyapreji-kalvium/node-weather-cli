# Node Weather CLI

A simple and elegant command-line weather application built with Node.js that fetches and displays real-time weather information from the OpenWeatherMap API.

## Features

- 🌍 Get weather information for any city worldwide
- 🌡️ Displays current temperature, feels like temperature, min/max temperatures
- 💨 Shows wind speed, humidity, pressure, and cloud coverage
- 🎨 Beautiful colored terminal output with emoji icons
- ⚡ Fast and lightweight
- 🛡️ Error handling for network issues and invalid cities
- 📝 Command-line argument parsing with helpful documentation

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- An OpenWeatherMap API key (free at [openweathermap.org](https://openweathermap.org/api))

## Installation

1. Clone this repository:
```bash
git clone https://github.com/yourusername/node-weather-cli.git
cd node-weather-cli
```

2. Install dependencies:
```bash
npm install
```

3. Get your API key from [OpenWeatherMap](https://openweathermap.org/api):
   - Sign up for a free account
   - Generate an API key from your account dashboard

4. Add your API key to the application:
   - Open `index.js`
   - Replace `'your_openweathermap_api_key_here'` with your actual API key:
   ```javascript
   const API_KEY = 'your_actual_api_key_here';
   ```

## Usage

### Basic usage:
```bash
npm start London
```

### Get weather for a city with spaces:
```bash
npm start "New York"
```

### Development mode (with auto-reload):
```bash
npm run dev
```

### Examples:
```bash
npm start Paris
npm start Tokyo
npm start "Los Angeles"
npm start Berlin
```

## Output Example

```
🌍 Fetching weather data...

═══════════════════════════════════
  Weather in London, GB
═══════════════════════════════════

📍 Location: London, GB
🌡️  Temperature: 15.2°C
🌤️  Condition: Cloudy
📝 Description: overcast clouds

Feels Like: 14.8°C
Min Temperature: 13.5°C
Max Temperature: 16.8°C
Humidity: 72%
Pressure: 1013 hPa
Wind Speed: 4.5 m/s
Cloudiness: 85%

═══════════════════════════════════
```

## Project Structure

```
node-weather-cli/
├── index.js              # Main application file
├── package.json          # Project dependencies and scripts
├── .gitignore            # Git ignore rules
├── README.md             # This file
└── node_modules/         # Dependencies (auto-generated)
```

## Dependencies

- **axios**: HTTP client for making API requests
- **chalk**: Terminal string styling with colors
- **yargs**: Command-line argument parser
- **nodemon**: (dev) Auto-restart application on file changes

## API Reference

This application uses the [OpenWeatherMap API](https://openweathermap.org/current)

Current weather data includes:
- Temperature (in Celsius)
- "Feels like" temperature
- Humidity percentage
- Atmospheric pressure
- Wind speed
- Cloud coverage
- Weather condition and description

## Error Handling

The application handles the following errors gracefully:

- **City not found**: When the provided city name doesn't exist
- **Network errors**: When internet connection is unavailable
- **API errors**: When there's an issue with the API response
- **Missing arguments**: When no city name is provided

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Author

Created as part of an AI-assisted development assignment showcasing professional workflow and collaboration with AI tools.

## Support

If you encounter any issues or have questions, please open an issue on the GitHub repository.

## Future Enhancements

- [ ] Add temperature unit conversion (Celsius/Fahrenheit)
- [ ] Add weather forecast (5-day, 7-day)
- [ ] Cache recent searches
- [ ] Add configuration file for API key
- [ ] Add multiple city comparison
- [ ] Add weather alerts
- [ ] Add historical weather data