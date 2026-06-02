let users = JSON.parse(localStorage.getItem("users")) || [];
let posts = JSON.parse(localStorage.getItem("posts")) || [];

// Show Register
function showRegister() {
    document.getElementById("registerSection").classList.remove("hidden");
    document.getElementById("loginSection").classList.add("hidden");
}

// Show Login
function showLogin() {
    document.getElementById("loginSection").classList.remove("hidden");
    document.getElementById("registerSection").classList.add("hidden");
}

// Register User
function register() {

    const username =
        document.getElementById("registerUsername").value;

    const password =
        document.getElementById("registerPassword").value;

    if (!username || !password) {
        alert("Please fill all fields");
        return;
    }

    const exists =
        users.find(user => user.username === username);

    if (exists) {
        alert("User already exists");
        return;
    }

    users.push({
        username,
        password
    });

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    alert("Registration Successful");

    document.getElementById("registerUsername").value = "";
    document.getElementById("registerPassword").value = "";
}

// Login User
function login() {

    const username =
        document.getElementById("loginUsername").value;

    const password =
        document.getElementById("loginPassword").value;

    const user = users.find(
        u =>
            u.username === username &&
            u.password === password
    );

    if (!user) {
        alert("Invalid Credentials");
        return;
    }

    localStorage.setItem(
        "loggedInUser",
        username
    );

    updateUserDisplay();

    alert("Login Successful");
}

// Logout
function logout() {

    localStorage.removeItem("loggedInUser");

    updateUserDisplay();

    alert("Logged Out");
}

// User Display
function updateUserDisplay() {

    const user =
        localStorage.getItem("loggedInUser");

    document.getElementById("userDisplay").innerHTML =
        user
            ? `👤 Logged in as: ${user}`
            : "Not Logged In";
}

// Create Post
function createPost() {

    const currentUser =
        localStorage.getItem("loggedInUser");

    if (!currentUser) {
        alert("Please Login First");
        return;
    }

    const title =
        document.getElementById("postTitle").value;

    const category =
        document.getElementById("postCategory").value;

    const tags =
        document.getElementById("postTags").value;

    const content =
        document.getElementById("editor").innerHTML;

    if (!title || !category || !content) {
        alert("Fill all fields");
        return;
    }

    const post = {
        title,
        category,
        tags,
        content,
        author: currentUser,
        likes: 0,
        comments: [],
        date: new Date().toLocaleString()
    };

    posts.unshift(post);

    localStorage.setItem(
        "posts",
        JSON.stringify(posts)
    );

    document.getElementById("postTitle").value = "";
    document.getElementById("postCategory").value = "";
    document.getElementById("postTags").value = "";
    document.getElementById("editor").innerHTML = "";

    displayPosts();

    alert("Post Published");
}

// Display Posts
function displayPosts() {

    const container =
        document.getElementById("postsContainer");

    container.innerHTML = "";

    posts.forEach((post, index) => {

        const tagHTML = post.tags
            .split(",")
            .map(tag =>
                `<span class="tag">${tag.trim()}</span>`
            )
            .join("");

        const commentsHTML = post.comments
            .map(comment =>
                `<div class="comment">${comment}</div>`
            )
            .join("");

        container.innerHTML += `
        <div class="post">

            <h3>${post.title}</h3>

            <div class="post-meta">
                By ${post.author} |
                ${post.category} |
                ${post.date}
            </div>

            <div class="tags">
                ${tagHTML}
            </div>

            <div>
                ${post.content}
            </div>

            <div class="action-buttons">

                <button onclick="likePost(${index})">
                    ❤️ Like
                </button>

                <span class="like-count">
                    ${post.likes} Likes
                </span>

                <button onclick="editPost(${index})">
                    Edit
                </button>

                <button onclick="deletePost(${index})">
                    Delete
                </button>

            </div>

            <div class="comment-box">

                <input
                type="text"
                id="comment${index}"
                placeholder="Add Comment">

                <button onclick="addComment(${index})">
                    Comment
                </button>

                ${commentsHTML}

            </div>

        </div>
        `;
    });
}

// Like
function likePost(index) {

    posts[index].likes++;

    localStorage.setItem(
        "posts",
        JSON.stringify(posts)
    );

    displayPosts();
}

// Comment
function addComment(index) {

    const text =
        document.getElementById(
            `comment${index}`
        ).value;

    if (!text) return;

    posts[index].comments.push(text);

    localStorage.setItem(
        "posts",
        JSON.stringify(posts)
    );

    displayPosts();
}

// Delete
function deletePost(index) {

    if (!confirm("Delete this post?"))
        return;

    posts.splice(index, 1);

    localStorage.setItem(
        "posts",
        JSON.stringify(posts)
    );

    displayPosts();
}

// Edit
function editPost(index) {

    const newTitle = prompt(
        "Edit Title",
        posts[index].title
    );

    if (newTitle) {

        posts[index].title = newTitle;

        localStorage.setItem(
            "posts",
            JSON.stringify(posts)
        );

        displayPosts();
    }
}

// Search
document.addEventListener(
    "DOMContentLoaded",
    () => {

        updateUserDisplay();

        displayPosts();

        document
            .getElementById("searchInput")
            .addEventListener(
                "keyup",
                function () {

                    const value =
                        this.value.toLowerCase();

                    document
                        .querySelectorAll(".post")
                        .forEach(post => {

                            post.style.display =
                                post.innerText
                                    .toLowerCase()
                                    .includes(value)
                                    ? "block"
                                    : "none";
                        });
                }
            );
    }
);