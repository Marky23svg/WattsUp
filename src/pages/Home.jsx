import React, { useState, useEffect, useCallback } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import ReactDOM from 'react-dom/client'
import { useNavigate } from 'react-router-dom'
import 'leaflet/dist/leaflet.css'
import { FaLocationDot, FaMap, FaChargingStation } from "react-icons/fa6";
import { PiLightningFill } from "react-icons/pi";
import { BiCurrentLocation, BiNavigation } from "react-icons/bi";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { GiPathDistance } from "react-icons/gi";
// ==================== FEATURE 2: STATION AMENITIES ICONS ====================
import { FaClock, FaParking, FaShieldAlt, FaWifi, FaCoffee, FaToilet, FaStore } from "react-icons/fa";

// ==================== FEATURE 10: OFFLINE CACHE HOOK ====================
import { useOfflineCache } from '../hooks/useOfflineCache';

// Fix Leaflet default icon issues
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})



// Custom lightning icon for charging stations
const greenIcon = new L.Icon({
  iconUrl: '/images/lightning.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [42, 42],
  shadowSize: [41, 41],
  iconAnchor: [16, 41],
  popupAnchor: [0, -32],
  
})

// Green icon for user location
const blueIcon = new L.Icon({
  iconUrl: '/images/green-marker.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
})

// Component to fly map to user location
function FlyToLocation({ location }) {
  const map = useMap()
  useEffect(() => {
    if (location) {
      map.flyTo([location.lat, location.lng], 13)
    }
  }, [location, map])
  return null
}

// Your OpenChargeMap API Key
const OPENCHARGE_API_KEY = import.meta.env.VITE_OPENCHARGE_API_KEY

function Home() {
  // ==================== STATE VARIABLES ====================
  const [location, setLocation] = useState(null)
  const [message, setMessage] = useState('')
  const [stations, setStations] = useState([])
  const [loading, setLoading] = useState(false)
  const [selectedStation, setSelectedStation] = useState(null)
  
  //For buttons
  const navigate = useNavigate();

  // ==================== FEATURE 10: OFFLINE MODE STATE ====================
  const { isOnline, saveToCache, loadFromCache, getLastLocation } = useOfflineCache();
  const [isOfflineMode, setIsOfflineMode] = useState(false);

  // ==================== FEATURE 2: STATION AMENITIES DATA ====================
  // Function to get amenities based on station data
  const getStationAmenities = (station) => {
    const amenities = [];
    
    // Basic amenities (always show for now - can be expanded with real API data)
    amenities.push({ icon: <FaClock className="text-white/60 text-xs" />, label: '24/7' });
    amenities.push({ icon: <FaParking className="text-white/60 text-xs" />, label: 'Parking' });
    amenities.push({ icon: <FaShieldAlt className="text-white/60 text-xs" />, label: 'Security' });
    
    // Optional amenities based on station data (if available)
    if (station.AddressInfo?.Title?.toLowerCase().includes('mall') || 
        station.AddressInfo?.Title?.toLowerCase().includes('shopping')) {
      amenities.push({ icon: <FaStore className="text-white/60 text-xs" />, label: 'Near Shop' });
    }
    
    if (station.AddressInfo?.Title?.toLowerCase().includes('cafe') || 
        station.AddressInfo?.Title?.toLowerCase().includes('starbucks')) {
      amenities.push({ icon: <FaCoffee className="text-white/60 text-xs" />, label: 'Coffee' });
    }
    
    return amenities;
  };

  // ==================== FEATURE 10: LOAD CACHED DATA ON MOUNT ====================
  useEffect(() => {
    // Try to load cached data when app starts
    if (!isOnline) {
      const cached = loadFromCache();
      if (cached && cached.stations) {
        setStations(cached.stations);
        const lastLoc = getLastLocation();
        if (lastLoc) {
          setLocation(lastLoc);
        }
        setMessage('Offline Mode: Showing cached stations from your last search');
        setIsOfflineMode(true);
      }
    }
  }, []);

  // ==================== FEATURE 1: GET USER LOCATION (UPDATED WITH OFFLINE SUPPORT) ====================
  const getLocation = () => {
    if (navigator.geolocation && isOnline) {
      setMessage('Getting your location...')
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const userLocation = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          }
          setLocation(userLocation)
          setMessage('Location found! Searching for nearby charging stations...')
          await fetchNearbyStations(userLocation.lat, userLocation.lng)
        },
        (error) => {
          console.error('Location error:', error)
          // Try to use cached location when offline or error
          const cachedLocation = getLastLocation()
          if (cachedLocation) {
            setLocation(cachedLocation)
            const cached = loadFromCache()
            if (cached && cached.stations) {
              setStations(cached.stations)
              setMessage('📡 Using cached location and stations (offline mode)')
              setIsOfflineMode(true)
            } else {
              setMessage('Using cached location. Please enable location for real-time stations.')
            }
          } else if (error.code === 1) {
            setMessage('Please allow location access to find nearby charging stations.')
          } else {
            setMessage('Could not get your location. Please try again.')
          }
        }
      )
    } else if (!isOnline) {
      // Offline mode - use cached data
      const cachedLocation = getLastLocation()
      if (cachedLocation) {
        setLocation(cachedLocation)
        const cached = loadFromCache()
        if (cached && cached.stations) {
          setStations(cached.stations)
          setMessage('Offline Mode: Showing cached stations from your last search')
          setIsOfflineMode(true)
        } else {
          setMessage('Offline Mode: No cached stations available. Go online to search.')
        }
      } else {
        setMessage('Offline Mode: No cached data available. Please connect to the internet.')
      }
    } else {
      setMessage('Geolocation is not supported by your browser.')
    }
  }

  // ==================== FETCH NEARBY STATIONS FROM API ====================
  const fetchNearbyStations = async (lat, lng) => {
    setLoading(true)
    try {
      const radius = 20
      const url = `https://api.openchargemap.io/v3/poi/?output=json&latitude=${lat}&longitude=${lng}&maxresults=50&compact=true&verbose=false&distanceunit=km&distance=${radius}&key=${OPENCHARGE_API_KEY}`
      
      const response = await fetch(url)
      const data = await response.json()
      
      const publicStations = data.filter(station => station.UsageTypeID === 1)
      setStations(publicStations)
      
      // ==================== FEATURE 10: SAVE TO CACHE FOR OFFLINE USE ====================
      saveToCache(publicStations, { lat, lng })
      
      if (publicStations.length === 0) {
        setMessage(`No public charging stations found within ${radius}km. Try a different area.`)
      } else {
        setMessage(`Found ${publicStations.length} public charging stations near you!`)
      }
    } catch (error) {
      console.error('Error fetching stations:', error)
      
      // ==================== FEATURE 10: USE CACHED DATA WHEN OFFLINE ====================
      if (!isOnline) {
        const cached = loadFromCache()
        if (cached && cached.stations) {
          setStations(cached.stations)
          setMessage('Offline Mode: Showing previously loaded stations')
          setIsOfflineMode(true)
        } else {
          setMessage('No offline data available. Please connect to the internet.')
        }
      } else {
        setMessage('Error loading charging stations. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  // ==================== CALCULATE DISTANCE BETWEEN TWO POINTS ====================
  const getDistance = (lat1, lng1, lat2, lng2) => {
    const R = 6371
    const dLat = (lat2 - lat1) * Math.PI / 180
    const dLon = (lng2 - lng1) * Math.PI / 180
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI/180) * Math.cos(lat2 * Math.PI/180) *
              Math.sin(dLon/2) * Math.sin(dLon/2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
    return R * c
  }

  // ==================== GET DIRECTIONS USING GOOGLE MAPS ====================
  const getDirections = (station) => {
    if (!location) {
      setMessage('Please find your location first')
      return
    }
    
    const origin = `${location.lat},${location.lng}`
    const destination = `${station.AddressInfo.Latitude},${station.AddressInfo.Longitude}`
    const directionsUrl = `https://www.google.com/maps/dir/${origin}/${destination}`
    window.open(directionsUrl, '_blank')
  }

  // ==================== GET STATIONS SORTED BY DISTANCE ====================
  const getSortedStations = () => {
    if (!location) return stations
    return [...stations].sort((a, b) => {
      const distA = getDistance(location.lat, location.lng, a.AddressInfo.Latitude, a.AddressInfo.Longitude)
      const distB = getDistance(location.lat, location.lng, b.AddressInfo.Latitude, b.AddressInfo.Longitude)
      return distA - distB
    })
  }

  return (
    <div className="h-screen bg-gradient-to-br from-[#2c3e50] to-[#2ecc71] flex flex-col overflow-hidden">
      
      {/* ==================== HEADER SECTION ==================== */}
      <div className="bg-[#2c3e50]/50 backdrop-blur-sm border-b border-white/10 text-white p-4 flex justify-between items-center flex-wrap gap-3 shadow-lg flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="bg-white/10 p-2 rounded-full">
            <PiLightningFill className="text-amber-300 text-2xl drop-shadow-[0_0_8px_#f59e0b]" />
          </div>
          <div>
            <h1 className="text-xl font-bold">WattsUp</h1>
            <p className="text-xs text-white/70">Find charging stations near you</p>
          </div>
        </div>
        
        <button
          onClick={getLocation}
          className="bg-green-500 hover:bg-green-600 drop-shadow-[0_0_3px_rgba(34,197,94,0.8)] text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 flex items-center sm:ml-14 gap-1 shadow-md cursor-pointer"
        >
          <BiCurrentLocation className="text-lg" />
          Find Nearby Stations
        </button>
        
        <button
            onClick={() => navigate("/")}
            className="bg-white/20 hover:bg-white/10 border border-white/20 hover:border-white/70 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 cursor-pointer"
          >
            Back
          </button>

        
      </div>

      {/* ==================== FEATURE 10: OFFLINE MODE INDICATOR ==================== */}
      {!isOnline && (
        <div className="bg-red-700 text-white p-2 text-center text-xs flex items-center justify-center gap-2 flex-shrink-0">
           You're offline. Showing cached stations from your last search.
        </div>
      )}
      
      {isOfflineMode && isOnline && (
        <div className="bg-green-500 text-white p-2 text-center text-xs flex items-center justify-center gap-2 flex-shrink-0">
           Back online! Search again for fresh data.
        </div>
      )}

      {/* ==================== MESSAGE BAR ==================== */}
      {message && (
        <div className="p-3 text-center flex-shrink-0 bg-white/10 backdrop-blur-sm text-white">
          <p className="text-sm">{message}</p>
        </div>
      )}

      {/* ==================== LOADING INDICATOR ==================== */}
      {loading && (
        <div className="bg-blue-500/30 text-white p-3 text-center flex-shrink-0">
          <p className="text-sm flex items-center justify-center gap-2">
            <span className="animate-spin"><AiOutlineLoading3Quarters/></span> Loading charging stations...
          </p>
        </div>
      )}

      {/* ==================== MAIN CONTENT - MAP AND STATIONS LIST ==================== */}
      <div className="flex-1 flex flex-col md:flex-row p-4 gap-4 min-h-0">
        
        {/* ==================== MAP SECTION ==================== */}
        <div className="flex-1 rounded-2xl overflow-hidden shadow-xl min-h-[300px] md:min-h-0">
          {location ? (
            <MapContainer
              center={[location.lat, location.lng]}
              zoom={13}
              className="h-full w-full"
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              />
              <FlyToLocation location={location} />
              
              {/* User Location Marker */}
              <Marker position={[location.lat, location.lng]} icon={blueIcon}>
                <Popup>
                  <div className="p-2">
                    <strong className="text-[#2c3e50]">You are here</strong>
                    <br />
                    <span className="text-xs text-gray-600">
                      Lat: {location.lat.toFixed(4)}<br />
                      Lng: {location.lng.toFixed(4)}
                    </span>
                  </div>
                </Popup>
              </Marker>
              
              {/* Charging Station Markers */}
              {stations.map((station) => (
                <Marker
                  key={station.ID}
                  position={[station.AddressInfo.Latitude, station.AddressInfo.Longitude]}
                  icon={greenIcon}
                  eventHandlers={{
                    click: () => setSelectedStation(station)
                  }}
                >
                  {/* ==================== FEATURE 2: AMENITIES IN POPUP ==================== */}
                  <Popup>
                    <div className="min-w-[300px] ">
                      <strong className="text-[#2c3e50] block mb-2">{station.AddressInfo.Title}</strong>
                      <p className="text-xs text-gray-600 mb-2">{station.AddressInfo.AddressLine1}</p>
                      {location && (
                        <p className="text-xs text-green-600 font-semibold mb-2 flex items-center gap-1">
                        <FaLocationDot/>
                          {getDistance(location.lat, location.lng, station.AddressInfo.Latitude, station.AddressInfo.Longitude).toFixed(1)} km away
                        </p>
                      )}
                      
                      {/* Amenities Section in Popup */}
                      <div className="flex flex-wrap gap-1 mt-2 mb-2">
                        <span className="bg-gray-100 px-2 py-0.5 rounded-full text-xs">
                          🔌 {station.Connections?.[0]?.ConnectionType?.Title || 'Standard'}
                        </span>
                        <span className="bg-gray-100 px-2 py-0.5 rounded-full text-xs justify-center flex items-center gap-1"><FaClock/>24/7</span>
                        <span className="bg-gray-100 px-2 py-0.5 rounded-full text-xs justify-center flex items-center gap-1"><FaParking/>Parking</span>
                        <span className="bg-gray-100 px-2 py-0.5 rounded-full text-xs justify-center flex items-center gap-1"><FaShieldAlt/>Security</span>
                      </div>
                      
                      <button
                        onClick={() => getDirections(station)}
                        className="bg-green-500 hover:bg-green-600 text-white text-xs px-3 py-1.5 rounded-lg transition-colors w-full flex items-center justify-center gap-1"
                      >
                        <BiNavigation size={12} /> Get Directions
                      </button>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          ) : (
            <div className="h-full flex flex-col items-center justify-center bg-white/10 backdrop-blur-sm text-center p-5">
              <div className="bg-white/15 p-6 rounded-full mb-4">
                <FaMap className="text-white text-5xl" />
              </div>
              <h3 className="text-white text-xl font-semibold mb-2">Click "Find Nearby Stations" to start</h3>
              <p className="text-white/70 text-sm">
                We'll show all public EV charging stations near you
              </p>
            </div>
          )}
        </div>

        {/* ==================== STATIONS LIST SECTION - ONLY THIS SCROLLS ==================== */}
        <div className="flex-1 bg-white/10 backdrop-blur-sm rounded-2xl shadow-xl flex flex-col min-h-[300px] md:min-h-0">
          
          {/* List Header */}
          <div className="p-4 pb-3 border-b border-white/20 flex-shrink-0">
            <div className="flex items-center justify-between">
              <h3 className="text-white font-bold text-lg">
                Charging Stations
                {stations.length > 0 && (
                  <span className="ml-2 bg-white/20 px-2 py-0.5 rounded-full text-sm">
                    {stations.length}
                  </span>
                )}
              </h3>
              {location && stations.length > 0 && (
                <div className="text-xs text-white/60">
                  Sorted by distance
                </div>
              )}
            </div>
          </div>
          
          {/* Scrollable Stations List */}
          <div className="flex-1 overflow-y-auto p-4 pt-0">
            {!location && (
              <div className="text-center py-12 text-white/60">
                <FaLocationDot className="text-4xl mx-auto mb-3 opacity-50" />
                <p>Click "Find Nearby Stations"</p>
                <p className="text-xs mt-2">Allow location access to see charging stations near you</p>
              </div>
            )}
            
            {getSortedStations().map((station, index) => {
              const distance = location ? getDistance(location.lat, location.lng, station.AddressInfo.Latitude, station.AddressInfo.Longitude) : null
              const amenities = getStationAmenities(station);
              
              return (
                <div
                  key={station.ID}
                  onClick={() => setSelectedStation(station)}
                  className={`p-4 mb-3 rounded-xl cursor-pointer transition-all duration-300 mt-3 ${
                    selectedStation?.ID === station.ID 
                      ? 'bg-white/30 border border-white/40 shadow-lg' 
                      : 'bg-white/10 border border-white/20 hover:bg-white/20'
                  }`}
                >
                  <div className="flex justify-between items-start gap-3">
                    <div className="flex-1">
                      {/* Station Number and Title */}
                      <div className="flex items-center gap-2 mb-2">
                        <span className="bg-green-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                          {index + 1}
                        </span>
                        <h4 className="font-semibold text-white text-sm">
                          {station.AddressInfo.Title}
                        </h4>
                      </div>
                      
                      {/* Address */}
                      <p className="text-xs text-white/60 mb-2 flex items-center gap-1">
                        <FaLocationDot/> {station.AddressInfo.AddressLine1}
                      </p>
                      
                      {/* Distance */}
                      {distance && (
                        <p className="text-xs text-green-300 font-semibold mb-1 flex items-center gap-1">
                          <GiPathDistance className='text-xl'/> {distance.toFixed(1)} km from you
                        </p>
                      )}
                      
                      {/* Connector Type */}
                      {station.Connections && station.Connections[0] && (
                        <p className="text-xs text-white/50 mb-2">
                          🔌 {station.Connections[0].ConnectionType?.Title || 'Standard Connector'}
                        </p>
                      )}
                      
                      {/* ==================== FEATURE 2: STATION AMENITIES BADGES ==================== */}
                      <div className="flex flex-wrap gap-2 mt-2">
                        {amenities.map((amenity, idx) => (
                          <div key={idx} className="flex items-center gap-1 bg-white/10 px-2 py-1 rounded-full">
                            {amenity.icon}
                            <span className="text-white/60 text-xs">{amenity.label}</span>
                          </div>
                        ))}
                        {/* Always show basic amenities */}
                        <div className="flex items-center gap-1 bg-white/10 px-2 py-1 rounded-full">
                          <FaClock className="text-white/60 text-xs" />
                          <span className="text-white/60 text-xs">24/7</span>
                        </div>
                        <div className="flex items-center gap-1 bg-white/10 px-2 py-1 rounded-full">
                          <FaParking className="text-white/60 text-xs" />
                          <span className="text-white/60 text-xs">Parking</span>
                        </div>
                        <div className="flex items-center gap-1 bg-white/10 px-2 py-1 rounded-full">
                          <FaShieldAlt className="text-white/60 text-xs" />
                          <span className="text-white/60 text-xs">Security</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Navigate Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        getDirections(station)
                      }}
                      className="bg-green-500 hover:bg-green-600 drop-shadow-[0_0_3px_rgba(34,197,94,0.8)] text-white px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap flex items-center gap-1 flex-shrink-0 cursor-pointer"
                    >
                      <BiNavigation size={12} /> Navigate
                    </button>
                  </div>
                </div>
              )
            })}
            
            {/* No Stations Found Message */}
            {stations.length === 0 && !loading && location && (
              <div className="text-center py-12 text-white/60">
                <FaChargingStation className="text-4xl mx-auto mb-3 opacity-50" />
                <p>No charging stations found in this area</p>
                <p className="text-xs mt-2">Try a different location or expand your search radius</p>
              </div>
            )}
            
            {/* Loading Message */}
            {loading && (
              <div className="text-center py-12 text-white/60">
                <div className="animate-spin text-3xl mb-3"></div>
                <p>Searching for stations...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home