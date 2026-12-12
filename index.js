const light = document.getElementById("dark-light")
const closeSideBar = document.getElementById("close-toggle")
const sidebar = document.querySelector(".sidebar")
const brandToggle = document.getElementById("brand-toggle")
const addBookMark = document.getElementById("add-btn")
const bookmarkModal = document.querySelector(".modal-overlay")
const closeModal = document.getElementById("close-modal")
const cancelModal = document.getElementById("cancel-modal")
const bookmarkForm = document.getElementById("bookmark-form")
const bookmarkTitle = document.getElementById("bookmark-title")
const bookmarkUrl = document.getElementById("bookmark-url")
const bookmarkCategory = document.getElementById("bookmark-category")
const bookmarkFavorites = document.getElementById("bookmark-favorite")
const emptyState = document.querySelector(".empty-state")
const bookmarksContainer = document.querySelector(".bookmarks-container");
const searchInput = document.getElementById("search")
const filterButtons = document.querySelectorAll("[data-filter]")


light.addEventListener("click", event => {

    document.body.classList.toggle("dark");


    if (document.body.classList.contains("dark")) {
        light.textContent = "🌙︎";

    } else {
        light.textContent = "🔆︎";

    }


})

closeSideBar.addEventListener("click", event => {
    sidebar.classList.add("collapsed");


})
brandToggle.addEventListener("click", event => {
    sidebar.classList.remove("collapsed");

})

addBookMark.addEventListener("click", event => {

    bookmarkModal.hidden = false

})
closeModal.addEventListener("click", event => {

    bookmarkModal.hidden = true

})
cancelModal.addEventListener("click", event => {

    bookmarkModal.hidden = true

})


bookmarkForm.addEventListener("submit", event => {

    event.preventDefault();


    const success = addBookmark();
    if (!success)
        return;


    renderBookmarks();
    bookmarkModal.hidden = true;
    bookmarkForm.reset();



})


searchInput.addEventListener("input", event => {

    applyFilters()
})





//Search
function applyFilters() {


    const SavedBookMark = getBookmarks()

    const filteredBookmarks = SavedBookMark.filter(bookmark => {

        let matchesCategory

        if (activeFilter === "all") {
            matchesCategory = bookmark.isDeleted == false;
        }
        else if (activeFilter === "favorites") {
            matchesCategory = bookmark.isFavorite && !bookmark.isDeleted;


        } else if (activeFilter === "Trash") {
            matchesCategory = bookmark.isDeleted == true;



        }
        else {

            matchesCategory = bookmark.category === activeFilter && !bookmark.isDeleted;
        }
        let matchesSearch = bookmark.title.toLowerCase().includes(searchInput.value.toString().toLowerCase().trim())
        return matchesCategory && matchesSearch;


        //return bookmark.title.toLowerCase().includes(searchInput.value.toString().toLowerCase().trim())
        /*
        if(activeFilter==="all"){
           matchesSearch =  bookmark.title.toLowerCase().includes(searchInput.value.toString().toLowerCase().trim())
        }
        else if(activeFilter==="favorites"&&bookmark.isFavorite){
            
            
        }else{
            bookmark.category.toLowerCase().includes(searchInput.value.toString().toLowerCase().trim())
        }
        */

    }

    )


    renderBookmarks(filteredBookmarks)

    //console.log(activeFilter);

}





let activeFilter = "all";

filterButtons.forEach(item => {
    if (item.dataset.filter === activeFilter) {
        item.classList.add("active");
    }
});






filterButtons.forEach(button => {


    button.addEventListener("click", event => {

        filterButtons.forEach(item => {


            if (item.dataset.filter === button.dataset.filter) {
                item.classList.add("active")

            }
            else {

                item.classList.remove("active")

            }



        }
        )

        activeFilter = button.dataset.filter;



        applyFilters()
        /*    const StoredData = getBookmarks()
            let CategoryData = button.dataset.filter
            
            const filteredBookmarks = StoredData.filter(data => {
    
                if (CategoryData === "favorites") {
                    return data.isFavorite === true
                } else {
    
                    return data.category === CategoryData
                }
    
            }
    
            )
            if (CategoryData === "all") {
                renderBookmarks()
            } else if (CategoryData === "favorites") {
    
                renderBookmarks(filteredBookmarks)
    
            }
            else {
                renderBookmarks(filteredBookmarks)
            }
                */

    })

})


//Get  from LocalStorage
function getBookmarks() {
    let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

    return bookmarks;



}



//Save bookmarks to LocalStorage
function saveBookmarks(bookmarks) {


    localStorage.setItem("bookmarks",
        JSON.stringify(bookmarks)

    )

}





// Add new bookmark

function addBookmark() {

    const title = bookmarkTitle.value.trim();
    const url = bookmarkUrl.value.trim();
    const category = bookmarkCategory.value;
    const isFavorite = bookmarkFavorites.checked;

    //check all in

    if (!title || !url || !category) {
        alert("Please fill in all fields");

        return false;

    }



    try {
        const parsedUrl = new URL(url)

        if (parsedUrl.protocol !== "https:" &&
            parsedUrl.protocol !== "http:") {
            alert("Please enter a valid URL");
            return false;
        }





    } catch {
        alert("Please enter a valid URL");
        return false;

    }


    //  bookmark object
    const bookmark = {
        id: crypto.randomUUID(),
        title,
        url,
        category,
        isFavorite,
        isDeleted: false
    };



    const bookmarks = getBookmarks()
    bookmarks.push(bookmark)

    saveBookmarks(bookmarks)

    return true;

}





// Display bookmarks
function renderBookmarks(filteredBookmarks) {

    let counter = 0;
    // const foo = null ?? "default string";
    //console.log(foo);
    // Expected output: "default string"
    const bookmarks = filteredBookmarks ?? getBookmarks();
    document.querySelectorAll(".bookmark-card").forEach(Card =>
        Card.remove()

    )
    // Check if there are no bookmarks
    if (bookmarks.length === 0) {

        emptyState.hidden = false;

        if (filteredBookmarks !== undefined) {

            emptyState.textContent =
                `No bookmarks found for "${searchInput.value.trim()}". Try another search.`;

        } else {

            emptyState.textContent =
                "You haven't saved any bookmarks yet. Start by adding your first bookmark!";

        }

        return;
    }
    emptyState.hidden = true;


    bookmarks.forEach(bookmark => {
        counter++;
        const { title, url, category } = bookmark


        // Create
        const Card = document.createElement("div")
        const Title = document.createElement("h3")
        const Link = document.createElement("a")
        const Category = document.createElement("p")
        const FavoriteBtn = document.createElement("button")
        const RemoveBtn = document.createElement("button")
        const trashCan = document.createElement("img")
        Card.classList.add("bookmark-card");
        Title.textContent = title;
        Link.textContent = url;
        Link.href = url;
        Link.target = "_blank"
        Link.rel = "noopener noreferrer";

        Category.textContent = category;

        if (category === "Work") {

            Category.style.color = "#17213f";
            Category.style.backgroundColor = "#e0e7ff";

        } else if (category === "Learning") {

            Category.style.color = "#166534";
            Category.style.backgroundColor = "#dcfce7";

        } else if (category === "Entertainment") {

            Category.style.color = "#9d174d";
            Category.style.backgroundColor = "#fce7f3";

        }
        // Favorite
        FavoriteBtn.textContent = "★"
        FavoriteBtn.title = "Favorite"
        FavoriteBtn.style.color = bookmark.isFavorite ? "#eab308" : "#9ca3af";
        FavoriteBtn.classList.add("favoriteBtn")

        FavoriteBtn.addEventListener("click", event => {
            const SavedBookMark = getBookmarks()
            const selectedBookmark = SavedBookMark.find(favorite => {
                return favorite.id === bookmark.id
            })
            selectedBookmark.isFavorite = !selectedBookmark.isFavorite;


            saveBookmarks(SavedBookMark);

            applyFilters()

        }
        )
        //Remove
        if (activeFilter == "Trash") {
            trashCan.src = "rotate-ccw.svg"
            trashCan.alt = "Restore"
            trashCan.title = "Restore"
            RemoveBtn.appendChild(trashCan)
            RemoveBtn.classList.add("RestoreBtn")

        } else {
            trashCan.src = "trash.svg"
            trashCan.alt = "Delete"
            trashCan.title = "Trash"
            RemoveBtn.appendChild(trashCan)
            RemoveBtn.classList.add("RemoveBtn")

        }


        RemoveBtn.addEventListener("click", event => {
            const SavedBookMark = getBookmarks()
            const DeleteBookMark = SavedBookMark.find(item => {
                return item.id === bookmark.id
            })

            DeleteBookMark.isDeleted = !DeleteBookMark.isDeleted
            saveBookmarks(SavedBookMark);
            applyFilters()


        })





        Card.appendChild(Title)
        Card.appendChild(Link)
        Card.appendChild(Category)
        if (activeFilter !== "Trash") {
            Card.appendChild(FavoriteBtn);
        }
        Card.appendChild(RemoveBtn)
        bookmarksContainer.appendChild(Card)


    });









}



// Display saved bookmarks when page loads
//renderBookmarks();
applyFilters()





























//console.log(localStorage.getItem("bookmark"))
//localStorage.removeItem("");
//localStorage.clear();








