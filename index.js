#!/usr/bin/env node

const axios = require('axios');
const chalk = require('chalk');
const yargs = require('yargs/yargs');
const { hideBin } = require('yargs/helpers');

// API Configuration
const API_KEY = 'your_openweathermap_api_key_here';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

/**
 * Fetch weather data from OpenWeatherMap API
 * @param {string} city - The city name to get weather for
 * @returns {Promise<Object>} Weather data object
 */
async function fetchWeather(city) {
  try {
    if (!city) {
      console.error(chalk.red('✗ Error: Please provide a city name'));
      process.exit(1);
    }

    const response = await axios.get(BASE_URL, {
      params: {
        q: city,
        appid: API_KEY,
        units: 'metric'
      }
    });

    return response.data;
  } catch (error) {
    if (error.response && error.response.status === 404) {
      console.error(chalk.red(`✗ Error: City "${city}" not found`));
    } else if (error.code === 'ENOTFOUND') {
      console.error(chalk.red('✗ Error: Network connection failed. Please check your internet connection.'));
    } else {
      console.error(chalk.red(`✗ Error: ${error.message}`));
    }
    process.exit(1);
  }
}

/**
 * Display weather information in a formatted way
 * @param {Object} data - Weather data from API
 */
function displayWeather(data) {
  const { name, sys, main, weather, wind, clouds } = data;

  console.log('\n');
  console.log(chalk.cyan.bold(`═══════════════════════════════════`));
  console.log(chalk.cyan.bold(`  Weather in ${name}, ${sys.country}`));
  console.log(chalk.cyan.bold(`═══════════════════════════════════`));
  console.log('\n');

  // Temperature and conditions
  console.log(chalk.yellow(`📍 Location: ${chalk.white(name)}, ${chalk.white(sys.country)}`));
  console.log(chalk.yellow(`🌡️  Temperature: ${chalk.white(main.temp + '°C')}`));
  console.log(chalk.yellow(`🌤️  Condition: ${chalk.white(weather[0].main)}`));
  console.log(chalk.yellow(`📝 Description: ${chalk.white(weather[0].description)}`));
  
  console.log('\n');

  // Additional details
  console.log(chalk.magenta(`Feels Like: ${chalk.white(main.feels_like + '°C')}`));
  console.log(chalk.magenta(`Min Temperature: ${chalk.white(main.temp_min + '°C')}`));
  console.log(chalk.magenta(`Max Temperature: ${chalk.white(main.temp_max + '°C')}`));
  console.log(chalk.magenta(`Humidity: ${chalk.white(main.humidity + '%')}`));
  console.log(chalk.magenta(`Pressure: ${chalk.white(main.pressure + ' hPa')}`));
  console.log(chalk.magenta(`Wind Speed: ${chalk.white(wind.speed + ' m/s')}`));
  console.log(chalk.magenta(`Cloudiness: ${chalk.white(clouds.all + '%')}`));

  console.log('\n');
  console.log(chalk.cyan.bold(`═══════════════════════════════════`));
  console.log('\n');
}

/**
 * Main function
 */
async function main() {
  const argv = yargs(hideBin(process.argv))
    .command('$0 <city>', 'Get weather for a city', (yargs) => {
      return yargs.positional('city', {
        describe: 'The city name to get weather for',
        type: 'string'
      });
    })
    .alias('h', 'help')
    .alias('v', 'version')
    .example('$0 London', 'Get weather for London')
    .example('$0 "New York"', 'Get weather for New York')
    .strict()
    .parseSync();

  const city = argv.city;

  // Show API configuration warning if using default key
  if (API_KEY === 'your_openweathermap_api_key_here') {
    console.warn(chalk.yellow('\n⚠️  Warning: Using default API key. Please set your own OpenWeatherMap API key in index.js\n'));
  }

  console.log(chalk.blue('\n🌍 Fetching weather data...\n'));

  const weatherData = await fetchWeather(city);
  displayWeather(weatherData);
}

// Run the application
main().catch((error) => {
  console.error(chalk.red(`✗ Unexpected error: ${error.message}`));
  process.exit(1);
});
