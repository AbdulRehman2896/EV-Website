import "./style.css";
import arrow_btn from "../../assets/arrow_btn.png";
import play_icon from "../../assets/play_icon.png";
import pause_icon from "../../assets/pause_icon.png";

export default function Hero({
  playstatus,
  setplaystatus,
  herocount,
  setherocount,
  herodata,
}) {
  return (
    <div className="hero">
      <div className="herotext">
        <p>{herodata.text1}</p>
        <p>{herodata.text2}</p>
      </div>
      <div className="hero-explore">
        <p>Explore the feathers</p>
        <img src={arrow_btn} alt="" />
      </div>
      <div className="hero-dot-play">
        <ul className="hero-dots">
          <li
            onClick={() => setherocount(0)}
            className={herocount === 0 ? "hero-dot orange" : "hero-dot"}
          ></li>
          <li
            onClick={() => setherocount(1)}
            className={herocount === 1 ? "hero-dot orange" : "hero-dot"}
          ></li>
          <li
            onClick={() => setherocount(2)}
            className={herocount === 2 ? "hero-dot orange" : "hero-dot"}
          ></li>
        </ul>
        <div style={{ display: "flex", alignItems: "center", gap: "30px" }}>
          <img
            onClick={() => setplaystatus(!playstatus)}
            src={playstatus ? pause_icon : play_icon}
            alt=""
          />
        </div>
        <p style={{ color: "#fff", fontSize: "19px" }}>See the video</p>
      </div>
    </div>
  );
}
