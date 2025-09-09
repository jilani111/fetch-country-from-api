import { useState } from "react";
import "./Country.css";
function Country({ countryDetails, handleMarkVisited }) {
  //   console.log(countryDetails);
  const [visit, setVisit] = useState(false);
  const handleVisit = () => {
    setVisit(!visit);
  };
  return (
    <div className={`box ${visit && "visited"}`}>
      <h2>Name: {countryDetails?.name?.common}</h2>
      <img src={countryDetails?.flags.png} alt="" />
      <p>Population: {countryDetails.population}</p>
      <p>Area: {countryDetails.area}</p>
      <button onClick={handleVisit}>{visit ? "Visited" : "Going"}</button>
      <br />
      <button onClick={() => handleMarkVisited(countryDetails)}>
        Mark Visited
      </button>
      {/* {visit && "I have visited thsi country."} */}
    </div>
  );
}

export default Country;
