  // جلب المستخدمين وملء الـ <select>
  async function fillUsers() {
    try {
      const response = await fetch('https://dummyjson.com/users?limit=208');
      const data = await response.json();

      const select = document.getElementById('userId');
      select.innerHTML = '<option value="">Select user</option>'; // إعادة تعيين الخيار الافتراضي

      data.users.forEach(user => {
        select.innerHTML += `<option value="${user.id}">${user.firstName}  ${user.lastName}</option>`;
      });
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  }

  window.onload = fillUsers;

  document.getElementById('addPostForm').addEventListener('submit', e => {
    e.preventDefault();

    const title = document.getElementById('title').value;
    const body = document.getElementById('body').value;
    const userId = document.getElementById('userId').value;

    console.log('Selected userId:', userId); 

    fetch('https://dummyjson.com/posts/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, body, userId, likes: 0, tags: [] })
    })
    .then(res => res.json())
    .then(response => {
      console.log('Post added:', response);
      window.location.href = 'posts.html';
    })
    .catch(error => {
      console.error('Error adding post:', error);
    });
  });