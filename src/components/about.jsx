const About = () => {
  return (
    <div className="about-page">
      <h1 className="about-title">Our Gaming Community 🎮</h1>

      <p className="about-text">
        Welcome to <span style={{ color: "#ff00ff", fontWeight: "bold" }}>GameStore DZ</span> —
        not just a shop, but a gathering place for passionate gamers across Algeria.
        We are here to connect players, share experiences, and bring the best in
        video games, consoles, and accessories to your setup.
      </p>

      <p className="about-text">
        Whether you are a casual gamer, a hardcore pro, or someone just
        starting out, our mission is to build a thriving community where
        everyone can level up together. Join us for tournaments, exclusive
        deals, and a growing library of the most wished-for games.
      </p>

      <div className="about-line"></div>

      <button
        className="about-btn"
        onClick={() => window.open("https://discord.com/channels/1342852619747725365/1342852620288524311", "_blank")}
      >
        Join the Community 🚀
      </button>
    </div>
  );
};

export default About;
