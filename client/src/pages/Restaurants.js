import React, { useMemo, useState } from "react";
import RestaurantCard from "../components/RestaurantCard";
import { restaurants } from "../data/RestaurantsData";

function Restaurants() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCuisine, setSelectedCuisine] = useState("All");
  const [showTopRated, setShowTopRated] = useState(false);

  const cuisines = useMemo(() => {
    const cuisineSet = new Set();
    restaurants.forEach((restaurant) => {
      restaurant.description
        .split(",")
        .map((value) => value.trim())
        .filter(Boolean)
        .forEach((cuisine) => cuisineSet.add(cuisine));
    });
    return ["All", ...Array.from(cuisineSet)];
  }, []);

  const filteredRestaurants = useMemo(() => {
    return restaurants.filter((restaurant) => {
      const matchesSearch =
        restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        restaurant.description.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCuisine =
        selectedCuisine === "All" ||
        restaurant.description
          .toLowerCase()
          .includes(selectedCuisine.toLowerCase());

      const matchesTopRated = !showTopRated || restaurant.rating >= 4.5;

      return matchesSearch && matchesCuisine && matchesTopRated;
    });
  }, [searchTerm, selectedCuisine, showTopRated]);

  const hasActiveFilters =
    searchTerm.trim() !== "" || selectedCuisine !== "All" || showTopRated;

  const clearAllFilters = () => {
    setSearchTerm("");
    setSelectedCuisine("All");
    setShowTopRated(false);
  };

  return (
    <div className="container page-section">
      <div className="page-heading restaurants-heading">
        <h2>All Restaurants</h2>
        <p>Discover top picks near you and order in a few clicks.</p>
      </div>

      <div className="restaurants-toolbar">
        <div className="restaurants-search-row">
          <input
            type="text"
            value={searchTerm}
            placeholder="Search by restaurant or cuisine"
            onChange={(e) => setSearchTerm(e.target.value)}
            className="restaurants-search-input"
          />

          <label className="clear-filters-checkbox">
            <input
              type="checkbox"
              checked={!hasActiveFilters}
              onChange={clearAllFilters}
            />
            <span>Clear filters</span>
          </label>
        </div>

        <div className="restaurants-filter-row">
          <div className="cuisine-dropdown-wrap">
            <label htmlFor="cuisine-filter" className="cuisine-dropdown-label">
              Cuisine
            </label>
            <select
              id="cuisine-filter"
              className="cuisine-dropdown"
              value={selectedCuisine}
              onChange={(e) => setSelectedCuisine(e.target.value)}
            >
              {cuisines.map((cuisine) => (
                <option key={cuisine} value={cuisine}>
                  {cuisine}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            className={`top-rated-toggle ${showTopRated ? "active" : ""}`}
            onClick={() => setShowTopRated((prev) => !prev)}
          >
            Top Rated (4.5+)
          </button>
        </div>
      </div>

      <div className="restaurants-results-meta">
        <span>{filteredRestaurants.length} restaurants found</span>
      </div>

      <div className="row">
        {filteredRestaurants.map((restaurant) => (
          <RestaurantCard
            key={restaurant.id}
            restaurant={restaurant}
          />
        ))}
      </div>

      {filteredRestaurants.length === 0 && (
        <div className="restaurants-empty-state">
          <h5>No matching restaurants</h5>
          <p>Try another search or change filters.</p>
        </div>
      )}
    </div>
  );
}

export default Restaurants;
