/**
 * 自动完成输入框组件
 * 支持前缀和包含匹配、键盘导航、鼠标选择、禁用状态和基础校验
 */

class Autocomplete {
  constructor(inputId, options = {}) {
    this.input = document.getElementById(inputId);
    this.container = this.input.closest('.autocomplete-wrapper');
    
    // 如果没有下拉列表容器，创建一个
    this.dropdown = this.container.querySelector('.autocomplete-dropdown');
    if (!this.dropdown) {
      this.dropdown = document.createElement('div');
      this.dropdown.className = 'autocomplete-dropdown';
      this.container.appendChild(this.dropdown);
    }
    
    this.data = options.data || [];
    this.highlightClass = options.highlightClass || 'autocomplete-highlight';
    this.currentIndex = -1;

    this.init();
  }

  init() {
    // 事件监听
    this.input.addEventListener('input', () => this.handleInput());
    this.input.addEventListener('keydown', (e) => this.handleKeydown(e));
    this.input.addEventListener('blur', () => setTimeout(() => this.hideDropdown(), 200));
    this.input.addEventListener('focus', () => !this.input.disabled && this.handleInput());
  }

  handleInput() {
    const value = this.input.value.trim();

    if (!value) {
      this.hideDropdown();
      return;
    }

    const matches = this.getMatches(value);
    this.displayResults(matches, value);
  }

  getMatches(value) {
    const lowerValue = value.toLowerCase();
    return this.data.filter(item =>
      item.toLowerCase().startsWith(lowerValue) ||
      item.toLowerCase().includes(lowerValue)
    );
  }

  displayResults(matches, searchValue) {
    this.dropdown.innerHTML = '';

    if (matches.length === 0) {
      const noResultItem = document.createElement('div');
      noResultItem.className = 'autocomplete-item';
      noResultItem.textContent = '无匹配结果';
      noResultItem.style.color = '#6c757d';
      this.dropdown.appendChild(noResultItem);
    } else {
      matches.forEach((item, index) => {
        const itemElement = document.createElement('div');
        itemElement.className = 'autocomplete-item';
        itemElement.innerHTML = this.highlightMatch(item, searchValue);
        itemElement.addEventListener('click', () => this.selectItem(item));
        this.dropdown.appendChild(itemElement);
      });
    }

    this.showDropdown();
    this.currentIndex = -1;
  }

  highlightMatch(text, searchValue) {
    if (!searchValue) return text;

    const regex = new RegExp(`(${searchValue})`, 'gi');
    return text.replace(regex, `<span class="${this.highlightClass}">$1</span>`);
  }

  handleKeydown(e) {
    const items = this.dropdown.querySelectorAll('.autocomplete-item');

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        this.currentIndex = (this.currentIndex + 1) % items.length;
        this.highlightItem();
        break;
      case 'ArrowUp':
        e.preventDefault();
        this.currentIndex = this.currentIndex <= 0 ? items.length - 1 : this.currentIndex - 1;
        this.highlightItem();
        break;
      case 'Enter':
        e.preventDefault();
        if (this.currentIndex >= 0 && this.currentIndex < items.length) {
          const selectedItem = items[this.currentIndex].textContent;
          this.selectItem(selectedItem);
        }
        break;
      case 'Escape':
        this.hideDropdown();
        break;
    }
  }

  highlightItem() {
    const items = this.dropdown.querySelectorAll('.autocomplete-item');
    items.forEach((item, index) => {
      item.classList.toggle('active', index === this.currentIndex);
    });

    if (this.currentIndex >= 0) {
      items[this.currentIndex].scrollIntoView({ block: 'nearest' });
    }
  }

  selectItem(value) {
    this.input.value = value;
    this.hideDropdown();
    this.input.focus();

    // 触发输入事件，以便表单验证等功能正常工作
    this.input.dispatchEvent(new Event('input'));
  }

  showDropdown() {
    this.dropdown.style.display = 'block';
  }

  hideDropdown() {
    this.dropdown.style.display = 'none';
    this.currentIndex = -1;
  }
}

// 初始化示例数据
const countries = [
  'China', 'United States', 'Japan', 'Germany', 'United Kingdom', 'France',
  'India', 'Italy', 'Canada', 'South Korea', 'Russia', 'Brazil', 'Australia',
  'Spain', 'Mexico', 'Indonesia', 'Netherlands', 'Turkey', 'Saudi Arabia',
  'Switzerland', 'Sweden', 'Poland', 'Belgium', 'Thailand', 'Argentina',
  'Norway', 'Austria', 'South Africa', 'Denmark', 'Singapore', 'Israel',
  'Ireland', 'United Arab Emirates', 'Malaysia', 'Philippines', 'Finland',
  'Colombia', 'Chile', 'Pakistan', 'Bangladesh', 'Vietnam', 'Egypt',
  'Nigeria', 'Greece', 'Portugal', 'New Zealand', 'Peru', 'Czech Republic'
];

// 页面加载完成后初始化自动完成组件
document.addEventListener('DOMContentLoaded', () => {
  // 初始化所有自动完成组件
  new Autocomplete('autocomplete-1', { data: countries });
  new Autocomplete('autocomplete-2', { data: countries });
  new Autocomplete('autocomplete-3', { data: countries });
  new Autocomplete('autocomplete-4', { data: countries });
});
