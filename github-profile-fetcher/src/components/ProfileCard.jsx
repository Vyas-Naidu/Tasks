import "../styles/ProfileCard.css";

function ProfileCard({ profile }) {
  return (
    <div className="card">
      <img
        src={profile.avatar_url}
        alt={profile.login}
      />

      <h2>{profile.login}</h2>  

      <p>{profile.bio}</p>

      <div className="stats">
        <p>Followers: {profile.followers}</p>
        <p>Following: {profile.following}</p>
        <p>Repositories: {profile.public_repos}</p>
      </div>

      <a
        href={profile.html_url}
        target="_blank"
        rel="noreferrer"
      >
        View Profile
      </a>
    </div>
  );
}

export default ProfileCard;