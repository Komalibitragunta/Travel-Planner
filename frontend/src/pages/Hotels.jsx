import React, { useEffect, useState, useMemo } from "react";
import Navbar from "../components/Navbar";
import api from "../api/api";
import {
  MapPin,
  Phone,
  Globe,
  Star,
  Heart,
  Loader,
  Grid,
  List,
  IndianRupee,
  Map,
} from "lucide-react";

export default function Hotels() {
  const destination = localStorage.getItem("destination") || "Hyderabad";

  const [hotels, setHotels] = useState([]);
  const [searchHotel, setSearchHotel] = useState("");
  const [sortBy, setSortBy] = useState("distance");
  const [viewMode, setViewMode] = useState("grid");

  const [userLocation, setUserLocation] = useState({
    lat: null,
    lon: null,
  });

  const [loading, setLoading] = useState(true);
  const [favLoading, setFavLoading] = useState(false);

  const user_id = localStorage.getItem("user_id");

  // --------------------------------------------------------
  // 📍 Get USER GPS Location
  // --------------------------------------------------------
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
        });
      },
      () => {
        console.log("GPS Denied → Using center of city");
        setUserLocation({ lat: 17.385, lon: 78.4867 }); // Hyderabad center
      }
    );
  }, []);

  // --------------------------------------------------------
  // 🏨 Fetch Hotels from Backend
  // --------------------------------------------------------
  useEffect(() => {
    if (!userLocation.lat) return;

    setLoading(true);

    api
      .get(`/hotels/${destination.toLowerCase()}`, {
        params: {
          user_lat: userLocation.lat,
          user_lon: userLocation.lon,
        },
      })
      .then((res) => {
        setHotels(res.data.hotels || []);
        setLoading(false);
      })
      .catch((err) => {
        console.log("Hotel Fetch Error:", err);
        setLoading(false);
      });
  }, [userLocation, destination]);

  // --------------------------------------------------------
  // ⭐ Add / Remove Favorite Hotel
  // --------------------------------------------------------
  const toggleFavorite = async (hotel) => {
    setFavLoading(true);

    try {
      const res = await api.post("/hotels/favorite", {
        user_id,
        ...hotel,
      });

      alert(res.data.message || "Updated!");

    } catch (error) {
      console.log("Favorite Error:", error);
    }

    setFavLoading(false);
  };

  // --------------------------------------------------------
  // 🔍 Filter + Sort Hotels
  // --------------------------------------------------------
  const filteredHotels = useMemo(() => {
    let list = [...hotels];

    if (searchHotel.trim()) {
      const key = searchHotel.toLowerCase();
      list = list.filter(
        (h) =>
          h.name.toLowerCase().includes(key) ||
          h.address.toLowerCase().includes(key)
      );
    }

    if (sortBy === "distance")
      list.sort((a, b) => a.distance_user - b.distance_user);

    if (sortBy === "rating") list.sort((a, b) => b.rating - a.rating);

    if (sortBy === "price") list.sort((a, b) => a.price - b.price);

    return list;
  }, [hotels, searchHotel, sortBy]);
    // --------------------------------------------------------
  // 🏨 GRID CARD — Modern Hotel UI
  // --------------------------------------------------------
  const GridCard = ({ h }) => (
    <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg overflow-hidden hover:scale-[1.02] transition relative">

      {/* Favorite Button */}
      <button
        onClick={() => toggleFavorite(h)}
        className="absolute top-3 right-3 p-2 bg-black/40 backdrop-blur-xl rounded-full hover:bg-black/60 transition"
      >
        <Heart className="text-red-400" size={20} />
      </button>

      {/* Image */}
      <img
        src={h.image}
        alt="hotel"
        className="h-52 w-full object-cover"
      />

      {/* Card Body */}
      <div className="p-4 text-white">
        <div className="flex justify-between">
          <h3 className="text-xl font-bold">{h.name}</h3>
        </div>

        <p className="text-blue-300 mt-1 flex items-center">
          <MapPin size={16} className="mr-1" /> {h.address}
        </p>

        <p className="text-green-300 mt-1">{h.distance_user} km away</p>

        <div className="flex items-center gap-2 mt-2">
          <Star size={18} className="text-yellow-300" />
          <span>{h.rating || "4+"}</span>
        </div>

        <p className="text-white/80 mt-2 flex items-center">
          <IndianRupee size={16} className="mr-1" />
          Price: <span className="ml-1 font-semibold">{h.price}/day</span>
        </p>

        {/* Actions */}
        <div className="flex gap-3 mt-4">
          {h.website && (
            <a
              href={h.website}
              target="_blank"
              rel="noreferrer"
              className="text-yellow-300 underline"
            >
              Website
            </a>
          )}

          <a
            href={`https://www.google.com/maps?q=${h.lat},${h.lon}`}
            target="_blank"
            rel="noreferrer"
            className="text-indigo-300 underline"
          >
            View Map
          </a>
        </div>
      </div>
    </div>
  );

  // --------------------------------------------------------
  // 🏨 LIST CARD — Wide Modern View
  // --------------------------------------------------------
  const ListCard = ({ h }) => (
    <div className="bg-white/10 border border-white/20 rounded-xl p-5 flex gap-6 hover:bg-white/20 transition relative">

      {/* Favorite Button */}
      <button
        onClick={() => toggleFavorite(h)}
        className="absolute top-3 right-3 p-2 bg-black/40 backdrop-blur-xl rounded-full hover:bg-black/60 transition"
      >
        <Heart className="text-red-400" size={22} />
      </button>

      {/* Image */}
      <img
        src={h.image}
        alt="hotel"
        className="w-48 h-36 object-cover rounded-lg"
      />

      {/* Details */}
      <div className="flex-1 text-white">
        <div className="flex justify-between">
          <h3 className="text-2xl font-bold">{h.name}</h3>
        </div>

        <p className="text-blue-300 mt-1 flex items-center">
          <MapPin size={16} className="mr-1" /> {h.address}
        </p>

        <p className="text-green-300 mt-1">{h.distance_user} km away</p>

        <div className="flex items-center gap-2 mt-2">
          <Star size={18} className="text-yellow-300" />
          <span>{h.rating}</span>
        </div>

        <p className="text-white/80 mt-2 flex items-center">
          <IndianRupee size={16} className="mr-1" />
          Price: <span className="ml-1 font-semibold">{h.price}/day</span>
        </p>

        {/* Buttons */}
        <div className="flex gap-5 mt-3">
          <a
            href={`https://www.google.com/maps?q=${h.lat},${h.lon}`}
            target="_blank"
            rel="noreferrer"
            className="text-indigo-300 underline"
          >
            Maps
          </a>

          {h.website && (
            <a
              href={h.website}
              target="_blank"
              rel="noreferrer"
              className="text-yellow-300 underline"
            >
              Website
            </a>
          )}

          {h.phone && (
            <a
              href={`tel:${h.phone}`}
              className="text-green-300 underline"
            >
              Call
            </a>
          )}
        </div>
      </div>
    </div>
  );

  // --------------------------------------------------------
  // 🪟 HOTEL MODAL — Full Details Popup
  // --------------------------------------------------------
  const [showModal, setShowModal] = useState(false);
  const [selectedHotel, setSelectedHotel] = useState(null);

  const openModal = (hotel) => {
    setSelectedHotel(hotel);
    setShowModal(true);
  };
    // --------------------------------------------------------
  // MODAL UI
  // --------------------------------------------------------
  const HotelModal = () =>
    showModal && selectedHotel && (
      <div className="fixed inset-0 bg-black/60 backdrop-blur-xl flex justify-center items-center z-50">
        <div className="bg-white/10 border border-white/20 rounded-2xl p-6 w-[90%] md:w-[50%] shadow-xl relative">
          
          {/* Close Button */}
          <button
            onClick={() => setShowModal(false)}
            className="absolute top-3 right-3 bg-red-500 p-2 rounded-full"
          >
            ✕
          </button>

          {/* Image */}
          <img
            src={selectedHotel.image}
            className="w-full h-52 object-cover rounded-xl"
          />

          {/* Details */}
          <h2 className="text-3xl font-bold text-white mt-4">{selectedHotel.name}</h2>
          
          <p className="text-blue-300 mt-2 flex items-center">
            <MapPin size={18} className="mr-2" /> {selectedHotel.address}
          </p>

          <p className="text-green-300 mt-2">
            Distance from you: {selectedHotel.distance_user} km
          </p>

          <p className="text-yellow-300 mt-2">
            Rating: ⭐ {selectedHotel.rating}
          </p>

          <p className="text-white/80 mt-2 text-lg">
            Price Per Day: ₹{selectedHotel.price}
          </p>

          {/* Buttons */}
          <div className="flex gap-4 mt-5">
            {selectedHotel.website && (
              <a
                href={selectedHotel.website}
                target="_blank"
                className="bg-yellow-500 px-4 py-2 rounded-xl text-black font-bold"
              >
                Visit Website
              </a>
            )}

            <a
            href={`https://www.google.com/maps?q=${selectedHotel.lat},${selectedHotel.lon}`}
            target="_blank"
            rel="noreferrer"
            className="text-green-300 underline mt-3 flex items-center gap-2"
            >
              <Map size={18} /> View on Maps
            </a>

            <button
              onClick={() => toggleFavorite(selectedHotel)}
              className="bg-red-500 px-4 py-2 rounded-xl text-white"
            >
              ❤️ Save
            </button>
          </div>
        </div>
      </div>
    );

  // --------------------------------------------------------
  // PAGE UI
  // --------------------------------------------------------
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-blue-900 to-black text-white flex">
      <Navbar />

      {/* LEFT FILTERS */}
      <div className="w-72 bg-black/40 backdrop-blur-xl border-r border-white/10 p-6 mt-20 h-[90vh] fixed overflow-y-auto">
        <h3 className="text-xl font-semibold mb-4">Filters</h3>

        {/* Search */}
        <label className="text-white/70 text-sm">Search Hotel</label>
        <input
          type="text"
          placeholder="hotel / area / place"
          value={searchHotel}
          onChange={(e) => setSearchHotel(e.target.value)}
          className="bg-white/20 mt-1 p-2 w-full rounded text-white mb-4"
        />

        {/* Sorting */}
        <label className="text-white/70 text-sm">Sort By</label>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="bg-gray/20 mt-1 p-2 w-full rounded text-white"
        >
          <option value="distance">Distance</option>
          <option value="rating">Rating</option>
          <option value="price_low">Price (Low → High)</option>
          <option value="price_high">Price (High → Low)</option>
        </select>
      </div>

      {/* MAIN CONTENT */}
      <div className="ml-80 mt-28 w-full px-10">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-bold">Hotels in {destination}</h2>

          {/* View Mode Buttons */}
          <div className="flex gap-3">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-xl ${
                viewMode === "grid" ? "bg-white/20" : "bg-white/5"
              }`}
            >
              <Grid />
            </button>

            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-xl ${
                viewMode === "list" ? "bg-white/20" : "bg-white/5"
              }`}
            >
              <List />
            </button>
          </div>
        </div>

        {/* LOADING */}
        {loading && (
          <p className="text-center text-white/70 text-xl mt-20">Loading hotels...</p>
        )}

        {/* RESULTS */}
        <div className="mt-8">
          {hotels.length === 0 ? (
            <p className="text-center text-white/60 mt-20 text-xl">
              No hotels found.
            </p>
          ) : viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {hotels.map((h, i) => (
                <div onClick={() => openModal(h)} key={i}>
                  <GridCard h={h} />
                </div>
              ))}
            </div>

          ) : (
            <div className="flex flex-col gap-6">
              {filtered.map((h, i) => (
                <div onClick={() => openModal(h)} key={i}>
                  <ListCard h={h} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* MODAL */}
      <HotelModal />
    </div>
  );
}

