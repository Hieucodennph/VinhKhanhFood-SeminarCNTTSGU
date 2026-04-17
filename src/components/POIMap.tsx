import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents, Circle } from 'react-leaflet';
import L from 'leaflet';
import { POI, POIType } from '../types';
import { POI_TYPE_COLORS } from '../constants';

// Fix for default marker icons in Leaflet with React
// @ts-ignore
import icon from 'leaflet/dist/images/marker-icon.png';
// @ts-ignore
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

interface POIMapProps {
  pois: POI[];
  selectedPoiId?: string | null;
  onMapClick?: (lat: number, lng: number) => void;
  onMarkerClick?: (poi: POI) => void;
  center?: [number, number];
  zoom?: number;
}

const MapEvents = ({ onClick }: { onClick?: (lat: number, lng: number) => void }) => {
  useMapEvents({
    click(e) {
      if (onClick) {
        onClick(e.latlng.lat, e.latlng.lng);
      }
    },
  });
  return null;
};

const POIMap: React.FC<POIMapProps> = ({ 
  pois, 
  selectedPoiId, 
  onMapClick, 
  onMarkerClick,
  center = [10.7615, 106.7050],
  zoom = 15
}) => {
  const createCustomIcon = (type: POIType, isSelected: boolean) => {
    const color = isSelected ? '#ef4444' : POI_TYPE_COLORS[type] || '#3b82f6';
    return L.divIcon({
      className: 'custom-div-icon',
      html: `<div style="background-color: ${color}; width: 20px; height: 20px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.2); box-shadow: 0 0 10px ${color}44;"></div>`,
      iconSize: [20, 20],
      iconAnchor: [10, 10],
    });
  };

  return (
    <div className="w-full h-full min-h-[400px] rounded-[2.5rem] overflow-hidden border border-slate-800 shadow-2xl bg-[#121a2e]">
      <MapContainer center={center} zoom={zoom} scrollWheelZoom={true} className="h-full w-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapEvents onClick={onMapClick} />
        
        {pois.map((poi) => (
          <React.Fragment key={poi.id}>
            <Marker 
              position={[poi.latitude, poi.longitude]}
              icon={createCustomIcon(poi.type, selectedPoiId === poi.id)}
              eventHandlers={{
                click: () => onMarkerClick?.(poi),
              }}
            >
              <Popup>
                <div className="p-1">
                  <h3 className="font-bold text-slate-900">{poi.content?.['vi']?.name || 'Unnamed'}</h3>
                  <p className="text-xs text-slate-500 mt-1">{poi.type}</p>
                </div>
              </Popup>
            </Marker>
            {selectedPoiId === poi.id && (
              <Circle 
                center={[poi.latitude, poi.longitude]} 
                radius={poi.radius}
                pathOptions={{ color: '#ef4444', fillColor: '#ef4444', fillOpacity: 0.2 }}
              />
            )}
          </React.Fragment>
        ))}
      </MapContainer>
    </div>
  );
};

export default POIMap;
