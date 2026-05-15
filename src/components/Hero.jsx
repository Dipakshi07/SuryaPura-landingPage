import React, { useState } from "react";
import "./Hero.css";

function Hero() {

  const [showGallery, setShowGallery] = useState(false);

  const villageData = [
    {
      title: "Village Roads",
      image:
        "https://2.bp.blogspot.com/-cLCYImXNkTk/WU-M3t8wc3I/AAAAAAAADYM/l8oNPVjbJfcBLyqIsbhBo1Bo-C4NdMO8QCLcBGAs/s1600/sundarban_Village_Road.JPG",
      desc:
        "सूर्यपुरा गांव की सड़कें साफ, मजबूत और सभी क्षेत्रों को जोड़ती हैं।"
    },

    {
      title: "Village Pond",
      image:
        "https://thumbs.dreamstime.com/z/rural-indian-village-pond-ducks-surrounded-mud-houses-beauty-bankura-west-bengal-83232320.jpg",
      desc:
        "गांव का तालाब प्राकृतिक सुंदरता और पानी का मुख्य स्रोत है।"
    },

    {
      title: "Farming Lands",
      image:
        "https://images.unsplash.com/photo-1464226184884-fa280b87c399",
      desc:
        "खेती सूर्यपुरा की पहचान है जहाँ आधुनिक तकनीक का उपयोग होता है।"
    },

    {
      title: "Village School",
      image:
        "https://images.unsplash.com/photo-1588072432836-e10032774350",
      desc:
        "डिजिटल शिक्षा और स्मार्ट क्लासरूम बच्चों का भविष्य बना रहे हैं।"
    },

    {
      title: "Villagers House",
      image:
        "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd",
      desc:
        "गांव के घर स्वच्छ, सुंदर और पारंपरिक संस्कृति को दर्शाते हैं।"
    },

    {
      title: "Green Nature",
      image:
        "https://images.unsplash.com/photo-1472396961693-142e6e269027",
      desc:
        "हरियाली और स्वच्छ वातावरण सूर्यपुरा की खूबसूरती बढ़ाते हैं।"
    }
  ];

  return (
    <>
      <section className="hero">

        <div className="overlay">

          <div className="hero-content">

            <h1>
              सूर्यपुरा ग्राम विकास पोर्टल
            </h1>

            <p>
              गांव का विकास, शिक्षा, किसान,
              पंचायत और डिजिटल पहचान का नया भविष्य।
            </p>

            <button
              onClick={() => setShowGallery(!showGallery)}
            >
              Explore Village
            </button>

          </div>

        </div>

      </section>

      {
        showGallery && (

          <section className="gallery-section">

            <h2>
              Explore Beautiful Suryapura Village
            </h2>

            <div className="gallery-container">

              {
                villageData.map((item, index) => (

                  <div className="gallery-card" key={index}>

                    <img
                      src={item.image}
                      alt={item.title}
                    />

                    <div className="gallery-content">

                      <h3>{item.title}</h3>

                      <p>{item.desc}</p>

                    </div>

                  </div>

                ))
              }

            </div>

          </section>

        )
      }
    </>
  );
}

export default Hero;