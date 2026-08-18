import { useEffect, useState } from "react";
import Country from "../Country/Country";
import "./Countries.css";

function Counties() {
  const [countries, setCountries] = useState([]);
  const [markVisitedCoutries, setMarkVisitedCountry] = useState([]);
  useEffect(() => {
    fetch("https://studies.cs.helsinki.fi/restcountries/api/all")
      .then((res) => res.json())
      .then((data) => setCountries(data));
  }, []);

  const handleMarkVisited = (countryDetails) => {
    // add item to an array in state
    const newVisited = [...markVisitedCoutries, countryDetails];
    setMarkVisitedCountry(newVisited);
  };

  return (
    <div>
      <h3>Total Country : {countries.length}</h3>
      <div>
        <h4>Visited Countries: {markVisitedCoutries.length}</h4>
        <ul>
          {markVisitedCoutries.map((visitedCountry) => (
            <li key={visitedCountry.cca3}>{visitedCountry.name.common}</li>
          ))}
        </ul>
      </div>
      <div className="country_container">
        {countries.map((country) => (
          <Country
            key={country.cca2}
            countryDetails={country}
            handleMarkVisited={handleMarkVisited}
          ></Country>
        ))}
      </div>
    </div>
  );
}

export default Counties;
