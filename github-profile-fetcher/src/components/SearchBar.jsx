import "../styles/SearchBar.css";

function SearchBar({ username, setUsername, fetchProfile }) {
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Enter GitHub username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <button onClick={fetchProfile}>
        Search
      </button>
    </div>
  );
}

export default SearchBar;