import { useState } from 'react'
import { Navbar } from './components/Navbar'
import { SearchBar } from './components/SearchBar'
import { AirQualityCard } from './components/AirQualityCard'
import { fetchAirQualityData } from './services/airQualityService'

function App() {
  const [airQualityData, setAirQualityData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (city) => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchAirQualityData(city);
      setAirQualityData(data);
    } catch (err) {
      setError('Failed to fetch air quality data. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <SearchBar onSearch={handleSearch} />
        
        {loading && (
          <div className="text-center">
            <p className="text-gray-600">Loading...</p>
          </div>
        )}

        {error && (
          <div className="max-w-md mx-auto my-4 p-4 bg-red-100 text-red-700 rounded">
            {error}
          </div>
        )}

        {airQualityData && !loading && !error && (
          <AirQualityCard data={airQualityData} />
        )}
      </main>
    </div>
  )
}

export default App
