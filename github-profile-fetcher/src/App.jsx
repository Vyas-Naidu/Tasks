import { useState } from "react";
import SearchBar from "./components/SearchBar";
import ProfileCard from "./components/ProfileCard";

function App() {
  const [username, setUsername] = useState("");
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchProfile = async () => {
    if (!username) return;

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `https://api.github.com/users/${username}`
      );

      if (!response.ok) {
        throw new Error("User Not Found");
      }

      const data = await response.json();

      setProfile(data);
    } catch (err) {
      setError(err.message);
      setProfile(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <h1>GitHub Profile Fetcher</h1>

      <SearchBar
        username={username}
        setUsername={setUsername}
        fetchProfile={fetchProfile}
      />

      {loading && <div className="spinner"></div>}

      {error && <p className="error">{error}</p>}

      {profile && <ProfileCard profile={profile} />}
    </div>
  );
}

export default App;