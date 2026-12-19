import http from "node:http";

const HOST = "127.0.0.1";
const PORT = 3001;
const MEAL_API = "https://www.themealdb.com/api/json/v1/1";

const sendJson = (res, status, data) => {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
};

// Ambil data dari TheMealDB. API mengembalikan meals: null jika tidak ada hasil
const fetchMeals = async (path) => {
  const response = await fetch(`${MEAL_API}${path}`, {
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) {
    throw new Error(`TheMealDB returned status ${response.status}`);
  }

  const result = await response.json();
  return result.meals || [];
};

const server = http.createServer(async (req, res) => {
  const [pathname, query = ""] = req.url.split("?");

  if (req.method !== "GET") {
    return sendJson(res, 405, { message: "Method not allowed" });
  }

  try {
    // GET /api/recipes/search?s=chicken
    if (pathname === "/api/recipes/search") {
      const term = (new URLSearchParams(query).get("s") || "").trim();
      if (term === "") {
        return sendJson(res, 400, { message: "Search term is required" });
      }

      const meals = await fetchMeals(
        `/search.php?s=${encodeURIComponent(term)}`
      );
      return sendJson(res, 200, { meals });
    }

    // GET /api/recipes/random
    if (pathname === "/api/recipes/random") {
      const meals = await fetchMeals("/random.php");
      if (meals.length === 0) {
        throw new Error("TheMealDB returned no random recipe");
      }
      return sendJson(res, 200, { meals });
    }

    return sendJson(res, 404, { message: "Endpoint not found" });
  } catch (error) {
    console.error("Backend error:", error.message);
    return sendJson(res, 502, { message: "Failed to get data from TheMealDB" });
  }
});

server.on("error", (error) => {
  console.error(`Backend failed to start on port ${PORT}: ${error.message}`);
  process.exit(1);
});

server.listen(PORT, HOST, () => {
  console.log(`Backend running at http://${HOST}:${PORT}`);
});
