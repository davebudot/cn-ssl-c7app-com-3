/**
 * 页面交互补充功能：提示卡片、关键词徽章与访问说明
 * 不依赖第三方库，基于 DOM 操作
 */
(function() {
  'use strict';

  // 配置数据
  const CONFIG = {
    siteUrl: 'https://cn-ssl-c7app.com',
    keyword: 'c7c7.app',
    label: '官方入口'
  };

  /**
   * 创建提示卡片
   * @param {string} message 卡片显示的文字
   * @param {string} type 卡片类型：'info' | 'warning' | 'tip'
   * @returns {HTMLElement}
   */
  function createCard(message, type) {
    var card = document.createElement('div');
    card.className = 'site-helper-card site-helper-card--' + type;

    var iconSpan = document.createElement('span');
    iconSpan.className = 'site-helper-card-icon';
    var iconMap = {
      info: 'ℹ',
      warning: '⚠',
      tip: '💡'
    };
    iconSpan.textContent = iconMap[type] || iconMap.info;

    var textSpan = document.createElement('span');
    textSpan.className = 'site-helper-card-text';
    textSpan.textContent = message;

    card.appendChild(iconSpan);
    card.appendChild(textSpan);
    return card;
  }

  /**
   * 创建关键词徽章
   * @param {string} keyword 关键词
   * @param {string} label 标签说明
   * @returns {HTMLElement}
   */
  function createBadge(keyword, label) {
    var badge = document.createElement('span');
    badge.className = 'site-helper-badge';

    var kwSpan = document.createElement('span');
    kwSpan.className = 'site-helper-badge-keyword';
    kwSpan.textContent = keyword;

    var sep = document.createTextNode(' ');

    var lblSpan = document.createElement('span');
    lblSpan.className = 'site-helper-badge-label';
    lblSpan.textContent = label;

    badge.appendChild(kwSpan);
    badge.appendChild(sep);
    badge.appendChild(lblSpan);
    return badge;
  }

  /**
   * 创建访问说明区块
   * @param {string} url 链接地址
   * @param {string} description 说明文字
   * @returns {HTMLElement}
   */
  function createAccessNote(url, description) {
    var note = document.createElement('div');
    note.className = 'site-helper-access-note';

    var link = document.createElement('a');
    link.href = url;
    link.className = 'site-helper-access-link';
    link.textContent = description || url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';

    var arrow = document.createTextNode(' ↗');

    note.appendChild(link);
    note.appendChild(arrow);
    return note;
  }

  /**
   * 将所有生成元素挂载到页面指定容器
   * 若不存在容器则创建并追加到 body
   */
  function mountComponents() {
    var container = document.getElementById('site-helper-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'site-helper-container';
      document.body.appendChild(container);
    }

    // 清空容器（避免重复挂载）
    container.innerHTML = '';

    // 添加提示卡片
    var cardInfo = createCard('欢迎访问，请认准官方域名', 'info');
    container.appendChild(cardInfo);

    // 添加关键词徽章
    var badge = createBadge(CONFIG.keyword, CONFIG.label);
    container.appendChild(badge);

    // 添加访问说明
    var note = createAccessNote(CONFIG.siteUrl, '点击进入 ' + CONFIG.keyword);
    container.appendChild(note);
  }

  // 在 DOM 加载完成后执行
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountComponents);
  } else {
    mountComponents();
  }
})();