/**
 * Rule Engine Manager JavaScript
 */

class RuleEngine {
  constructor() {
    this.ruleGroups = ['Customer Rules', 'Product Rules', 'Order Rules'];
    this.conditions = [];
    this.fields = ['customer.age', 'customer.income', 'product.price', 'order.total'];
    this.operators = ['=', '!=', '>', '<', '>=', '<=', 'contains'];
    
    this.init();
  }
  
  init() {
    // Initialize event listeners
    this.initAddGroupListener();
    this.initAddConditionListener();
    this.initSaveRuleListener();
    this.initRunTestListener();
  }
  
  initAddGroupListener() {
    const addGroupBtn = document.querySelector('button.btn-primary');
    if (addGroupBtn && addGroupBtn.textContent.includes('Add Rule Group')) {
      addGroupBtn.addEventListener('click', () => {
        const groupNameInput = document.querySelector('input.form-control[placeholder="New Rule Group Name"]');
        const groupName = groupNameInput.value.trim();
        
        if (groupName) {
          this.ruleGroups.push(groupName);
          this.renderRuleGroups();
          groupNameInput.value = '';
        }
      });
    }
  }
  
  initAddConditionListener() {
    const buttons = document.querySelectorAll('button.btn-primary');
    let addConditionBtn = null;
    for (const btn of buttons) {
      if (btn.textContent.includes('Add Condition')) {
        addConditionBtn = btn;
        break;
      }
    }
    
    if (addConditionBtn) {
      addConditionBtn.addEventListener('click', () => {
        const selects = document.querySelectorAll('select.form-control');
        let fieldSelect = null;
        let operatorSelect = null;
        
        for (const select of selects) {
          const options = select.querySelectorAll('option');
          let isFieldSelect = false;
          for (const option of options) {
            if (option.textContent.includes('Select Field')) {
              fieldSelect = select;
              isFieldSelect = true;
              break;
            } else if (option.textContent.includes('Select Operator')) {
              operatorSelect = select;
              break;
            }
          }
          // If we found the field select, move to next select for operator
          if (isFieldSelect) continue;
        }
        
        const field = fieldSelect ? fieldSelect.value : '';
        const operator = operatorSelect ? operatorSelect.value : '';
        const value = document.querySelector('input.form-control[placeholder="Value"]').value;
        
        if (field && operator && value) {
          const condition = { field, operator, value };
          this.conditions.push(condition);
          this.renderConditions();
        }
      });
    }
  }
  
  initSaveRuleListener() {
    const saveRuleBtn = document.querySelector('button.btn-success');
    if (saveRuleBtn && saveRuleBtn.textContent.includes('Save Rule')) {
      saveRuleBtn.addEventListener('click', () => {
        const ruleName = document.querySelector('input.form-control[placeholder="Rule Name"]').value;
        const ruleDescription = document.querySelector('input.form-control[placeholder="Rule Description"]').value;
        
        if (ruleName && this.conditions.length > 0) {
          const rule = {
            name: ruleName,
            description: ruleDescription,
            conditions: this.conditions
          };
          
          // Save rule to localStorage or backend
          localStorage.setItem(`rule_${Date.now()}`, JSON.stringify(rule));
          
          // Show success message
          alert('Rule saved successfully!');
        }
      });
    }
  }
  
  selectRuleGroup(groupId, event) {
    // Remove active class from all group items
    const groupItems = document.querySelectorAll('.list-group-item');
    groupItems.forEach(item => item.classList.remove('active'));
    
    // Add active class to clicked item
    const clickedItem = event.target;
    clickedItem.classList.add('active');
    
    // Load rules for selected group
    this.loadRulesForGroup(groupId);
  }
  
  loadRulesForGroup(groupId) {
    // In a real application, this would fetch rules from backend
    console.log(`Loading rules for group: ${groupId}`);
  }
  
  initRunTestListener() {
    const buttons = document.querySelectorAll('button.btn-primary');
    let runTestBtn = null;
    for (const btn of buttons) {
      if (btn.textContent.includes('Run Test')) {
        runTestBtn = btn;
        break;
      }
    }
    
    if (runTestBtn) {
      runTestBtn.addEventListener('click', () => {
        const testDataTextarea = document.querySelector('textarea.form-control[placeholder="Test Data JSON"]');
        const testData = JSON.parse(testDataTextarea.value || '{}');
        
        // Run rule evaluation
        const result = this.evaluateConditions(testData);
        
        // Display result
        const resultPre = document.querySelector('pre.bg-light.p-2');
        resultPre.innerHTML = `Result: ${result.matched ? 'Rule matched' : 'Rule not matched'}
Output: ${JSON.stringify(result.output, null, 2)}`;
      });
    }
  }
  
  evaluateConditions(data) {
    let matched = true;
    
    for (const condition of this.conditions) {
      const fieldValue = this.getFieldValue(data, condition.field);
      const conditionValue = condition.value;
      
      switch (condition.operator) {
        case '=':
          matched = fieldValue == conditionValue;
          break;
        case '!=':
          matched = fieldValue != conditionValue;
          break;
        case '>':
          matched = parseFloat(fieldValue) > parseFloat(conditionValue);
          break;
        case '<':
          matched = parseFloat(fieldValue) < parseFloat(conditionValue);
          break;
        case '>=':
          matched = parseFloat(fieldValue) >= parseFloat(conditionValue);
          break;
        case '<=':
          matched = parseFloat(fieldValue) <= parseFloat(conditionValue);
          break;
        case 'contains':
          matched = String(fieldValue).includes(conditionValue);
          break;
        default:
          matched = false;
      }
      
      if (!matched) break;
    }
    
    return {
      matched: matched,
      output: matched ? { discount: 10, message: 'Eligible for discount' } : { message: 'Not eligible' }
    };
  }
  
  getFieldValue(data, fieldPath) {
    const fields = fieldPath.split('.');
    let value = data;
    
    for (const field of fields) {
      value = value[field];
      if (value === undefined) break;
    }
    
    return value;
  }
  
  renderRuleGroups() {
    const listGroup = document.querySelector('.list-group');
    if (listGroup) {
      listGroup.innerHTML = this.ruleGroups.map(group => 
        `<a class="list-group-item list-group-item-action" href="#">${group}</a>`
      ).join('');
    }
  }
  
  renderConditions() {
    const listGroups = document.querySelectorAll('.list-group');
    let conditionListGroup = null;
    
    for (const listGroup of listGroups) {
      const items = listGroup.querySelectorAll('.list-group-item');
      for (const item of items) {
        if (item.textContent.includes('Customer Age > 18') || item.textContent.includes('Order Total >= 1000')) {
          conditionListGroup = listGroup;
          break;
        }
      }
      if (conditionListGroup) break;
    }
    
    if (conditionListGroup) {
      conditionListGroup.innerHTML = this.conditions.map(condition => 
        `<div class="list-group-item">
          ${condition.field} ${condition.operator} ${condition.value}
          <button class="btn btn-danger btn-sm ms-2">Remove</button>
        </div>`
      ).join('');
    }
  }
}

// Initialize Rule Engine when DOM is ready
let ruleEngineInstance;
document.addEventListener('DOMContentLoaded', () => {
  ruleEngineInstance = new RuleEngine();
});

// Global function to select rule group
function selectRuleGroup(groupId) {
  if (ruleEngineInstance) {
    ruleEngineInstance.selectRuleGroup(groupId, event);
  }
}