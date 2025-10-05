# AirTime-The-Personal-Pollution-Budget
AirTime is a web-based platform that transforms NASA’s TEMPO satellite data, ground sensors, and weather forecasts into a personal “pollution budget.” It tracks real-time exposure, sends alerts, and suggests safer times for outdoor activities, helping people make healthier daily choices.
## 🚀 Quick Start for Developers

### Prerequisites
- **Python 3.8+** (for backend)
- **Node.js 16+** (for frontend)
- **npm or yarn** (package manager)

### 1. Clone & Setup
```bash
git clone https://github.com/Hemz2006/AirTime-The-Personal-Pollution-Budget

```

### 2. Backend Setup
```bash
cd backend

# Install dependencies
npm install
npm install @tailwindcss/forms
npm install -D @types/proj4
npm install geotiff proj4
npm ls geotiff proj4
npm run type-check

# Create environment file
cp .env.example .env

# Edit .env with your NASA credentials
# NASA_TOKEN=your_nasa_jwt_token_here
# NASA_USERNAME=your_nasa_username
# WAQI_API_KEY=your_waqi_key (optional)

# Start the FastAPI server (Windows)
python zephra_api.py

# Or use the batch file (Windows)
start_backend.bat
```


### 3. Frontend Setup
```bash
cd frontend
npm start


```


## 🔐 Environment Configuration

The application requires proper environment variables for security and functionality.

### Required Environment Variables
Create a `.env` file in the backend directory with:

```env
# # NASA API Configuration (Required for real data)
NASA_TOKEN=your_nasa_jwt_token_here
NASA_USERNAME=your_nasa_username

# WAQI API (Optional - used as fallback)
WAQI_API_KEY=your_waqi_api_key

# Server Configuration
DEBUG=true
LOG_LEVEL=INFO
HOST=0.0.0.0
PORT=5000
CORS_ORIGINS=http://localhost:5173,http://localhost:3000
```

### Getting NASA Token
1. Register at [NASA Earthdata Login](https://urs.earthdata.nasa.gov/users/new)
2. Apply for data access permissions
3. Generate JWT token for API access
4. Add token to your `.env` file

**Security Note**: Never commit `.env` files to version control!

## Tech Stack:

- **Frontend**: React.js with TypeScript,TailWindCSS,Lucide React
- **Backend**: Browser Geolocation API, BigDataCloud API (reverse geocoding), async/await, mock data simulation
- **Data Sources**: Mock AQI/PM₂.₅/ozone data + location-based generation (TEMPO/OpenAQ planned)
- **Model**:Custom exposure calculations with geolocation, real-time updates, and error handling fallbacks
- **Deployment**:  Vite build for Vercel/Netlify cloud hosting
  
## 🏗️ Architecture

```
AirTime/
├── backend/                 # Node.js/Express for secure APIs
│   ├── server.js           # Main server (CORS, routes, .env load)
│   ├── routes/
│   │   └── aqi.js          # Endpoints: /api/aqi/:lat/:lon (NASA/WAQI fetches)
│   ├── models/
│   │   └── exposure.js     # Budget calc: AQI × time × activity
│   ├── .env                # Keys: NASA_TOKEN, WAQI_API_KEY; PORT=5000
│   └── package.json        # Deps: express, axios, dotenv, cors
├── frontend/               # React TS with Vite
│   ├── src/
│   │   ├── components/     # UI: Dashboard.tsx, Home.tsx, Navigation.tsx
│   │   ├── hooks/          # useGeolocation.ts, useAQI.ts
│   │   ├── utils/          # mocks.ts (fake AQI data)
│   │   ├── App.tsx         # Routing + main logic
│   │   └── main.tsx        # Entry point
│   ├── .env                # REACT_APP_BACKEND_URL=http://localhost:5000
│   ├── package.json        # Deps: react, typescript, shadcn/ui, tailwindcss, axios
│   └── vite.config.ts      # Proxy: /api → localhost:5000; port 5173
├── docs/
│   └── README.md           # Setup, run instructions
└── .gitignore              # Ignore node_modules, .env
```

```

### APIs Used
1. **TEMPO**:  - Air quality satellite data
2. **WAQI**: - Real-time global air quality index with PM₂.₅ and health impacts
3. **OpenAQ**:  - Open platform for worldwide air quality measurements and historical data



## 🔍 Troubleshooting

### Common Backend Issues
```bash
# Port 5000 in use
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Missing dependencies
pip install fastapi uvicorn aiohttp requests python-multipart
```

### Common Frontend Issues
```bash
# Clear npm cache
npm cache clean --force
rm -rf node_modules package-lock.json
npm install

# Proxy connection issues - ensure backend is running on port 5000
```

## 📦 Production Deployment

### Backend
```bash
pip install gunicorn
gunicorn -w 4 -k uvicorn.workers.UvicornWorker zephra_api:app --bind 0.0.0.0:5000
```

### Frontend
```bash
npm run build
npx serve dist
```

## Features:

🌍 **Real-time Environmental Data** – Live air quality, weather, satellite observations  
💨 **Location-Specific Modeling** – Realistic data patterns for any global location  
📡 **NASA Satellite Integration** – Authenticated TEMPO, MERRA-2, MODIS data access  
📊 **Interactive Visualizations** – Beautiful charts with Chart.js, color-coded AQI  
🩺 **Health Impact Assessment** – Respiratory and cardiovascular risk analysis  
🔮 **12-Hour Forecasting** – Predictive AQI with confidence intervals  
🌐 **Progressive Web App** – Installable, offline-capable dashboard  
⚡ **FastAPI Performance** – Async backend with enhanced data processing  

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request
