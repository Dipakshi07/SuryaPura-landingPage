import React from "react";
import "./SocialPosts.css";

function SocialPosts() {

  const posts = [
    {
      title:"Digital Village",
      desc:"सूर्यपुरा गांव अब डिजिटल इंडिया से जुड़ चुका है।"
    },
    {
      title:"Farmer Growth",
      desc:"नई तकनीक से किसानों की आय बढ़ रही है।"
    }
  ];

  return (
    <section className="social">

      <h2>
        Social Media Updates
      </h2>

      <div className="post-container">

        {
          posts.map((post,index)=>(
            <div className="post-card" key={index}>

              <h3>{post.title}</h3>

              <p>{post.desc}</p>

            </div>
          ))
        }

      </div>

    </section>
  );
}

export default SocialPosts;