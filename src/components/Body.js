import RestCards from "./RestCards";  
import resList from "../utils/mockData";
import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";
            
//BODY
const Body = () =>{
    const [listOfRestaurants, setListOfRestaurant] = useState([]);
    const [filteredRestaurants, setFilteredRestaurants] = useState([]);
    const [searchText, setSearchText] = useState("");
    
    
    useEffect(()=>{
        fetchData();
    }, []);

    const fetchData = async() => {
        const data = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.4526156&lng=77.0378186&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"); 
        
        const json = await data.json();

        console.log(json);
        setListOfRestaurant(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
        setFilteredRestaurants(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
    };

    if(listOfRestaurants.length === 0){
        return <Shimmer />;
    }

    return (
    <div className="body">
        <div className="filter">
            <div className="search">
                <input type="text" className="search-box" 
                onChange={(e)=>{
                    setSearchText(e.target.value);
                }}/>
                <button onClick={()=>{
                    console.log(searchText);
                    const filteredList = listOfRestaurants.filter(
                    (res)=>res.info.name.toLowerCase().includes(searchText.toLowerCase()));
                    setFilteredRestaurants(filteredList);
                }}>
                    Search
                </button>
            </div>
        
            <button className="filter-btn" onClick={() =>{
                
                const filteredList = listOfRestaurants.filter(
                    res => res.info.avgRating >= 4
                );
                setListOfRestaurant(filteredList);
            }
        }
            >Top Rated Restaurant
            </button>
        </div> 
        <div className="Rest-Container">
            {filteredRestaurants.map((restaurant) => (
                    <RestCards key={restaurant.info.id} resData = {restaurant} />
                ))}
    </div>
    </div>
    );
};

export default Body;