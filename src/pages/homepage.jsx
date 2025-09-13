import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();

  const handleEnterClick = () => {
    navigate("/products");
  };

  return (
    <div className="homepage">
      <h1 className="welc">
        Welcome.
      </h1>

      <p className="deschome">
        Your ultimate gaming hub 🎮
        Shop the latest games, top controllers, <br />and gear to upgrade your setup.
        Action, adventure, or competitive <br />play — we’ve got something for every gamer!
      </p>

      <button
        onClick={handleEnterClick}
        className="btnhome"
      >
        ⚡ Level Up Now
      </button>
    </div>
  );
};

export default HomePage;
