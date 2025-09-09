const API_KEY = 'YOUR_API_KEY'; // Replace with your actual API key

export const fetchAirQualityData = async (city) => {
  try {
    // For now, return mock data
    return {
      location: {
        name: city,
        city: city,
        country: "Sample Country",
        coordinates: {
          latitude: 0,
          longitude: 0
        }
      },
      current: {
        aqi: 78,
        pm25: 23.5,
        pm10: 45.2,
        temperature: 31,
        humidity: 75,
        timestamp: new Date().toISOString(),
        description: "Moderate",
        pollutants: {
          no2: 15.2,
          so2: 8.4,
          o3: 35.1,
          co: 0.8
        }
      },
      forecast: {
        daily: [
          { date: "2024-03-20", aqi: 75, pm25: 22.1, temperature: 32 },
          { date: "2024-03-21", aqi: 82, pm25: 24.8, temperature: 31 },
          { date: "2024-03-22", aqi: 68, pm25: 19.5, temperature: 30 },
        ]
      }
    };
    
    // Actual API call (uncomment and modify when ready)
    /*
    const response = await fetch(`https://api.example.com/air-quality?city=${encodeURIComponent(city)}&apikey=${API_KEY}`);
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return await response.json();
    */
  } catch (error) {
    console.error('Error fetching air quality data:', error);
    throw error;
  }
};
