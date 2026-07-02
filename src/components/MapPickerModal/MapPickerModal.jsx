import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { X } from 'lucide-react';
import styles from './MapPickerModal.module.css';

// Fix for default Leaflet markers in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const LocationMarker = ({ position, setPosition }) => {
  useMapEvents({
    click(e) {
      setPosition(e.latlng);
    },
  });

  return position === null ? null : (
    <Marker position={position} />
  );
};

const MapPickerModal = ({ isOpen, onClose, onSelectLocation, initialPosition }) => {
  const [position, setPosition] = useState(null);

  useEffect(() => {
    if (isOpen && initialPosition) {
      setPosition({ lat: initialPosition.lat, lng: initialPosition.lon });
    }
  }, [isOpen, initialPosition]);

  if (!isOpen) return null;

  const handleConfirm = () => {
    if (position) {
      onSelectLocation(position.lat, position.lng);
      onClose();
    }
  };

  const center = position || { lat: 20.5937, lng: 78.9629 }; // Default center (India)

  return (
    <div className={styles.overlay}>
      <div className={`${styles.modal} glass-panel animate-fade-in`}>
        <div className={styles.header}>
          <h3>Pick Location</h3>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close Map Picker">
            <X size={24} />
          </button>
        </div>
        <p className={styles.instruction}>Click anywhere on the map to drop a pin.</p>
        
        <div className={styles.mapContainer}>
          <MapContainer 
            center={center} 
            zoom={position ? 12 : 4} 
            scrollWheelZoom={true} 
            style={{ height: '100%', width: '100%', zIndex: 1 }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <LocationMarker position={position} setPosition={setPosition} />
          </MapContainer>
        </div>

        <div className={styles.footer}>
          <button 
            className={styles.confirmBtn} 
            onClick={handleConfirm}
            disabled={!position}
          >
            Confirm Location
          </button>
        </div>
      </div>
    </div>
  );
};

export default MapPickerModal;
