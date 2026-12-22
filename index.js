const light = document.getElementById("dark-light");
const closeSideBar = document.getElementById("close-toggle");
const sidebar = document.querySelector(".sidebar");
const brandToggle = document.getElementById("brand-toggle");
const addBookMark = document.getElementById("add-btn");
const saveBookmarkBtn = document.getElementById("save-bookmark");
const bookmarkModal = document.querySelector(".modal-overlay");
const closeModal = document.getElementById("close-modal");
const cancelModal = document.getElementById("cancel-modal");
const bookmarkForm = document.getElementById("bookmark-form");
const bookmarkTitle = document.getElementById("bookmark-title");
const bookmarkUrl = document.getElementById("bookmark-url");
const bookmarkCategory = document.getElementById("bookmark-category");
const bookmarkFavorites = document.getElementById("bookmark-favorite");
const emptyState = document.querySelector(".empty-state");
const bookmarksContainer = document.querySelector(".bookmarks-container");
const searchInput = document.getElementById("search");
const filterButtons = document.querySelectorAll("[data-filter]");
const StatsTotal = document.querySelector(".Stats-total")
const StatsFavorites = document.querySelector(".Stats-favorites")
const StatsTrash = document.querySelector(".Stats-Trash")
const toastContainer = document.getElementById("toast-container");
const titleModal = document.querySelector(".title-modal h3");


light.addEventListener("click", event => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        light.textContent = "🌙︎";
    } else {
        light.textContent = "🔆︎";
    }
});

closeSideBar.addEventListener("click", event => {
    sidebar.classList.add("collapsed");
});

brandToggle.addEventListener("click", event => {
    sidebar.classList.remove("collapsed");
});

addBookMark.addEventListener("click", event => {
    isEditing = false;
    saveBookmarkBtn.textContent = "Save Bookmark"
    titleModal.innerHTML = '<i class="fa-solid fa-plus"></i> Add Bookmark';
    editingBookmarkId = null;
    bookmarkForm.reset();
    bookmarkModal.hidden = false;
});

closeModal.addEventListener("click", event => {
    bookmarkModal.hidden = true;
});

cancelModal.addEventListener("click", event => {
    bookmarkModal.hidden = true;
});

bookmarkForm.addEventListener("submit", event => {
    event.preventDefault();

    if (isEditing) {
        const bookmarks = getBookmarks()
        const selectedBookmark = bookmarks.find(item => {
            return item.id === editingBookmarkId;
        })

        const title = bookmarkTitle.value.trim();
        const url = bookmarkUrl.value.trim();
        const category = bookmarkCategory.value;


        if (!title || !url || !category) {
            alert("Please fill in all fields");
            return false;
        }

        try {

            const parsedUrl = new URL(url);

            if (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") {
                alert("Please enter a valid URL");
                return false;
            }
        } catch {
            alert("Please enter a valid URL");
            return false;
        }
        selectedBookmark.title = title;
        selectedBookmark.url = url;
        selectedBookmark.category = category;
        selectedBookmark.isFavorite = bookmarkFavorites.checked;


        saveBookmarks(bookmarks)
        showToast("Bookmark updated successfully!");
        bookmarkForm.reset()
        bookmarkModal.hidden = true;
        applyFilters();
        isEditing = false




    } else {

        const success = addBookmark();
        if (!success) return;

        applyFilters();
        bookmarkModal.hidden = true;
        bookmarkForm.reset();


    }



});

searchInput.addEventListener("input", event => {
    applyFilters();
});


// Search
function applyFilters() {
    const SavedBookMark = getBookmarks();

    const filteredBookmarks = SavedBookMark.filter(bookmark => {
        let matchesCategory;

        if (activeFilter === "all") {
            matchesCategory = bookmark.isDeleted == false;
        } else if (activeFilter === "favorites") {
            matchesCategory = bookmark.isFavorite && !bookmark.isDeleted;
        } else if (activeFilter === "Trash") {
            matchesCategory = bookmark.isDeleted == true;
        } else {
            matchesCategory = bookmark.category === activeFilter && !bookmark.isDeleted;
        }

        let matchesSearch = bookmark.title.toLowerCase().includes(
            searchInput.value.toString().toLowerCase().trim()
        );

        return matchesCategory && matchesSearch;
    });

    updateStats()
    renderBookmarks(filteredBookmarks);

}

let isEditing = false;
let activeFilter = "all";
let editingBookmarkId = null;

filterButtons.forEach(item => {
    if (item.dataset.filter === activeFilter) {
        item.classList.add("active");
    }
});

filterButtons.forEach(button => {
    button.addEventListener("click", event => {
        filterButtons.forEach(item => {
            if (item.dataset.filter === button.dataset.filter) {
                item.classList.add("active");
            } else {
                item.classList.remove("active");
            }
        });

        activeFilter = button.dataset.filter;
        applyFilters();
    });

});


function updateStats() {

    const overAllBookmark = getBookmarks()

    const overAllBookmarkWithOutDelete = overAllBookmark.filter(bookmark => {

        return bookmark.isDeleted == false;

    })
    StatsTotal.textContent = overAllBookmarkWithOutDelete.length;


    const FavoriteBookmark = overAllBookmark.filter(favorite => {
        if (favorite.isFavorite === true && favorite.isDeleted === false) {
            return favorite;
        }

    });
    StatsFavorites.textContent = FavoriteBookmark.length

    const DeleteItItem = overAllBookmark.filter(bookmark => {
        return bookmark.isDeleted == true
    })
    StatsTrash.textContent = DeleteItItem.length



}

function showToast(message) {
    const toast = document.createElement("div");

    toast.textContent = message;
    toast.classList.add("toast");

    toastContainer.appendChild(toast);
    setTimeout(() => {
        toast.remove();
    }, 3000);
}


// Get from LocalStorage
function getBookmarks() {
    let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];
    return bookmarks;
}


// Save bookmarks to LocalStorage
function saveBookmarks(bookmarks) {
    localStorage.setItem(
        "bookmarks",
        JSON.stringify(bookmarks)
    );
}


// Add new bookmark
function addBookmark() {
    const title = bookmarkTitle.value.trim();
    const url = bookmarkUrl.value.trim();
    const category = bookmarkCategory.value;
    const isFavorite = bookmarkFavorites.checked;

    // Check all in
    if (!title || !url || !category) {
        alert("Please fill in all fields");
        return false;
    }

    try {
        const parsedUrl = new URL(url);

        if (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") {
            alert("Please enter a valid URL");
            return false;
        }
    } catch {
        alert("Please enter a valid URL");
        return false;
    }

    // Bookmark object
    const bookmark = {
        id: crypto.randomUUID(),
        title,
        url,
        category,
        isFavorite,
        isDeleted: false
    };

    const bookmarks = getBookmarks();
    bookmarks.push(bookmark);
    saveBookmarks(bookmarks);
    showToast("Bookmark added successfully!");

    return true;

}


// Display bookmarks
function renderBookmarks(filteredBookmarks) {
    let counter = 0;
    const bookmarks = filteredBookmarks ?? getBookmarks();

    document.querySelectorAll(".bookmark-card").forEach(Card =>
        Card.remove()
    );

    // Check if there are no bookmarks


    if (bookmarks.length === 0) {
        emptyState.hidden = false;

        if (searchInput.value.trim() !== "") {
            emptyState.textContent =
                `No bookmarks found for "${searchInput.value.trim()}". Try another search.`;


        } else if (activeFilter === "Trash") {
            emptyState.textContent = "Your trash is empty";


        } else if (activeFilter === "favorites") {
            emptyState.textContent = "No favorite bookmarks yet.";
        }
        else if ((activeFilter !== "all")) {
            emptyState.textContent = `No ${activeFilter} bookmarks yet.`;
        }


        else {
            emptyState.textContent =
                "You haven't saved any bookmarks yet. Start by adding your first bookmark!";
        }

        return;
    }

    emptyState.hidden = true;

    bookmarks.forEach(bookmark => {
        counter++;
        const { title, url, category } = bookmark;

        // Create elements
        const Card = document.createElement("div");
        const Actions = document.createElement("div");
        const Title = document.createElement("h3");
        const favicon = document.createElement("img");
        const Link = document.createElement("a");
        const Category = document.createElement("p");
        const FavoriteBtn = document.createElement("button");
        const RemoveBtn = document.createElement("button");
        const trashCan = document.createElement("img");
        const PermanentDeleteBtn = document.createElement("button");
        const PermanentDeleteImg = document.createElement("img");
        const EditBtn = document.createElement("button")
        const EditImg = document.createElement("img")
        const domain = new URL(url).hostname;
        //console.log(domain);
        favicon.src = `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
        favicon.alt = `${title}pic`;
        favicon.title = `${domain}`;
        favicon.classList.add("favicon")
        const OpenBtn = document.createElement("a");
const OpenIcon = document.createElement("i");

OpenBtn.href = url;
OpenBtn.target = "_blank";
OpenBtn.rel = "noopener noreferrer";
OpenBtn.title = "Open Website";

OpenIcon.classList.add(
    "fa-solid",
    "fa-arrow-up-right-from-square"
);

OpenBtn.appendChild(OpenIcon);
OpenBtn.classList.add("OpenBtn");



        Card.classList.add("bookmark-card");
        Title.textContent = title;
        Link.textContent = url;
        Link.href = url;
        Link.target = "_blank";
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
        FavoriteBtn.textContent = "★";
        FavoriteBtn.title = "Favorite";
        FavoriteBtn.style.color = bookmark.isFavorite ? "#eab308" : "#9ca3af";
        FavoriteBtn.classList.add("favoriteBtn");

        FavoriteBtn.addEventListener("click", event => {
            const SavedBookMark = getBookmarks();
            const selectedBookmark = SavedBookMark.find(favorite => {
                return favorite.id === bookmark.id;
            });

            selectedBookmark.isFavorite = !selectedBookmark.isFavorite;
            if (selectedBookmark.isFavorite) {
                showToast("Added to favorites!");

            } else {
                showToast("Removed from favorites!");

            }

            saveBookmarks(SavedBookMark);

            applyFilters();
        });

        // Remove
        if (activeFilter == "Trash") {
            trashCan.src = "./assets/rotate-ccw.svg";
            trashCan.alt = "Restore";
            trashCan.title = "Restore";
            RemoveBtn.appendChild(trashCan);
            RemoveBtn.classList.add("RestoreBtn");

            PermanentDeleteImg.src = "./assets/x2.svg";
            PermanentDeleteImg.alt = "PermanentDelete";
            PermanentDeleteImg.title = "PermanentDelete";
            Card.appendChild(PermanentDeleteBtn);
            PermanentDeleteBtn.appendChild(PermanentDeleteImg);
            PermanentDeleteBtn.classList.add("PermanentDelete");
        } else {
            trashCan.src = "./assets/trash.svg";
            trashCan.alt = "Delete";
            trashCan.title = "Trash";
            RemoveBtn.appendChild(trashCan);
            RemoveBtn.classList.add("RemoveBtn");
        }

        RemoveBtn.addEventListener("click", event => {
            const SavedBookMark = getBookmarks();
            const DeleteBookMark = SavedBookMark.find(item => {
                return item.id === bookmark.id;
            });

            DeleteBookMark.isDeleted = !DeleteBookMark.isDeleted;
            if (DeleteBookMark.isDeleted) {
                showToast("Bookmark moved to trash!");

            } else {
                showToast("Bookmark restored successfully!");

            }
            saveBookmarks(SavedBookMark);
            applyFilters();
        });

        PermanentDeleteBtn.addEventListener("click", event => {
            const answer = confirm("Are you sure you want to permanently delete this bookmark?");

            if (!answer) {
                return;
            }
            const SavedBookMark = getBookmarks();
            const PermanentBookMark = SavedBookMark.filter(item => {

                return item.id !== bookmark.id;
            });







            saveBookmarks(PermanentBookMark);
            showToast("Bookmark permanently deleted!");
            applyFilters();
        });

        EditImg.src = "./assets/square-pen.svg"
        EditBtn.appendChild(EditImg)
        EditImg.alt = "Edit";
        EditImg.title = "Edit";
        EditBtn.classList.add("EditBtn");




        EditBtn.addEventListener("click", event => {
            const Target = getBookmarks()
            const Edit = Target.find(item => {

                return item.id === bookmark.id
            })
            editingBookmarkId = Edit.id;
            isEditing = true;
            if (isEditing) {
                saveBookmarkBtn.textContent = "Save Changes"
               titleModal.innerHTML = '<i class="fa-solid fa-pen-to-square"></i> Edit Bookmark';
            } 

            bookmarkModal.hidden = false;
            bookmarkTitle.value = Edit.title
            bookmarkUrl.value = Edit.url
            bookmarkCategory.value = Edit.category
            bookmarkFavorites.checked = Edit.isFavorite







        })


          Actions.classList.add("card-actions");




        Card.appendChild(favicon);
        Card.appendChild(Title);

        Card.appendChild(Link);
        Card.appendChild(Category);

      if (activeFilter !== "Trash") {
    Actions.appendChild(FavoriteBtn);
    Actions.appendChild(OpenBtn);
    Actions.appendChild(EditBtn);
    Actions.appendChild(RemoveBtn);
} else {
    Actions.appendChild(OpenBtn);
    Actions.appendChild(RemoveBtn);
    Actions.appendChild(PermanentDeleteBtn);
}

Card.appendChild(Actions);
        


        bookmarksContainer.appendChild(Card);
    });

}


// Display saved bookmarks when page loads
applyFilters();