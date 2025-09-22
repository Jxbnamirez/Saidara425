const members = [
  { name: 'Jxbper Saidara', link: 'https://www.facebook.com/jxbperi' },
  { name: 'Maxsy Saidara', link: 'https://www.facebook.com/maxsy.deathl' },
  { name: 'Sunny Saidara', link: 'https://www.facebook.com/sunny.bagey' },
  { name: 'Bangguy Saidara', link: 'https://www.facebook.com/bang.guy.504726' },
  { name: 'Zemon Saidara', link: 'https://www.facebook.com/zemon.namirez' },
  { name: 'Tea Saidara', link: 'https://www.facebook.com/TaeExzenfire' },
  { name: 'Ethan Saidara', link: 'https://www.facebook.com/ethan.tidpik' },
];

const memberList = document.getElementById('memberList');
const searchInput = document.getElementById('searchInput');

function renderMembers(list) {
  memberList.innerHTML = '';
  list.forEach(m => {
    const li = document.createElement('li');
    li.className = 'member-item';
    li.innerHTML = `
      <div class="member-info">
        <span class="member-name">${m.name}</span>
        <a href="${m.link}" target="_blank" class="member-link">${m.link}</a>
      </div>
      <div class="member-icon">
        <a href="${m.link}" target="_blank">
          <img src="assets/facebook.svg" alt="Facebook">
        </a>
      </div>
    `;
    memberList.appendChild(li);
  });
}

renderMembers(members);

searchInput.addEventListener('input', () => {
  const keyword = searchInput.value.toLowerCase();
  const filtered = members.filter(m => m.name.toLowerCase().includes(keyword));
  renderMembers(filtered);
});
