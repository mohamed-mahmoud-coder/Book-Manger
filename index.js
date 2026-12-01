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
const bookmarkFavorites=document.getElementById("bookmark-favorite")
const emptyState = document.querySelector(".empty-state")
const bookmarksContainer = document.querySelector(".bookmarks-container");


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

    addBookmark();
    renderBookmarks();
    bookmarkModal.hidden = true;
    bookmarkForm.reset();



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
    const isFavorite=bookmarkFavorites.checked;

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
        return;

    }


    //  bookmark object
    const bookmark = {
        id:crypto.randomUUID(),
        title,
        url,
        category,
        isFavorite
    };



    const bookmarks = getBookmarks()
    bookmarks.push(bookmark)

    saveBookmarks(bookmarks)

    return true;

}





// Display bookmarks
function renderBookmarks() {

    let counter=0;
    const bookmarks = getBookmarks()
    document.querySelectorAll(".bookmark-card").forEach(Card =>
        Card.remove()

    )

    emptyState.hidden = bookmarks.length > 0;

    bookmarks.forEach(bookmark => {
    counter++;
        const { title, url, category } = bookmark


        // Create
        const Card = document.createElement("div")
        const Title = document.createElement("h3")
        const Link = document.createElement("a")
        const Category = document.createElement("p")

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

        Card.appendChild(Title)
        Card.appendChild(Link)
        Card.appendChild(Category)
        bookmarksContainer.appendChild(Card)


    });








}



// Display saved bookmarks when page loads
renderBookmarks();




























//console.log(localStorage.getItem("bookmark"))
//localStorage.removeItem("");
//localStorage.clear();








