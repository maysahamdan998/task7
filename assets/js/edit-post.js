const params = new URLSearchParams(window.location.search);
const id = params.get('id');

if (!id) {
  document.body.innerHTML = 'Post ID not specified.';
} else {
  fetch(`https://dummyjson.com/posts/${id}`)
    .then(res => res.json())
    .then(post => {
      document.getElementById('title').value = post.title;
      document.getElementById('body').value = post.body;
    });
}

document.getElementById('editPostForm').addEventListener('submit', e => {
  e.preventDefault();
  const newTitle = document.getElementById('title').value;
  const newBody = document.getElementById('body').value;

  fetch(`https://dummyjson.com/posts/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: newTitle, body: newBody })
  })
  .then(res => res.json())
  .then(response => {
    console.log('PUT response:', response);
    window.location.href = `post.html?id=${id}`;
  });
});