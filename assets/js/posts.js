const container = document.getElementById('postsContainer');

fetch('https://dummyjson.com/posts')
  .then(res => res.json())
  .then(data => {
    console.log('GET https://dummyjson.com/posts:', data);
    const posts = data.posts;
    fetch('https://dummyjson.com/users?limit=208')
      .then(res => res.json())
      .then(usersData => {
        const users = usersData.users;
        posts.forEach(post => {
          const user = users.find(u => u.id == post.userId);
          const userName = user ? user.firstName +" "+  user.lastName : 'Unknown';
          const excerpt = post.body.length > 100 ? post.body.substring(0, 100) + '...' : post.body;

          const card = document.createElement('div');
          card.className = 'card';
          card.innerHTML = `
            <h3>${post.title}</h3>
            <p>${excerpt}</p>
            <p><strong>Likes:</strong> ${post.reactions.likes}</p>
            <p><strong>userName:</strong> ${userName}</p>
            <button class="view-details" onclick="window.location.href='post.html?id=${post.id}'">View Details</button>
          `;
          container.appendChild(card);
        });
      });
  });