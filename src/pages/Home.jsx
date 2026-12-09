import { useEffect, useState } from "react";

function Home() {
  const [cities, setCities] = useState([]);

  useEffect(() => {
    async function loadCities() {
      const response = await fetch("/api/cities");
      const citiesFromAPI = await response.json();

      setCities(citiesFromAPI);
    }

    loadCities();
  }, []);

  return (
    <main>
      <h1>Airport Cities</h1>
      <ul>
        {cities.map((city) => {
          return <li key={city.id}>{city.name}</li>;
        })}
      </ul>
    </main>
  );
}

export default Home;
