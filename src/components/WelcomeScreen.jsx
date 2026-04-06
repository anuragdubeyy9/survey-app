const WelcomeScreen = ({ start }) => {
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Welcome to our Store 🙏</h1>
      <button onClick={start}>Start Survey</button>
    </div>
  );
};

export default WelcomeScreen;