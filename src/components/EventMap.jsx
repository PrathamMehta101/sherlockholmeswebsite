import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const EventMap = () => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    // Initialize the map
    if (!mapInstanceRef.current) {
      mapInstanceRef.current = L.map(mapRef.current).setView(
        [51.505, -0.09],
        13
      );

      // Add dark tile layer
      L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
        {
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
          maxZoom: 19,
        }
      ).addTo(mapInstanceRef.current);

      // Custom icon
      const detectiveIcon = L.divIcon({
        html: '<div style="background: #d4af37; width: 20px; height: 20px; border-radius: 50%; border: 2px solid #2c2c2c;"></div>',
        className: "",
        iconSize: [20, 20],
        iconAnchor: [10, 10],
      });

      // Locations data
      const locations = [
        {
          coords: [51.5138, -0.141],
          title: "The Diogenes Club",
          description:
            "A mysterious meeting at the silent club. A coded message was intercepted, hinting at a conspiracy.",
          image:
            "https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=250&q=80",
        },
        {
          coords: [51.5007, -0.1246],
          title: "Westminster Bridge",
          description:
            "A late-night rendezvous under the bridge. A witness reported a cloaked figure exchanging a package.",
          image:
            "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?ixlib=rb-4.0.3&auto=format&fit=crop&w=250&q=80",
        },
        {
          coords: [51.5104, -0.1337],
          title: "Covent Garden",
          description:
            "A theft in the bustling market. A rare artifact vanished during a street performance.",
          image:
            "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?ixlib=rb-4.0.3&auto=format&fit=crop&w=250&q=80",
        },
        {
          coords: [51.5149, -0.1234],
          title: "British Museum",
          description:
            "A cryptic note found among ancient relics. It points to a hidden society operating in London.",
          image:
            "https://images.unsplash.com/photo-1529655682526-aba9f4cb7f22?ixlib=rb-4.0.3&auto=format&fit=crop&w=250&q=80",
        },
        {
          coords: [51.5081, -0.0759],
          title: "Tower of London",
          description:
            "A guard reported strange lights in the tower at midnight. Possible connection to a royal secret.",
          image:
            "https://images.unsplash.com/photo-1474433188271-d3f339f10c83?ixlib=rb-4.0.3&auto=format&fit=crop&w=250&q=80",
        },
      ];

      // Add markers
      locations.forEach((location) => {
        const marker = L.marker(location.coords, { icon: detectiveIcon }).addTo(
          mapInstanceRef.current
        );
        const popupContent = `
          <div class="event-card w-[250px] p-2.5">
            <img src="${location.image}" alt="${location.title}" class="w-full h-[150px] object-cover rounded-md border border-[#d4af37]" />
            <h3 class="mt-2.5 text-lg text-[#d4af37]">${location.title}</h3>
            <p class="text-sm text-[#e0e0e0]">${location.description}</p>
          </div>
        `;
        marker.bindPopup(popupContent, { className: "custom-popup" });
        marker.on("mouseover", function () {
          this.openPopup();
        });
        marker.on("mouseout", function () {
          this.closePopup();
        });
      });
    }

    // Cleanup on unmount
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <div className="w-full h-[600px] bg-[#1a1a1a] font-serif text-[#d4af37] relative">
      {/* Map container with lower z-index */}
      <div ref={mapRef} className="w-full h-full z-0" />

      {/* Back button with higher z-index */}

      <style jsx>{`
        .custom-popup .leaflet-popup-content-wrapper {
          background: #2c2c2c;
          color: #d4af37;
          border-radius: 8px;
          box-shadow: 0 3px 14px rgba(0, 0, 0, 0.4);
          border: 2px solid #d4af37;
        }
        .custom-popup .leaflet-popup-tip {
          background: #2c2c2c;
          border-top: 2px solid #d4af37;
        }
      `}</style>
    </div>
  );
};

export default EventMap;
