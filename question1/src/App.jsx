// SUDIKSHA KATHURIA 24BDS0257

function Welcome(props) {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Hello {props.name}!</h2>
      <h2>Welcome to {props.city}</h2>

      <p>
        This is a personalized welcome message created using
        React functional components and props.
      </p>
    </div>
  );
}

function App() {
  return (
    <div>
      <h3 style={{ textAlign: "center" }}>
        Name: Sudiksha Kathuria <br />
        Reg. No.: 24BDS0257
      </h3>

      <Welcome name="Sudiksha" city="Delhi" />
    </div>
  );
}

export default App;