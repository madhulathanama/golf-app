import { useState, useEffect } from "react";

export default function App() {
  const [user, setUser] = useState(localStorage.getItem("user"));
  const [email, setEmail] = useState("");
  const [scores, setScores] = useState(
    JSON.parse(localStorage.getItem("scores")) || []
  );
  const [inputScore, setInputScore] = useState("");

  const [charity, setCharity] = useState(
    localStorage.getItem("charity") || "Help Children"
  );

  const [page, setPage] = useState("home");

  // Save scores
  useEffect(() => {
    localStorage.setItem("scores", JSON.stringify(scores));
  }, [scores]);

  // Save charity
  useEffect(() => {
    localStorage.setItem("charity", charity);
  }, [charity]);

  // LOGIN
  const login = () => {
    if (!email) return alert("Enter email");
    localStorage.setItem("user", email);
    setUser(email);
  };

  // LOGOUT
  const logout = () => {
    localStorage.clear();
    setUser(null);
    setScores([]);
  };

  // ADD SCORE (max 5)
  const addScore = () => {
    if (!inputScore) return;

    let newScores = [...scores, Number(inputScore)];

    if (newScores.length > 5) {
      newScores.shift();
    }

    setScores(newScores);
    setInputScore("");
  };

  // DRAW SYSTEM
  const runDraw = () => {
    let draw = Array.from({ length: 5 }, () =>
      Math.floor(Math.random() * 45) + 1
    );

    let matches = scores.filter((s) => draw.includes(s)).length;

    let result = "No win";
    if (matches === 5) result = "JACKPOT 🎉";
    else if (matches === 4) result = "Great win 💰";
    else if (matches === 3) result = "Small win 👍";

    alert(`Draw: ${draw.join(", ")}\nMatches: ${matches}\n${result}`);
  };

  // LOGIN PAGE
  if (!user) {
    return (
      <div style={{ padding: 40, fontFamily: "Arial" }}>
        <h2>Login</h2>
        <input
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br /><br />
        <button onClick={login}>Login</button>
      </div>
    );
  }

  // ADMIN PANEL
  if (page === "admin") {
    return (
      <div style={{ padding: 40, fontFamily: "Arial" }}>
        <h1>🔐 Admin Panel</h1>

        <p><b>User:</b> {user}</p>
        <p><b>Total Scores:</b> {scores.length}</p>
        <p><b>Selected Charity:</b> {charity}</p>

        <button onClick={() => setPage("home")}>⬅ Back to Home</button>
      </div>
    );
  }

  // MAIN DASHBOARD
  return (
    <div style={{ padding: 40, fontFamily: "Arial" }}>
      <h1>🏆 Golf Charity App</h1>

      <h3>Welcome {user}</h3>
      <button onClick={logout}>Logout</button>

      <hr />

      <button onClick={() => setPage("home")}>Home</button>
      <button onClick={() => setPage("admin")}>Admin Panel</button>

      <hr />

      <h3>Select Charity</h3>
      <select value={charity} onChange={(e) => setCharity(e.target.value)}>
        <option>Help Children</option>
        <option>Save Animals</option>
        <option>Plant Trees</option>
      </select>

      <hr />

      <h3>Add Score (1–45)</h3>
      <input
        type="number"
        value={inputScore}
        onChange={(e) => setInputScore(e.target.value)}
      />
      <button onClick={addScore}>Add</button>

      <h3>Your Scores (max 5)</h3>
      <ul>
        {scores.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>

      <hr />

      <button onClick={runDraw}>🎲 Run Draw</button>
    </div>
  );
}