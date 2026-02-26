import "./style.css";
import video1 from "../../assets/video1.mp4";
import image1 from "../../assets/image1.png";
import image2 from "../../assets/image2.png";
import image3 from "../../assets/image3.png";

export default function Background({ herocount, playstatus }) {
    
        if (playstatus) {
            return(
             <video className="background fade-in" src={video1} autoPlay loop muted></video>)
        }
     else if(herocount===0){
        return(
            <img className="background fade-in" src={image1} />
        )
     }
     else if(herocount===1){
        return(
            <img className="background fade-in" src={image2} />
        )
     }
     else if(herocount===2){
        return(
            <img className="background fade-in" src={image3} />
        )
     }
    
  
}
