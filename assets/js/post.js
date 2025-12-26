const params = new URLSearchParams(window.location.search);
const id = params.get('id');

if (!id) {
  document.getElementById('postDetails').innerHTML = 'Post ID not specified.';
} else {
  fetch(`https://dummyjson.com/posts/${id}`)
    .then(res => res.json())
    .then(post => {
      console.log('GET post:', post);
      fetch('https://dummyjson.com/users?limit=208')
        .then(res => res.json())
        .then(usersData => {
          const user = usersData.users.find(u => u.id == post.userId);
          const userName = user ? user.firstName +" "+  user.lastName : 'Unknown';

          fetch(`https://dummyjson.com/posts/${id}/comments`)
            .then(res => res.json())
            .then(commentsData => {
              const comments = commentsData.comments;
              let commentsHTML = '';
              comments.forEach(c => {
                commentsHTML += `<p> ${c.body}</p>`;
              });

              document.getElementById('postDetails').innerHTML = `
                <h2>${post.title}</h2>
                <p>${post.body}</p>
                <p><strong>Likes:</strong> ${post.reactions.likes}</p>
                <p><strong>Tags:</strong> ${post.tags.join(', ')}</p>
                <p><strong>userName:</strong> ${userName}</p>
                <h3>Comments:</h3>
                ${commentsHTML}
                <button onclick="window.location.href='edit-post.html?id=${post.id}'" class="editBtn">Edit Post</button>
                <button id="deleteBtn" class="deleteBtn">Delete Post</button>
              `;

              document.getElementById('deleteBtn').addEventListener('click', () => {
                fetch(`https://dummyjson.com/posts/${post.id}`, { method: 'DELETE' })
                  .then(res => res.json())
                  .then(response => {
                    console.log('DELETE response:', response);
                    window.location.href = 'posts.html';
                  });
              });
            });
        });
    });
}