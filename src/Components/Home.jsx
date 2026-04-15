import "./Home.css";
import { useEffect, useState } from "react";

function Home() {
  const flowers = [
    { img: "/img-1.jpg", title: "Rose Bouquet", price: "₹499" },
    { img: "/img-2.jpg", title: "Pink Roses", price: "₹399" },
    { img: "/img-3.jpg", title: "Sunflower Mix", price: "₹599" },
    { img: "/img-4.jpg", title: "Tulip Collection", price: "₹699" },
    { img: "/img-5.jpg", title: "Luxury Bouquet", price: "₹999" },
    { img: "/img-6.jpg", title: "Royal Bloom", price: "₹799" },
    { img: "/img-7.jpg", title: "Golden Garden", price: "₹899" },
    { img: "/img-8.jpg", title: "Fresh Spring", price: "₹549" },
    { img: "/pic-1.jpg", title: "Nature Bliss", price: "₹649" },
    { img: "/pic-2.jpg", title: "Soft Petals", price: "₹449" },
    { img: "/pic-3.jpg", title: "Elegant Roses", price: "₹559" },
  ];

  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % flowers.length);
    }, 2500);

    return () => clearInterval(interval);
  }, [flowers.length]);

  const getClass = (index) => {
    if (index === active) return "card active";
    if (index === (active - 1 + flowers.length) % flowers.length)
      return "card left";
    if (index === (active + 1) % flowers.length)
      return "card right";
    return "card hidden";
  };

  return (
    <div className="page">

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <h1>FlowerShop 🌸</h1>
          <p>Premium flowers crafted with love & delivered instantly</p>
          <button>Explore Collection</button>
        </div>
      </section>

      {/* CAROUSEL */}
      <section className="gallery-section">
        <h2>🌸 Premium Flower Collection</h2>

        <div className="carousel">
          {flowers.map((item, index) => (
            <div className={getClass(index)} key={index}>

              <div className="imageBox">
                <img src={item.img} alt={item.title} />
              </div>

              <div className="info">
                <h3>{item.title}</h3>
                <p className="price">{item.price}</p>
              </div>

            </div>
          ))}
        </div>

      </section>

    </div>
  );
}

export default Home;