document.getElementById('searchInput').addEventListener('keyup', function() {
    let filter = this.value.toLowerCase();
    let recipes = document.querySelectorAll('.recipe-card');

    recipes.forEach(recipe => {
        let title = recipe.querySelector('h2').innerText.toLowerCase();
        let description = recipe.querySelector('p').innerText.toLowerCase();
        
        if (title.includes(filter) || description.includes(filter)) {
            recipe.style.display = "";
        } else {
            recipe.style.display = "none";
        }
    });
});
