document.addEventListener("DOMContentLoaded", () => {
    // 1. Dom selectors
    const recipeGrid = document.querySelector(".recipe-grid");
    const searchForm = document.querySelector("form");
    const searchInput = document.querySelector(".zest-input");
    const contenedorCortes = document.getElementById('contenedor-cartas');
    const plantillaCorte = document.getElementById('molde-corte')?.content;

    // 2. Objetos
    const cortesBasicos = [
        {
            nombre: "Batonnet", description: "Large sticks of 6cm x 6mm. Base for other cuts like Julienne or Brunoise.", image: "https://images.unsplash.com/photo-1578653690589-479421a762b5?q=80&w=1137&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", difficulty: "Easy",color: "text-success"
        },
        {
            nombre: "Julienne", description: "Thin matchsticks of 4cm x 2mm. Perfect for stir-frys and salads.", image: "https://images.unsplash.com/photo-1766984438847-c7f845952c57?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",difficulty: "Medium",color: "text-warning"
        },
        {
            nombre: "Brunoise", description: "Tiny 2mm cubes. The gold standard for professional precision.", image: "https://images.unsplash.com/photo-1615388517618-300e231dc3dc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",difficulty: "Hard",color: "text-danger"
        },
        {   
            nombre: "Chiffonade", description: "Thin ribbons, usually for leafy greens. Adds elegance to any dish.", image: "https://farm1.static.flickr.com/167/372009657_2d3c1774d5.jpg",difficulty: "Medium",color: "text-warning"
        },
        {
            nombre: "Emincer", description: "Thin slices, often used for onions or garlic. Essential for flavor layering.", image: "https://www.tastingtable.com/img/gallery/11-types-of-knife-cuts-everyone-should-know/emincer-cut-1698860908.jpg",difficulty: "Easy",color: "text-success"
        },
        {   nombre: "Parmentier", description: "Small dice of 1cm. Great for soups and stews to ensure even cooking.", image: "https://estudiarcocina.com/wp-content/uploads/2023/05/Corte-Parmentier-medidas.jpg",difficulty: "Medium",color: "text-warning"

        },
    ];

    // 3. Renderizar usando plantilla
    function renderCortes() {
        if (!contenedorCortes || !plantillaCorte) return;

        contenedorCortes.innerHTML = ""; // Limpiar antes de cargar
        
        cortesBasicos.forEach(corte => {
            const clon = plantillaCorte.cloneNode(true);

            // Inyectar datos
            clon.querySelector('.card-title').textContent = corte.nombre;
            clon.querySelector('.card-text').textContent = corte.description;
            
            const subtitulo = clon.querySelector('.card-subtitle');
            if (subtitulo) {
                subtitulo.textContent = `Difficulty: ${corte.difficulty}`;
                subtitulo.classList.add(corte.color);
            }

            const img = clon.querySelector('.card-img-top');
            if (img) img.src = corte.image;

            contenedorCortes.appendChild(clon);
        });
    }

    // 4. Insert recipes into the DOM
  function renderRecipes(meals) {
    if (!recipeGrid) return;
    
    recipeGrid.innerHTML = ""; 
    let htmlContent = "";

    meals.forEach(meal => {
        const videoLink = meal.strYoutube;
        const webLink = meal.strSource || "#";

        htmlContent += `
            <div class="col-xl-3 col-md-4 col-sm-6 mb-4">
                <div class="card h-100 shadow-sm recipe-card">
                    <img src="${meal.strMealThumb}" class="card-img-top" alt="${meal.strMeal}">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title text-center mb-3">${meal.strMeal}</h5>
                        
                        <div class="mt-auto d-flex justify-content-center gap-2">
                            <a href="${webLink}" target="_blank" class="btn btn-success btn-sm flex-fill">
                                <i class="fa-solid fa-globe" style="color: rgb(255, 255, 255);"></i> Web
                            </a>
                            
                            ${videoLink ? `
                                <a href="${videoLink}" target="_blank" class="btn btn-danger btn-sm flex-fill">
                                    <i class="fa-brands fa-youtube me-1"></i> Video
                                </a>
                            ` : ''}
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    recipeGrid.innerHTML = htmlContent;
}

    // 5. Call API recipes
    async function getRecipes(search = "") {
        if (!recipeGrid) return;

        try {
            recipeGrid.innerHTML = "<p style='grid-column: 1/-1; text-align: center;'>Consulting the chef...</p>";
            
            let url = search 
                ? `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}` 
                : `https://www.themealdb.com/api/json/v1/1/random.php`;

            let response = await fetch(url);
            let data = await response.json();

            if (data.meals) {
                renderRecipes(data.meals);
            } else {
                recipeGrid.innerHTML = `
                    <div class="no-results-container">
                        <i class="fa-solid fa-utensils-slash no-results-icon"></i>
                        <p class="no-results-text">We couldn't find that. Try a single ingredient!</p>
                    </div>`;
            }
        } catch (error) {
            console.error("Error:", error);
            recipeGrid.innerHTML = "<p>Kitchen's closed (Connection Error).</p>";
        }
    }

    // 6. Event Listener
    if (searchForm) {
        searchForm.addEventListener("submit", (e) => {
            e.preventDefault(); 
            const query = searchInput.value.trim();
            if (query) {
                getRecipes(query);
            }
        });
    }

    // 7. Startup
    renderCortes(); // Load techs
    getRecipes("");  // Load random recipe at homepage
});