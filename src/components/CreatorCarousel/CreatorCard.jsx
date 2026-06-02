import Lottie from "lottie-react";
import { useEffect, useState } from "react";

const CreatorCard = ({ creator, position, active }) => {
  const [animationData, setAnimationData] = useState(null);

  useEffect(() => {
    fetch(creator.animation)
      .then((res) => res.json())
      .then((data) => setAnimationData(data));
  }, [creator.animation]);

  return (
    <div className={`creator-card ${position}`}>
      <div className="w-full h-full flex items-center justify-center bg-[#120a2d]">
        {animationData && (
          <Lottie
            animationData={animationData}
            loop={true}
          />
        )}
      </div>

      <div className="card-overlay"></div>

      <div className="card-content">
        <h3>{creator.title}</h3>
        <p>{creator.description}</p>
      </div>

      {active && (
        <div className="active-shadow"></div>
      )}
    </div>
  );
};

export default CreatorCard;