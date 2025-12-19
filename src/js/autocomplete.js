class Autocomplete {
  constructor(element, options = {}) {
    this.element = element;
    this.options = Object.assign({
      data: [],
      delay: 100,
      minLength: 1,
      matchMode: 'contains', // 'contains' or 'prefix'
      placeholder: '输入内容搜索...',
      noResultsText: '无匹配结果'
    }, options);
    
    this.isOpen = false;
    this.highlightedIndex = -1;
    this.timer = null;
    
    this.init();
  }
  
  init() {
    // 设置输入框属性
    this.element.setAttribute('autocomplete', 'off');
    if (this.element.getAttribute('placeholder') === null) {
      this.element.setAttribute('placeholder', this.options.placeholder);
    }
    
    // 创建下拉列表容器
    this.dropdown = document.createElement('div');
    this.dropdown.className = 'autocomplete-dropdown dropdown-menu show position-absolute w-100';
    this.dropdown.style.top = '100%';
    this.dropdown.style.left = '0';
    this.dropdown.style.zIndex = '1000';
    this.dropdown.style.maxHeight = '200px';
    this.dropdown.style.overflowY = 'auto';
    
    // 将下拉列表添加到父容器
    this.element.style.position = 'relative';
    this.element.parentNode.style.position = 'relative';
    this.element.parentNode.appendChild(this.dropdown);
    
    // 绑定事件
    this.bindEvents();
  }
  
  bindEvents() {
    // 输入事件
    this.element.addEventListener('input', (e) => this.handleInput(e));
    
    // 键盘事件
    this.element.addEventListener('keydown', (e) => this.handleKeydown(e));
    
    // 点击外部关闭下拉
    document.addEventListener('click', (e) => {
      if (!this.element.contains(e.target) && !this.dropdown.contains(e.target)) {
        this.hideDropdown();
      }
    });
  }
  
  handleInput(e) {
    const value = e.target.value.trim();
    
    // 清除之前的定时器
    if (this.timer) {
      clearTimeout(this.timer);
    }
    
    // 设置新的定时器
    this.timer = setTimeout(() => {
      if (value.length >= this.options.minLength) {
        this.search(value);
      } else {
        this.hideDropdown();
      }
    }, this.options.delay);
  }
  
  handleKeydown(e) {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        this.highlightNext();
        break;
      case 'ArrowUp':
        e.preventDefault();
        this.highlightPrev();
        break;
      case 'Enter':
        e.preventDefault();
        if (this.highlightedIndex >= 0) {
          this.selectHighlighted();
        }
        break;
      case 'Escape':
        this.hideDropdown();
        break;
    }
  }
  
  search(query) {
    const results = this.options.data.filter(item => {
      const text = typeof item === 'string' ? item : item.text;
      if (this.options.matchMode === 'prefix') {
        return text.toLowerCase().startsWith(query.toLowerCase());
      } else {
        return text.toLowerCase().includes(query.toLowerCase());
      }
    });
    
    this.showResults(results, query);
  }
  
  showResults(results, query) {
    this.dropdown.innerHTML = '';
    
    if (results.length === 0) {
      const item = document.createElement('div');
      item.className = 'dropdown-item disabled';
      item.textContent = this.options.noResultsText;
      this.dropdown.appendChild(item);
    } else {
      results.forEach((item, index) => {
        const text = typeof item === 'string' ? item : item.text;
        const dropdownItem = document.createElement('div');
        dropdownItem.className = 'dropdown-item';
        dropdownItem.innerHTML = this.highlightMatch(text, query);
        dropdownItem.addEventListener('click', () => this.selectItem(item));
        this.dropdown.appendChild(dropdownItem);
      });
    }
    
    this.highlightedIndex = -1;
    this.showDropdown();
  }
  
  highlightMatch(text, query) {
    const regex = new RegExp(`(${query})`, 'gi');
    return text.replace(regex, '<strong>$1</strong>');
  }
  
  highlightNext() {
    const items = this.dropdown.querySelectorAll('.dropdown-item:not(.disabled)');
    if (items.length === 0) return;
    
    this.highlightedIndex++;
    if (this.highlightedIndex >= items.length) {
      this.highlightedIndex = 0;
    }
    
    this.updateHighlight();
  }
  
  highlightPrev() {
    const items = this.dropdown.querySelectorAll('.dropdown-item:not(.disabled)');
    if (items.length === 0) return;
    
    this.highlightedIndex--;
    if (this.highlightedIndex < 0) {
      this.highlightedIndex = items.length - 1;
    }
    
    this.updateHighlight();
  }
  
  updateHighlight() {
    const items = this.dropdown.querySelectorAll('.dropdown-item:not(.disabled)');
    items.forEach((item, index) => {
      if (index === this.highlightedIndex) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
  }
  
  selectHighlighted() {
    const items = this.dropdown.querySelectorAll('.dropdown-item:not(.disabled)');
    if (items.length > 0 && this.highlightedIndex >= 0) {
      const itemData = this.options.data[this.highlightedIndex];
      this.selectItem(itemData);
    }
  }
  
  selectItem(item) {
    const text = typeof item === 'string' ? item : item.text;
    this.element.value = text;
    this.hideDropdown();
    
    // 触发 change 事件
    this.element.dispatchEvent(new Event('change'));
  }
  
  showDropdown() {
    this.dropdown.style.display = 'block';
    this.isOpen = true;
  }
  
  hideDropdown() {
    this.dropdown.style.display = 'none';
    this.isOpen = false;
    this.highlightedIndex = -1;
  }
  
  disable() {
    this.element.disabled = true;
    this.hideDropdown();
  }
  
  enable() {
    this.element.disabled = false;
  }
}

// 初始化自动完成组件
function initAutocomplete() {
  const autocompleteElements = document.querySelectorAll('[data-autocomplete]');
  
  autocompleteElements.forEach(element => {
    // 示例数据 - 可以根据需要修改
    const sampleData = [
      '北京', '上海', '广州', '深圳', '成都', '杭州', '武汉', '西安',
      '南京', '重庆', '天津', '苏州', '长沙', '东莞', '佛山', '宁波',
      '青岛', '沈阳', '合肥', '昆明', '大连', '厦门', '济南', '福州',
      '温州', '哈尔滨', '石家庄', '南宁', '长春', '泉州', '贵阳', '南昌',
      '金华', '常州', '珠海', '惠州', '嘉兴', '南通', '中山', '台州'
    ];
    
    new Autocomplete(element, {
      data: sampleData,
      matchMode: 'contains',
      minLength: 1
    });
  });
}

// 确保 DOM 加载完成后初始化
document.addEventListener('DOMContentLoaded', initAutocomplete);
