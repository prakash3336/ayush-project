import React, { useState, useEffect } from "react";
import {
  GoogleMap,
  LoadScript,
  Marker,
  InfoWindow,
  HeatmapLayer,
} from "@react-google-maps/api";
import { getDiseaseList, getRegionData } from "../../services/api.js";

const LIBRARIES = ["places", "visualization"];
const containerStyle = "w-full h-[600px] rounded-lg shadow-lg";

const center = { lat: 20.5937, lng: 78.9629 };

const AdminHeatmap = () => {
  const [diseases, setDiseases] = useState([]);
  const [selectedDisease, setSelectedDisease] = useState("");
  const [regionPoints, setRegionPoints] = useState([]);
  const [activeMarker, setActiveMarker] = useState(null);

  useEffect(() => {
    getDiseaseList().then(setDiseases);
    loadRegionData(""); // load all regions initially
  }, []);

  const loadRegionData = async (disease) => {
    try {
      const res = await getRegionData(disease);
      const parsed = res
        .filter((p) => p.lat && p.lng)
        .map((p) => ({
          ...p,
          lat: Number(p.lat),
          lng: Number(p.lng),
        }));
      setRegionPoints(parsed);
    } catch (err) {
      console.error("Failed to load region data:", err);
      setRegionPoints([]);
    }
  };

  const handleDiseaseChange = (e) => {
    const disease = e.target.value;
    setSelectedDisease(disease);
    loadRegionData(disease);
  };

  return (
    <div className="p-6 bg-gray-50 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Disease Heatmap</h2>

      <select
        value={selectedDisease}
        onChange={handleDiseaseChange}
        className="mb-4 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All Diseases</option>
        {diseases.map((d, idx) => (
          <option key={idx} value={d}>
            {d}
          </option>
        ))}
      </select>

      <LoadScript
        googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}
        libraries={LIBRARIES}
      >
        <GoogleMap mapContainerClassName={containerStyle} center={center} zoom={5}>
          {regionPoints.length > 0 && (
            <>
              {/* Heatmap expects LatLngLiteral[] */}
              <HeatmapLayer data={regionPoints.map((p) => ({ lat: p.lat, lng: p.lng }))} />

              {regionPoints.map((point, idx) => (
                <Marker
                  key={idx}
                  position={{ lat: point.lat, lng: point.lng }}
                  onClick={() => setActiveMarker(idx)}
                >
                  {activeMarker === idx && (
                    <InfoWindow
                      position={{ lat: point.lat, lng: point.lng }}
                      onCloseClick={() => setActiveMarker(null)}
                    >
                      <div className="text-sm font-medium">
                        <p className="font-bold">{point.region}</p>
                        <p>Cases: {point.cases}</p>
                      </div>
                    </InfoWindow>
                  )}
                </Marker>
              ))}
            </>
          )}
        </GoogleMap>
      </LoadScript>
    </div>
  );
};

export default AdminHeatmap;
