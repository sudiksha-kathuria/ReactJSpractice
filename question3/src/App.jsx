// SUDIKSHA KATHURIA 24BDS0257

import { useState } from "react";
import "./App.css";

function App() {

  // Array of images (dynamic image sources)
  const images = [
    "https://www.researchgate.net/profile/Amnon-Shashua/publication/224297782/figure/fig5/AS:667827790966795@1536233961901/additional-random-images-of-nature-and-urban-scenes-were-added-and-we-assembled-a-3000_Q320.jpg",
    "https://live.staticflickr.com/65535/45406579272_5a915daffe_h.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSI1mt2YxKcS__HZYV-kat555AuTVYbtCloKw&s",
    "https://img.freepik.com/free-photo/tranquil-sunrise-idyllic-rural-meadow-landscape-generated-by-ai_188544-42261.jpg?semt=ais_rp_progressive&w=740&q=80",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6hgkkmjJADO7UjfeZzx1t8FBbP7Ccg8g-kQ&s",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
  ];

  // useState (state management)
  const [selectedImage, setSelectedImage] = useState(images[0]);

  return (
    <div className="gallery-container">

      <h1>Interactive Image Gallery</h1>

      <p className="details">
        Name: Sudiksha Kathuria <br />
        Reg. No.: 24BDS0257
      </p>

      {/* Large Image Preview */}
      <div className="preview">
        <img src={selectedImage} alt="Preview" />
      </div>

      {/* Thumbnail Images using map() */}
      <div className="thumbnails">
        {images.map((img, index) => (
          <img
            key={index}                  // key prop
            src={img}                    // dynamic source
            alt="thumbnail"
            onClick={() => setSelectedImage(img)}   // event handling
          />
        ))}
      </div>

    </div>
  );
}

export default App;
