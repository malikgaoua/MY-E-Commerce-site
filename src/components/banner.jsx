import { useState } from "react";

const Banner = ({ products, loading }) => {
  if (loading || !Array.isArray(products) || products.length === 0) return null;

  const trendingGames = products.filter((p) => p.category === "games");
  if (trendingGames.length === 0) return null;

  const [index, setIndex] = useState(0);

  const nextSlide = () =>
    setIndex((prev) => (prev + 1) % trendingGames.length);

  const prevSlide = () =>
    setIndex((prev) => (prev - 1 + trendingGames.length) % trendingGames.length);

  const current = trendingGames[index];

  return (
    <div className="banner">
      <div className="banner-image-container">
        <img
          src={`http://localhost:3000${current.imagesrc}`}
          alt={current.produitname}
          className="banner-image"
        />
        <div className="banner-overlay">
          <h2 className="banner-title">{current.produitname}</h2>
        </div>
        <button className="banner-btn left" onClick={prevSlide}>
          ❮
        </button>
        <button className="banner-btn right" onClick={nextSlide}>
          ❯
        </button>
      </div>
    </div>
  );
};

export default Banner;
