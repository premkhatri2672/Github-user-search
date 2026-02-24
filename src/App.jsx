import { useState } from "react";
import "./App.css";

function App() {

  const [username, setUsername] = useState("");
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [repos, setRepos] = useState([]);

  // ✅ fetch repos function OUTSIDE fetchUser
  const fetchRepos = async (username) => {
    try {
      const res = await fetch(
        `https://api.github.com/users/${username}/repos`
      );
      const data = await res.json();
      setRepos(data.slice(0, 5));
    } catch {
      setRepos([]);
    }
  };

  // ✅ fetch user function
  const fetchUser = async () => {

    if (!username) return;

    try {
      setLoading(true);
      setError("");
      setUserData(null);

      const response = await fetch(
        `https://api.github.com/users/${username}`
      );

      const data = await response.json();

      if (data.message === "Not Found") {
        setError("User not found!");
        setRepos([]);
      } else {
        setUserData(data);
        fetchRepos(username); // ✅ correct place
      }

    } catch (err) {
      setError("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>

<div className="bg">
  <video autoPlay muted loop playsInline className="bg-video">
    <source src="/vid.webp" type="video/webp" />
  </video>
  
    <div className="container">

        <h1>GitHub User Search</h1>

        <div className="search-box">

          <input
            type="text"
            placeholder="Enter GitHub username..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                fetchUser();
              }
            } } />

          <button onClick={fetchUser}>Search</button>

        </div>

        {loading && <div className="loader"></div>}

        {error && <p className="error">{error}</p>}

        {userData && (
          
          <div className="card">

            <img src={userData.avatar_url} alt="avatar" />

            <h2>{userData.name}</h2>

            <p>@{userData.login}</p>

            <p>{userData.bio}</p>

            <div className="stats">

              <div>
                <h3>{userData.public_repos}</h3>
                <p>Repos</p>
              </div>

              <div>
                <h3>{userData.followers}</h3>
                <p>Followers</p>
              </div>

              <div>
                <h3>{userData.following}</h3>
                <p>Following</p>
              </div>

            </div>

            <p>📍 {userData.location || "Not Available"}</p>

            <p>
              🔗{" "}
              {userData.blog ? (
                <a href={userData.blog} target="_blank">
                  {userData.blog}
                </a>
              ) : (
                "No website"
              )}
            </p>

            {repos.length > 0 && (
              <div className="repo-section">

                <h3>Top Repositories</h3>

                {repos.map((repo) => (
                  <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  className="repo-link"
                  >
                    {repo.name}
                  </a>
                ))}

              </div>
            )}

            <a href={userData.html_url} target="_blank">
              View Profile
            </a>

          </div>

)}
</div>
</div>
</div>

  );
}

export default App;