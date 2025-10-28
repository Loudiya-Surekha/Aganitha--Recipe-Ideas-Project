// import React, { useState } from "react";
// // import mealsData from "../data/meals.json";
// import mealsData from "../src/data/meals.json"

// function App() {
//   const [query, setQuery] = useState("");
//   const [exclude, setExclude] = useState("");
//   const [filter, setFilter] = useState("any");

//   // Filter meals based on Taylor's preferences
//   const filteredMeals = mealsData.meals.filter((meal) => {
//     const nameMatch = meal.strMeal.toLowerCase().includes(query.toLowerCase());
//     const excludeMatch = exclude
//       ? !meal.strMeal.toLowerCase().includes(exclude.toLowerCase())
//       : true;
//     const filterMatch =
//       filter === "any" ||
//       (filter === "quick" && meal.tags?.includes("quick")) ||
//       (filter === "comfort" && meal.tags?.includes("comfort")) ||
//       (filter === "light" && meal.tags?.includes("light"));
//     return nameMatch && excludeMatch && filterMatch;
//   });

//   return (
//     <main style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
//       <h1 style={{ marginBottom: "10px" }}>🍳 Taylor’s Recipe Finder</h1>
//       <p style={{ color: "#555", marginBottom: "20px" }}>
//         Find what to cook tonight — based on your mood, time, or ingredients.
//       </p>

//       {/* Search Form */}
//       <form
//         onSubmit={(e) => e.preventDefault()}
//         style={{
//           display: "flex",
//           gap: "10px",
//           flexWrap: "wrap",
//           marginBottom: "25px",
//         }}
//       >
//         <input
//           type="text"
//           placeholder="Search by ingredient or meal..."
//           value={query}
//           onChange={(e) => setQuery(e.target.value)}
//           style={{
//             flex: "1",
//             padding: "8px",
//             border: "1px solid #ccc",
//             borderRadius: "6px",
//           }}
//         />

//         <input
//           type="text"
//           placeholder="Exclude ingredient (e.g., nuts)"
//           value={exclude}
//           onChange={(e) => setExclude(e.target.value)}
//           style={{
//             flex: "1",
//             padding: "8px",
//             border: "1px solid #ccc",
//             borderRadius: "6px",
//           }}
//         />

//         <select
//           value={filter}
//           onChange={(e) => setFilter(e.target.value)}
//           style={{
//             padding: "8px",
//             borderRadius: "6px",
//             border: "1px solid #ccc",
//             background: "#fff",
//           }}
//         >
//           <option value="any">Any Mood</option>
//           <option value="quick">Quick</option>
//           <option value="comfort">Comfort</option>
//           <option value="light">Light</option>
//         </select>

//         <button
//           type="button"
//           onClick={() => {
//             setQuery("");
//             setExclude("");
//             setFilter("any");
//           }}
//           style={{
//             background: "#f4f4f4",
//             border: "1px solid #ccc",
//             borderRadius: "6px",
//             padding: "8px 12px",
//             cursor: "pointer",
//           }}
//         >
//           Reset
//         </button>
//       </form>

//       {/* Results Section */}
//       <section>
//         {filteredMeals.length === 0 ? (
//           <p style={{ color: "#999999ff" }}>
//             No meals found. Try different filters or ingredients.
//           </p>
//         ) : (
//           <div
//             style={{
//               display: "grid",
//               gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
//               gap: "20px",
//             }}
//           >
//             {filteredMeals.map((meal) => (
//               <div
//                 key={meal.idMeal}
//                 style={{
//                   border: "1px solid #ddd",
//                   borderRadius: "8px",
//                   padding: "10px",
//                   textAlign: "center",
//                   background: "#fff",
//                   boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
//                 }}
//               >
//                 <img
//                   src={meal.strMealThumb}
//                   alt={meal.strMeal}
//                   style={{
//                     width: "100%",
//                     borderRadius: "8px",
//                     marginBottom: "10px",
//                   }}
//                 />
//                 <h3 style={{ margin: "8px 0", fontSize: "16px" }}>
//                   {meal.strMeal}
//                 </h3>
//                 <p style={{ color: "#666", fontSize: "14px" }}>
//                   {meal.strCategory} • {meal.strArea}
//                 </p>
//               </div>
//             ))}
//           </div>
//         )}
//       </section>

//       <footer style={{ marginTop: "30px", color: "#777", fontSize: "14px" }}>
//         Data from <strong>TheMealDB</strong> — filtered for Taylor’s lifestyle.
//       </footer>
//     </main>
//   );
// }

// export default App;



import React, { useState } from "react";
// import mealsData from "../data/meals.json";
import mealsData from "../src/data/meals.json"

function App() {
  const [query, setQuery] = useState("");
  const [exclude, setExclude] = useState("");
  const [filter, setFilter] = useState("any");
  const [selectedMeal, setSelectedMeal] = useState(null); // for modal

  // Filter meals dynamically
  const filteredMeals = mealsData.meals.filter((meal) => {
    const nameMatch = meal.strMeal.toLowerCase().includes(query.toLowerCase());
    const excludeMatch = exclude
      ? !meal.strMeal.toLowerCase().includes(exclude.toLowerCase())
      : true;
    const filterMatch =
      filter === "any" ||
      (filter === "quick" && meal.tags?.includes("quick")) ||
      (filter === "comfort" && meal.tags?.includes("comfort")) ||
      (filter === "light" && meal.tags?.includes("light"));
    return nameMatch && excludeMatch && filterMatch;
  });

  return (
    <main style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>🍳 Taylor’s Recipe Finder</h1>
      <p style={{ color: "#555", marginBottom: "20px" }}>
        Click on a meal to view its full recipe.
      </p>

      {/* Search Controls */}
      <form
        onSubmit={(e) => e.preventDefault()}
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          marginBottom: "25px",
        }}
      >
        <input
          type="text"
          placeholder="Search by ingredient or meal..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{
            flex: "1",
            padding: "8px",
            border: "1px solid #ccc",
            borderRadius: "6px",
          }}
        />
        <input
          type="text"
          placeholder="Exclude ingredient (e.g., nuts)"
          value={exclude}
          onChange={(e) => setExclude(e.target.value)}
          style={{
            flex: "1",
            padding: "8px",
            border: "1px solid #ccc",
            borderRadius: "6px",
          }}
        />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{
            padding: "8px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            background: "#fff",
          }}
        >
          <option value="any">Any Mood</option>
          <option value="quick">Quick</option>
          <option value="comfort">Comfort</option>
          <option value="light">Light</option>
        </select>
        <button
          type="button"
          onClick={() => {
            setQuery("");
            setExclude("");
            setFilter("any");
          }}
          style={{
            background: "#4b10d3ff",
            border: "1px solid #730cd4ff",
            borderRadius: "6px",
            padding: "8px 12px",
            cursor: "pointer",
          }}
        >
          Reset
        </button>
      </form>

      {/* Meal Grid */}
      <section>
        {filteredMeals.length === 0 ? (
          <p style={{ color: "#999" }}>No meals found. Try different filters.</p>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: "20px",
            }}
          >
            {filteredMeals.map((meal) => (
              <div
                key={meal.idMeal}
                onClick={() => setSelectedMeal(meal)}
                style={{
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                  padding: "10px",
                  textAlign: "center",
                  background: "#fff",
                  cursor: "pointer",
                  transition: "0.2s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.boxShadow = "0 3px 8px rgba(0,0,0,0.15)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.boxShadow = "none")
                }
              >
                <img
                  src={meal.strMealThumb}
                  alt={meal.strMeal}
                  style={{
                    width: "100%",
                    borderRadius: "8px",
                    marginBottom: "10px",
                  }}
                />
                <h3>{meal.strMeal}</h3>
                <p style={{ color: "#777", fontSize: "14px" }}>
                  ID: {meal.idMeal}
                </p>
                <p style={{ color: "#777", fontSize: "14px" }}>
                  {meal.strCategory}  {meal.strArea}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Modal (Recipe Detail) */}
      {selectedMeal && (
        <div
          onClick={() => setSelectedMeal(null)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "10px",
              maxWidth: "500px",
              width: "90%",
              maxHeight: "80vh",
              overflowY: "auto",
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
            }}
          >
            <img
              src={selectedMeal.strMealThumb}
              alt={selectedMeal.strMeal}
              style={{
                width: "100%",
                borderRadius: "8px",
                marginBottom: "10px",
              }}
            />
            <h2>{selectedMeal.strMeal}</h2>
            <p style={{ color: "#777" }}>
              ID: {selectedMeal.idMeal} | {selectedMeal.strCategory} •{" "}
              {selectedMeal.strArea}
            </p>
            <p style={{ marginTop: "15px", lineHeight: "1.5" }}>
              {selectedMeal.strInstructions ||
                "No instructions available for this meal."}
            </p>
            <button
              onClick={() => setSelectedMeal(null)}
              style={{
                marginTop: "15px",
                background: "#ff6f61",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                padding: "10px 16px",
                cursor: "pointer",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

export default App;
