// 移动端菜单切换
const toggle = document.querySelector('.nav-toggle');
const list = document.querySelector('.nav-list');
if (toggle && list) {
  toggle.addEventListener('click', () => {
    const open = list.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  // 点击链接后收起菜单
  list.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
      list.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    })
  );
}

// 自动年份
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
