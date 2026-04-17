import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import { POI } from '../types';
import { POI_TYPE_COLORS } from '../constants';
import { useTranslation } from 'react-i18next';

// Custom User Marker
const userIcon = L.divIcon({
  className: 'user-location-icon',
  html: `<div class="relative">
    <div class="absolute -inset-2 bg-blue-500/30 rounded-full animate-ping"></div>
    <div class="relative w-4 h-4 bg-blue-600 border-2 border-white rounded-full shadow-lg"></div>
  </div>`,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

interface UserMapProps {
  pois: POI[];
  userLocation: [number, number] | null;
  onPoiClick: (poi: POI) => void;
  proximityPoiId: string | null;
}

const RecenterMap = ({ position }: { position: [number, number] | null }) => {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.flyTo(position, map.getZoom());
    }
  }, [position, map]);
  return null;
};

const UserMap: React.FC<UserMapProps> = ({ pois, userLocation, onPoiClick, proximityPoiId }) => {
  const { i18n } = useTranslation();
  const currentLang = i18n.language.split('-')[0];

  const getPoiIcon = (type: string, isProximity: boolean) => {
    const color = isProximity ? '#ef4444' : (POI_TYPE_COLORS[type] || '#10b981');
    return L.divIcon({
      className: 'poi-marker',
      html: `<div style="background-color: ${color}; width: 16px; height: 16px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.2); box-shadow: 0 0 10px ${color}44;"></div>`,
      iconSize: [16, 16],
      iconAnchor: [8, 8],
    });
  };

  return (
    <div className="w-full h-full relative bg-[#121a2e]">
      <MapContainer 
        center={[10.7615, 106.7050]} 
        zoom={17} 
        className="h-full w-full"
        zoomControl={false}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap'
        />
        
        {userLocation && (
          <>
            <Marker position={userLocation} icon={userIcon} zIndexOffset={1000} />
            <RecenterMap position={userLocation} />
          </>
        )}

        {pois.map((poi) => {
          const content = poi.content[currentLang] || poi.content['vi'];
          const isProximity = proximityPoiId === poi.id;
          
          return (
            <React.Fragment key={poi.id}>
              <Marker 
                position={[poi.latitude, poi.longitude]}
                icon={getPoiIcon(poi.type, isProximity)}
                eventHandlers={{
                  click: () => onPoiClick(poi),
                }}
              >
                <Popup>
                  <div className="p-1 font-sans">
                    <p className="font-bold text-sm">{content.name}</p>
                    <p className="text-xs text-slate-500">{content.openingHours}</p>
                  </div>
                </Popup>
              </Marker>
              <Circle 
                center={[poi.latitude, poi.longitude]} 
                radius={poi.radius}
                pathOptions={{ 
                  color: isProximity ? '#ef4444' : '#10b981', 
                  fillColor: isProximity ? '#ef4444' : '#10b981', 
                  fillOpacity: 0.1,
                  weight: 1
                }}
              />
            </React.Fragment>
          );
        })}
      </MapContainer>
    </div>
  );
};

export default UserMap;
