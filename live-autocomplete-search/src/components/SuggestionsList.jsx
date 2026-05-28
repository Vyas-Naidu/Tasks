import "../styles/SuggestionsList.css";

function SuggestionsList({ users, query }) {
  if (!query.trim()) {
    return null;
  }

  if (users.length === 0) {
    return <p className="no-results">No Results Found</p>;
  }

  return (
    <div className="suggestions-container">
      {users.map((user) => (
        <div key={user.id} className="user-card">
          <h3>{user.name}</h3>

          <p>
            <strong>Username:</strong> {user.username}
          </p>

          <p>
            <strong>Email:</strong> {user.email}
          </p>

          <p>
            <strong>City:</strong> {user.address.city}
          </p>
        </div>
      ))}
    </div>
  );
}

export default SuggestionsList;