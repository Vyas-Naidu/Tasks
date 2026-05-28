import { useEffect, useState } from "react";
import SuggestionsList from "./SuggestionsList";
import useDebounce from "../hooks/useDebounce";
import "../styles/SearchBar.css";

function SearchBar() {
  // Stores current input value
  const [query, setQuery] = useState("");

  // Stores all users fetched from API
  const [users, setUsers] = useState([]);

  // Stores filtered users
  const [filteredUsers, setFilteredUsers] = useState([]);

  // Loading state
  const [loading, setLoading] = useState(false);

  // Error state
  const [error, setError] = useState("");

  // Debounced query value
  const debouncedQuery = useDebounce(query, 500);

  /*
    Fetch users only once when component mounts
  */
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        // Handle bad response
        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();

        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  /*
    Filter users whenever debounced query changes
  */
  useEffect(() => {
    // If input is empty
    if (debouncedQuery.trim() === "") {
      setFilteredUsers([]);
      return;
    }

    const filtered = users.filter((user) =>
      user.name.toLowerCase().includes(debouncedQuery.toLowerCase())
    );

    setFilteredUsers(filtered);
  }, [debouncedQuery, users]);

  /*
    Handles typing inside input field
  */
  const handleChange = (e) => {
    setQuery(e.target.value);
  };

  return (
    <div className="search-container">
      {/* Search Input */}
      <input
        type="text"
        placeholder="Search users..."
        value={query}
        onChange={handleChange}
        className="search-input"
      />

      {/* Loading State */}
      {loading && (
        <div className="spinner-container">
          <div className="spinner"></div>
        </div>
      )}

      {/* Error State */}
      {error && <p className="error-message">{error}</p>}

      {/* Suggestions */}
      {!loading && !error && (
        <SuggestionsList users={filteredUsers} query={query} />
      )}
    </div>
  );
}

export default SearchBar;