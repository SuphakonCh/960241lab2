async function search(query = "") {
    return new Promise((resolve, reject) => {
        fetch('https://jsonplaceholder.typicode.com/posts')
            .then((response) => response.json())
            .then((data) => {
                if (query.trim() !== "") {
                    const q = query.trim().toLowerCase();
                    const filtered = data.filter(post =>
                        post.title.toLowerCase().includes(q) ||
                        post.body.toLowerCase().includes(q) ||
                        post.id.toString() === q
                    );
                    resolve(filtered);
                } else {
                    resolve(data);
                }
            })
            .catch((error) => {
                console.error("Error searching posts:", error);
                reject(error);
            });
    });
}

async function renderPosts(query = "") {
    const container = document.querySelectorAll("div[data-container='posts']")[0];
    container.innerHTML = "";

    try {
        const data_posts = await search(query);

        data_posts.forEach(element => {
            const posts = document.querySelectorAll("div[data-items='posts']")[0].cloneNode(true);
            posts.style.display = "";
            posts.setAttribute("data-id", element.id);

            posts.querySelectorAll("div[data-item='userId']")[0].innerHTML = element.userId;
            posts.querySelectorAll("div[data-item='id']")[0].innerHTML = element.id;
            posts.querySelectorAll("div[data-item='title']")[0].innerHTML = element.title;
            posts.querySelectorAll("div[data-item='body']")[0].innerHTML = element.body;

            const updateBtn = posts.querySelectorAll("[data-item='update-btn']")[0];
            if (updateBtn) {
                updateBtn.onclick = () => openUpdateModal(element);
            }

            const deleteBtn = posts.querySelectorAll("[data-item='delete-btn']")[0];
            if (deleteBtn) {
                deleteBtn.onclick = () => deletePost(element.id);
            }

            container.append(posts);
        });
    } catch (err) {
        console.error("Failed to render posts:", err);
    }
}

function handleSearch() {
    const searchInput = document.getElementById("searchInput");
    renderPosts(searchInput.value);
}

async function handleAddPost() {
    const title = document.getElementById("addTitle").value;
    const body = document.getElementById("addBody").value;
    const userId = parseInt(document.getElementById("addUserId").value);

    if (!title || !body) {
        alert("Please fill in title and body.");
        return;
    }

    try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            body: JSON.stringify({ title, body, userId }),
            headers: { 'Content-type': 'application/json; charset=UTF-8' }
        });
        const newPost = await res.json();
        console.log("POST Success:", newPost);

        const modalEl = document.getElementById('addPostModal');
        const modal = bootstrap.Modal.getInstance(modalEl);
        modal.hide();

        document.getElementById("addPostForm").reset();

        alert(`Post created successfully! (Assigned ID: ${newPost.id})`);
        
        prependPostToUI({ id: newPost.id || Math.floor(Math.random() * 1000) + 101, title, body, userId });
    } catch (error) {
        console.error("Error adding post:", error);
    }
}

function prependPostToUI(element) {
    const container = document.querySelectorAll("div[data-container='posts']")[0];
    const posts = document.querySelectorAll("div[data-items='posts']")[0].cloneNode(true);
    posts.style.display = "";
    posts.setAttribute("data-id", element.id);

    posts.querySelectorAll("div[data-item='userId']")[0].innerHTML = element.userId;
    posts.querySelectorAll("div[data-item='id']")[0].innerHTML = element.id;
    posts.querySelectorAll("div[data-item='title']")[0].innerHTML = element.title;
    posts.querySelectorAll("div[data-item='body']")[0].innerHTML = element.body;

    const updateBtn = posts.querySelectorAll("[data-item='update-btn']")[0];
    if (updateBtn) updateBtn.onclick = () => openUpdateModal(element);

    const deleteBtn = posts.querySelectorAll("[data-item='delete-btn']")[0];
    if (deleteBtn) deleteBtn.onclick = () => deletePost(element.id);

    container.prepend(posts);
}

function openUpdateModal(post) {
    document.getElementById("updateId").value = post.id;
    document.getElementById("updateTitle").value = post.title;
    document.getElementById("updateBody").value = post.body;
    document.getElementById("updateUserId").value = post.userId;

    const updateModal = new bootstrap.Modal(document.getElementById('updatePostModal'));
    updateModal.show();
}

async function handleUpdatePost() {
    const id = document.getElementById("updateId").value;
    const title = document.getElementById("updateTitle").value;
    const body = document.getElementById("updateBody").value;
    const userId = parseInt(document.getElementById("updateUserId").value);

    try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
            method: 'PUT',
            body: JSON.stringify({ id, title, body, userId }),
            headers: { 'Content-type': 'application/json; charset=UTF-8' }
        });
        const updatedData = await res.json();
        console.log("PUT Success:", updatedData);

        const modalEl = document.getElementById('updatePostModal');
        const modal = bootstrap.Modal.getInstance(modalEl);
        modal.hide();

        alert(`Post ${id} updated successfully!`);

        const rows = document.querySelectorAll("div[data-container='posts'] > div");
        rows.forEach(row => {
            if (row.getAttribute("data-id") == id) {
                row.querySelectorAll("div[data-item='title']")[0].innerHTML = title;
                row.querySelectorAll("div[data-item='body']")[0].innerHTML = body;
                row.querySelectorAll("div[data-item='userId']")[0].innerHTML = userId;
            }
        });
    } catch (error) {
        console.error("Error updating post:", error);
    }
}

async function deletePost(id) {
    if (!confirm(`Are you sure you want to delete post ${id}?`)) return;

    try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
            method: 'DELETE'
        });
        console.log(`DELETE status for post ${id}:`, res.status);

        const rows = document.querySelectorAll("div[data-container='posts'] > div");
        rows.forEach(row => {
            if (row.getAttribute("data-id") == id) {
                row.remove();
            }
        });
        alert(`Post ${id} deleted successfully!`);
    } catch (error) {
        console.error("Error deleting post:", error);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    renderPosts();

    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
        searchInput.addEventListener("keypress", (e) => {
            if (e.key === "Enter") {
                handleSearch();
            }
        });
    }
});