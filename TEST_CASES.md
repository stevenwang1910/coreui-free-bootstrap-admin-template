# Rule Engine Manager Test Cases

## 1. Navigation Test Cases

### Test Case 1.1: Verify Rule Engine Menu Item
- **Description**: Ensure the Rule Engine Manager menu item appears correctly in the sidebar
- **Steps**:
  1. Load the application
  2. Check the sidebar navigation
- **Expected Result**: "Rule Engine Manager" should be displayed with the correct icon and no duplicate text

### Test Case 1.2: Rule Engine Page Access
- **Description**: Verify clicking the menu item opens the correct page
- **Steps**:
  1. Click on "Rule Engine Manager" in the sidebar
- **Expected Result**: Rule Engine page should load with all components displayed

## 2. Rule Groups Test Cases

### Test Case 2.1: Select Rule Group
- **Description**: Ensure selecting a rule group doesn't cause page navigation
- **Steps**:
  1. Click on "Product Rules" in the rule groups list
- **Expected Result**:
  - Product Rules item should become active
  - No page navigation should occur
  - Console should show "Loading rules for group: product-rules"

### Test Case 2.2: Add New Rule Group
- **Description**: Verify adding a new rule group works correctly
- **Steps**:
  1. Enter a name in the "New Rule Group Name" input
  2. Click "Add Rule Group" button
- **Expected Result**:
  - New group should appear in the list
  - Input field should be cleared

## 3. Rule Editor Test Cases

### Test Case 3.1: Create New Rule
- **Description**: Verify creating a new rule with conditions
- **Steps**:
  1. Enter a name in "Rule Name" input
  2. Enter a description in "Rule Description" input
  3. Select "customer.age" from the field dropdown
  4. Select ">" from the operator dropdown
  5. Enter "18" in the value input
  6. Click "Add Condition"
- **Expected Result**:
  - Condition "customer.age > 18" should appear in the conditions list

### Test Case 3.2: Save Rule
- **Description**: Verify saving a rule works correctly
- **Steps**:
  1. Complete steps 3.1 to create a rule
  2. Click "Save Rule" button
- **Expected Result**:
  - Alert should show "Rule saved successfully!"
  - Rule should be stored in localStorage

## 4. Rule Test Cases

### Test Case 4.1: Run Test
- **Description**: Verify running a test on a rule
- **Steps**:
  1. Create a rule as in test case 3.1
  2. Enter JSON test data in the textarea
  3. Click "Run Test" button
- **Expected Result**:
  - Test results should be displayed
  - Console should show the test outcome

## 5. Edge Cases

### Test Case 5.1: Add Condition with Missing Fields
- **Description**: Verify error handling for incomplete conditions
- **Steps**:
  1. Leave field dropdown as "Select Field"
  2. Click "Add Condition"
- **Expected Result**:
  - No new condition should be added
  - No error should be thrown

### Test Case 5.2: Save Rule with Missing Name
- **Description**: Verify error handling for saving incomplete rules
- **Steps**:
  1. Leave "Rule Name" input empty
  2. Add at least one condition
  3. Click "Save Rule"
- **Expected Result**:
  - Rule should not be saved
  - No alert should be shown
