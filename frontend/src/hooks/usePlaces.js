import { useState } from "react";
import api from "../api/api";

export default function usePlaces() {
  const [suggestions, setSuggestions] = useState([]);

  const search = async (text) => {
    if (!text) return setSuggestions([]);

    const res = await api.get(`/api/autocomplete?query=${text}`);
    setSuggestions(res.data.suggestions);
  };

  return { suggestions, search };
}
