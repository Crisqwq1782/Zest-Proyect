document.addEventListener("DOMContentLoaded", () => {
    // 1. SELECTORES DEL DOM
    const recipeGrid = document.querySelector(".recipe-grid");
    const searchForm = document.querySelector("form");
    const searchInput = document.querySelector(".zest-input");
    const contenedorCortes = document.getElementById('contenedor-cartas');
    const plantillaCorte = document.getElementById('molde-corte')?.content;

    // 2. DATA DE CORTES BÁSICOS (Estatica)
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

    // 3. RENDERIZAR CORTES (USANDO PLANTILLA)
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

    // 4. RENDERIZAR RECETAS DE LA API
    function renderRecipes(meals) {
        if (!recipeGrid) return;
        
        recipeGrid.innerHTML = ""; 
        let htmlContent = "";

        meals.forEach(meal => {
            const recipeLink = meal.strSource || meal.strYoutube || "#";
            htmlContent += `
                <a href="${recipeLink}" target="_blank" class="recipe-item">
                    <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
                    <div class="recipe-overlay">
                        <span>${meal.strMeal}</span>
                    </div>
                </a>
            `;
        });
        recipeGrid.innerHTML = htmlContent;
    }

    // 5. OBTENER RECETAS (API CALL)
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

    // 6. EVENT LISTENERS
    if (searchForm) {
        searchForm.addEventListener("submit", (e) => {
            e.preventDefault(); 
            const query = searchInput.value.trim();
            if (query) {
                getRecipes(query);
            }
        });
    }

    // 7. INICIALIZACIÓN
    renderCortes(); // Carga tus cartas de técnicas
    getRecipes("");  // Carga una receta aleatoria al inicio
});