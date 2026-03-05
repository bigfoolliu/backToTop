(function() {
  // 创建按钮容器
  const button = document.createElement('div');
  button.id = 'back-to-top-button';

  // 使用 Shadow DOM 封装样式
  const shadow = button.attachShadow({ mode: 'open' });

  // 按钮样式
  const style = document.createElement('style');
  style.textContent = `
    .back-to-top-btn {
      position: fixed;
      right: 20px;
      bottom: 20px;
      width: 48px;
      height: 48px;
      background-color: rgba(0, 0, 0, 0.6);
      border-radius: 8px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background-color 0.3s, opacity 0.3s;
      z-index: 999999;
      border: none;
      outline: none;
    }

    .back-to-top-btn:hover {
      background-color: rgba(0, 0, 0, 0.8);
    }

    .back-to-top-btn svg {
      width: 24px;
      height: 24px;
      fill: white;
    }
  `;

  // 按钮 HTML
  const buttonHtml = `
    <button class="back-to-top-btn" title="回到顶部">
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z"/>
      </svg>
    </button>
  `;

  // 组装
  shadow.appendChild(style);
  shadow.innerHTML += buttonHtml;

  // 添加到页面
  document.body.appendChild(button);

  // 点击事件 - 平滑滚动到顶部
  const btn = shadow.querySelector('.back-to-top-btn');
  btn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
})();
