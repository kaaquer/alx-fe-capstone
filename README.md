# Air Quality Tracker

A modern React application for tracking air quality in different cities. This project combines features from both the Air Quality App and Energy Air Quality Tracker, providing a responsive and user-friendly interface for monitoring air quality data.

## Features

- Search for air quality data by city
- View detailed air quality information including:
  - Air Quality Index (AQI)
  - PM2.5 and PM10 levels
  - Other pollutants (NO₂, SO₂, O₃, CO)
- Responsive design that works on all screen sizes
- Modern, clean user interface

## Technologies Used

- React
- Vite
- Tailwind CSS
- Radix UI Components

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Project Structure

```
air-quality-tracker/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── SearchBar.jsx
│   │   └── AirQualityCard.jsx
│   ├── services/
│   │   └── airQualityService.js
│   ├── App.jsx
│   └── main.jsx
├── public/
│   └── assets/
└── package.json
```

## Development

The project is built using React with Vite for fast development and builds. It uses Tailwind CSS for styling and Radix UI components for a consistent design system.

To contribute:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - feel free to use this project for your own purposes.

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
