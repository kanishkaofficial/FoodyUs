import { CDN_URL } from "../utils/constants";


//Rest-Container
const RestCards = (props) => {
    const {resData} = props;

    const {
        cloudinaryImageId,
        name,
        cuisines,
        avgRating,
        costForTwo,
        deliveryTime,
      } = resData?.info;
    return (
        <div className="res-card" style={{
  backgroundColor: "#F5F5F5"
}}>
    <img className="res_logo" alt="res_logo" src={CDN_URL + cloudinaryImageId} />
            <h3>{name}</h3>
            <h4>{cuisines.join(", ")}</h4>
            <h4>{avgRating}</h4>
            <h4>{costForTwo}</h4>
            <h4>{deliveryTime} minutes</h4>
        </div>
    )
}

export default RestCards;