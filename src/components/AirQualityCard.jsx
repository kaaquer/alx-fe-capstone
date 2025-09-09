import React from 'react';

export const AirQualityCard = ({ data }) => {
  const getAQIColor = (aqi) => {
    if (aqi <= 50) return 'bg-green-100 text-green-800';
    if (aqi <= 100) return 'bg-yellow-100 text-yellow-800';
    if (aqi <= 150) return 'bg-orange-100 text-orange-800';
    if (aqi <= 200) return 'bg-red-100 text-red-800';
    if (aqi <= 300) return 'bg-purple-100 text-purple-800';
    return 'bg-gray-100 text-gray-800';
  };

  const getAQIDescription = (aqi) => {
    if (aqi <= 50) return 'Good';
    if (aqi <= 100) return 'Moderate';
    if (aqi <= 150) return 'Unhealthy for Sensitive Groups';
    if (aqi <= 200) return 'Unhealthy';
    if (aqi <= 300) return 'Very Unhealthy';
    return 'Hazardous';
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-md mx-auto">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800">{data.location.name}</h2>
          <p className="text-gray-600">{data.location.city}, {data.location.country}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getAQIColor(data.current.aqi)}`}>
          AQI: {data.current.aqi}
        </span>
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-medium text-gray-800">Current Conditions</h3>
          <p className="text-gray-600">{getAQIDescription(data.current.aqi)}</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 p-3 rounded">
            <p className="text-sm text-gray-600">PM2.5</p>
            <p className="text-lg font-medium text-gray-800">{data.current.pm25} µg/m³</p>
          </div>
          <div className="bg-gray-50 p-3 rounded">
            <p className="text-sm text-gray-600">PM10</p>
            <p className="text-lg font-medium text-gray-800">{data.current.pm10} µg/m³</p>
          </div>
        </div>

        <div className="border-t pt-4">
          <h3 className="text-lg font-medium text-gray-800 mb-2">Other Pollutants</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">NO₂</p>
              <p>{data.current.pollutants.no2} ppb</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">SO₂</p>
              <p>{data.current.pollutants.so2} ppb</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">O₃</p>
              <p>{data.current.pollutants.o3} ppb</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">CO</p>
              <p>{data.current.pollutants.co} ppm</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
