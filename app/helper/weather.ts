// app/helper/weather.ts
const OPEN_METEO_URL = 'https://api.open-meteo.com/v1/forecast';

export interface CurrentWeather {
  temp: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  description: string;
  city: string;
  country: string;
  rainChance?: number;
  precipitation?: number;
}

export interface ForecastDay {
  day: string;
  date: string;
  month: string;
  high: number;
  low: number;
  icon: string;
  description: string;
  isToday: boolean;
  rainChance: number;
  precipitation: number;
}

export interface ExtendedForecast {
  today: ForecastDay | null;
  tomorrow: ForecastDay | null;
  dayAfter: ForecastDay | null;
  weekForecast: ForecastDay[];
}

// Sarangpur, Haryana coordinates
export const VILLAGE_COORDS = {
  lat: 29.0588,
  lon: 75.7146,
};

// Get current weather with rain prediction
export async function getCurrentWeather(lat: number, lon: number): Promise<CurrentWeather | null> {
  try {
    const url = `${OPEN_METEO_URL}?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation_probability,precipitation&daily=precipitation_probability_max,precipitation_sum&timezone=auto&forecast_days=3`;
    
    const response = await fetch(url);
    const data = await response.json();

    if (!data.current_weather) {
      return null;
    }

    const currentHour = new Date().getHours();
    
    const rainChance = data.hourly?.precipitation_probability?.[currentHour] || 0;
    const precipitation = data.hourly?.precipitation?.[currentHour] || 0;

    return {
      temp: Math.round(data.current_weather.temperature),
      feelsLike: Math.round(data.hourly?.apparent_temperature?.[currentHour] || data.current_weather.temperature),
      humidity: Math.round(data.hourly?.relative_humidity_2m?.[currentHour] || 0),
      windSpeed: Math.round(data.current_weather.windspeed * 3.6),
      description: getWeatherDescription(data.current_weather.weathercode),
      city: 'Sarangpur',
      country: 'IN',
      rainChance: rainChance,
      precipitation: precipitation,
    };
  } catch (error) {
    console.error('Error fetching current weather:', error);
    return null;
  }
}

// ✅ NEW: Get weather forecast (5 days) - Direct Open-Meteo
export async function getWeatherForecast(lat: number, lon: number): Promise<ForecastDay[] | null> {
  try {
    const url = `${OPEN_METEO_URL}?latitude=${lat}&longitude=${lon}&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum&timezone=auto&forecast_days=7`;
    
    const response = await fetch(url);
    const data = await response.json();

    if (!data.daily) {
      return null;
    }

    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const today = new Date();
    const todayDate = today.getDate();
    const todayMonth = today.getMonth();

    const forecast: ForecastDay[] = [];

    for (let i = 0; i < data.daily.time.length && i < 7; i++) {
      const date = new Date(data.daily.time[i]);
      
      forecast.push({
        day: dayNames[date.getDay()],
        date: date.getDate().toString(),
        month: monthNames[date.getMonth()],
        high: Math.round(data.daily.temperature_2m_max[i]),
        low: Math.round(data.daily.temperature_2m_min[i]),
        icon: getWeatherIconCode(data.daily.weathercode[i]),
        description: getWeatherDescription(data.daily.weathercode[i]),
        isToday: date.getDate() === todayDate && date.getMonth() === todayMonth,
        rainChance: data.daily.precipitation_probability_max?.[i] || 0,
        precipitation: data.daily.precipitation_sum?.[i] || 0,
      });
    }

    return forecast;
  } catch (error) {
    console.error('Error fetching forecast:', error);
    return null;
  }
}

// Get extended forecast with today, tomorrow, day after
export async function getExtendedForecast(lat: number, lon: number): Promise<ExtendedForecast | null> {
  try {
    const url = `${OPEN_METEO_URL}?latitude=${lat}&longitude=${lon}&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum&timezone=auto&forecast_days=7`;
    
    const response = await fetch(url);
    const data = await response.json();

    if (!data.daily) {
      return null;
    }

    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const today = new Date();
    const todayDate = today.getDate();
    const todayMonth = today.getMonth();

    const forecast: ForecastDay[] = [];

    for (let i = 0; i < data.daily.time.length && i < 7; i++) {
      const date = new Date(data.daily.time[i]);
      
      forecast.push({
        day: dayNames[date.getDay()],
        date: date.getDate().toString(),
        month: monthNames[date.getMonth()],
        high: Math.round(data.daily.temperature_2m_max[i]),
        low: Math.round(data.daily.temperature_2m_min[i]),
        icon: getWeatherIconCode(data.daily.weathercode[i]),
        description: getWeatherDescription(data.daily.weathercode[i]),
        isToday: date.getDate() === todayDate && date.getMonth() === todayMonth,
        rainChance: data.daily.precipitation_probability_max?.[i] || 0,
        precipitation: data.daily.precipitation_sum?.[i] || 0,
      });
    }

    const todayForecast = forecast.find(f => f.isToday) || null;
    
    const tomorrowDate = new Date();
    tomorrowDate.setDate(tomorrowDate.getDate() + 1);
    const tomorrowForecast = forecast.find(f => {
      return parseInt(f.date) === tomorrowDate.getDate() && 
             f.month === monthNames[tomorrowDate.getMonth()];
    }) || null;
    
    const dayAfterDate = new Date();
    dayAfterDate.setDate(dayAfterDate.getDate() + 2);
    const dayAfterForecast = forecast.find(f => {
      return parseInt(f.date) === dayAfterDate.getDate() && 
             f.month === monthNames[dayAfterDate.getMonth()];
    }) || null;

    return {
      today: todayForecast,
      tomorrow: tomorrowForecast,
      dayAfter: dayAfterForecast,
      weekForecast: forecast,
    };
  } catch (error) {
    console.error('Error fetching extended forecast:', error);
    return null;
  }
}

// Get weather description
function getWeatherDescription(code: number): string {
  const weatherCodes: Record<number, string> = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Fog',
    48: 'Depositing rime fog',
    51: 'Light drizzle',
    53: 'Moderate drizzle',
    55: 'Dense drizzle',
    61: 'Slight rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    71: 'Slight snow fall',
    73: 'Moderate snow fall',
    75: 'Heavy snow fall',
    80: 'Slight rain showers',
    81: 'Moderate rain showers',
    82: 'Violent rain showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with slight hail',
    99: 'Thunderstorm with heavy hail',
  };
  return weatherCodes[code] || 'Unknown';
}

// Get weather icon code
function getWeatherIconCode(code: number): string {
  if (code === 0) return '01d';
  if (code === 1 || code === 2) return '02d';
  if (code === 3) return '03d';
  if (code === 45 || code === 48) return '50d';
  if (code >= 51 && code <= 55) return '09d';
  if (code >= 61 && code <= 65) return '10d';
  if (code >= 71 && code <= 75) return '13d';
  if (code >= 80 && code <= 82) return '09d';
  if (code >= 95 && code <= 99) return '11d';
  return '01d';
}

// Check if rain is expected
export function isRainExpected(rainChance: number): boolean {
  return rainChance >= 30;
}

// Get rain alert message
export function getRainAlert(rainChance: number): string {
  if (rainChance >= 70) return '🌧️ Heavy rain expected!';
  if (rainChance >= 50) return '☔ Moderate rain likely';
  if (rainChance >= 30) return '🌦️ Light rain possible';
  return '☀️ No rain expected';
}