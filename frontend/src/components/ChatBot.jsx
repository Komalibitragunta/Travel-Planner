import React, { useState, useEffect, useRef } from "react";
import { MessageCircle, X, Mic, Volume2 } from "lucide-react";
import api from "../api/api";

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hi! I'm your Smart AI Travel Guide 🤖✨" },
  ]);
  const [input, setInput] = useState("");
  const [listening, setListening] = useState(false);
  const [reply, setReply] = useState([]);


  const recognitionRef = useRef(null);
  const messagesEndRef = useRef(null);

  /* AUTO SCROLL */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  /* AI SPEAKS */
  const speak = (text) => {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-IN";
    speech.rate = 1;
    speech.pitch = 1;
    window.speechSynthesis.speak(speech);
  };

  /* VOICE RECOGNITION SETUP */
  useEffect(() => {
    if ("webkitSpeechRecognition" in window) {
      const rec = new window.webkitSpeechRecognition();
      rec.lang = "en-IN";
      rec.continuous = false;
      rec.interimResults = false;

      rec.onresult = (e) => {
        const said = e.results[0][0].transcript;
        handleVoiceInput(said);
        setListening(false);
      };

      rec.onerror = () => setListening(false);
      recognitionRef.current = rec;
    }
  }, []);

  const startListening = () => {
    if (!recognitionRef.current) return alert("Voice not supported.");
    setListening(true);
    recognitionRef.current.start();
  };

  /* MAIN VOICE HANDLER */
  const handleVoiceInput = async (text) => {
    setMessages((m) => [...m, { sender: "user", text }]);

    const reply = await getBotReply(text);
    addBotMessage(reply);
  };

  const addBotMessage = (text) => {
    setMessages((m) => [...m, { sender: "bot", text }]);
    speak(text);
  };

  /* AI CHAT ENGINE */
  const getBotReply = async (msg) => {
    const lower = msg.toLowerCase().trim();
    const destination = localStorage.getItem("destination") || "";

    /* Extract city */
    const extractCity = () => {
      const words = msg.split(" ");
      return words[words.length - 1]; // last word = city
    };

    /* WEATHER */
    if (lower.includes("weather")) {
      let city = extractCity();
      if (!city || city.length < 2) city = destination;
      return await fetchWeather(city);
    }

    // RESTAURANT SEARCH: "restaurants near gachibowli"
    if (lower.includes("restaurant") || lower.includes("restaurants")) {
      const words = lower.split("near");
      if (words.length > 1) {
        const area = words[1].trim();

        // save search area
        localStorage.setItem("restaurantSearchArea", area);

        return `Looking for restaurants near ${area}. Opening restaurants page… 🍽️`;
      }
    }


    /* HOTELS */
    if (lower.includes("hotel")) {
      return await fetchHotels(destination);
    }

    /* DISTANCE */
    if (lower.includes("distance") || lower.includes("far")) {
      return await getDistance(msg);
    }

    /* ADD TO BUDGET */
    if (lower.includes("add") && lower.includes("budget")) {
      const amt = parseInt(lower.replace(/\D/g, ""));
      return addToBudget(amt);
    }

    return "I can help you with weather, hotels, distance, budget & more! 😊";
  };
  if (reply.includes("Opening restaurants page")) {
    setTimeout(() => {
        window.location.href = "/restaurants";
    }, 1200);
  }


  /* WEATHER REQUEST */
  const fetchWeather = async (city) => {
    try {
      const KEY = "86d30aabf37d88c4ce8a382327f57004"; // <---- PUT API KEY HERE
      const URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${KEY}`;

      const res = await fetch(URL);
      const data = await res.json();

      if (data.cod !== 200) return "City not found. Try again.";

      return `🌦 Weather in ${city}:
🌡 Temperature: ${data.main.temp}°C
💧 Humidity: ${data.main.humidity}%
🌥 Condition: ${data.weather[0].description}`;
    } catch {
      return "Unable to fetch weather now.";
    }
  };

  /* HOTELS */
  const fetchHotels = async (destination) => {
    try {
      const res = await api.get(`/hotels/${destination}`);
      const list = res.data.hotels.slice(0, 3);

      return (
        `🏨 Top Hotels in ${destination}:\n\n` +
        list
          .map((h) => `• ${h.name}\n   ⭐${h.rating}  |  ₹${h.price}\n`)
          .join("\n")
      );
    } catch {
      return "Unable to fetch hotel details now.";
    }
  };

  /* DISTANCE */
  /* --------------------- SMART DISTANCE (KM + TIME) --------------------- */
const getDistance = async (msg) => {
  try {
    const from = msg.split("from")[1]?.split("to")[0]?.trim();
    const to = msg.split("to")[1]?.trim();

    if (!from || !to) return "Please ask like: distance from X to Y";

    const KEY = "eyJvcmciOiI1YjNjZTM1OTc4NTExMTAwMDFjZjYyNDgiLCJpZCI6IjJiNmVhOWE3NjNiZDRlNWE4ZjYxNTVhZDQwOGIzMDU4IiwiaCI6Im11cm11cjY0In0=";

    const geoUrl = (place) =>
      `https://api.openrouteservice.org/geocode/search?api_key=${KEY}&text=${encodeURIComponent(
        place
      )}`;

    const coordFrom = await fetch(geoUrl(from)).then((r) => r.json());
    const coordTo = await fetch(geoUrl(to)).then((r) => r.json());

    const [lon1, lat1] = coordFrom.features[0].geometry.coordinates;
    const [lon2, lat2] = coordTo.features[0].geometry.coordinates;

    const routeURL = `https://api.openrouteservice.org/v2/directions/driving-car?api_key=${KEY}&start=${lon1},${lat1}&end=${lon2},${lat2}`;

    const routeData = await fetch(routeURL).then((r) => r.json());

    const distKm = (routeData.features[0].properties.summary.distance / 1000).toFixed(1);
    const timeMin = (routeData.features[0].properties.summary.duration / 60).toFixed(0);

    return `
📍 Distance from **${from} → ${to}**  
➡️ **${distKm} km**

🚗 **Car Time:** ${(timeMin / 60).toFixed(1)} hours  
🚌 **Bus Estimate:** ${(timeMin / 60 + 1).toFixed(1)} hours  
🚆 **Train Estimate:** ${(timeMin / 60 - 0.5).toFixed(1)} hours  

🔗 Maps: https://www.google.com/maps/dir/${from}/${to}
      `;
  } catch {
    return "I couldn't calculate the distance. Try again.";
  }
};


  /* ADD TO BUDGET */
  const addToBudget = (amt) => {
    if (!amt) return "Please say a valid amount.";

    const stored = JSON.parse(localStorage.getItem("budget")) || [];
    stored.push({ id: Date.now(), name: "Chatbot Expense", amount: amt });
    localStorage.setItem("budget", JSON.stringify(stored));

    return `💰 ₹${amt} added to your Budget Tracker!`;
  };

  /* USER SENDS MESSAGE */
  const sendMessage = async () => {
    if (!input.trim()) return;

    const msg = input;
    setMessages((m) => [...m, { sender: "user", text: msg }]);

    const reply = await getBotReply(msg);
    addBotMessage(reply);

    setInput("");
  };

  /* UI */
  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 bg-blue-600 p-4 rounded-full shadow-xl text-white"
        >
          <MessageCircle size={28} />
        </button>
      )}

      {open && (
        <div className="fixed bottom-6 right-6 w-80 bg-gradient-to-br from-indigo-900 via-blue-900 to-black text-white border border-white/20 backdrop-blur-xl rounded-xl shadow-xl flex flex-col">
          {/* Header */}
          <div className="flex justify-between items-center p-4 bg-black/30 rounded-t-xl">
            <h3 className="text-lg font-semibold">AI Smart Assistant 🤖</h3>
            <button onClick={() => setOpen(false)}>
              <X size={22} />
            </button>
          </div>

          {/* Chat Messages */}
          <div className="p-4 h-80 overflow-y-auto space-y-3">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`p-2 max-w-[80%] rounded-lg ${
                  m.sender === "user"
                    ? "bg-blue-600 text-right ml-auto"
                    : "bg-white/20 mr-auto"
                }`}
              >
                {m.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 flex gap-2 bg-black/20 border-t border-white/20">
            <button
              onClick={startListening}
              className={`p-2 rounded-full ${
                listening ? "bg-red-500" : "bg-green-600"
              }`}
            >
              <Mic size={20} />
            </button>

            <input
              className="flex-grow bg-white/10 border border-white/20 rounded p-2 text-white placeholder-white/50"
              placeholder="Type or speak..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />

            <button
              onClick={sendMessage}
              className="px-3 py-2 bg-blue-600 rounded"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}
