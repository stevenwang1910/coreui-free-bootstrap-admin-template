# Rule Engine Manager Detailed Test Cases

## 测试环境
- URL: http://localhost:3000/rule-engine.html
- 浏览器: Chrome/Firefox/Edge
- 确保浏览器控制台已打开（F12）

## 1. 规则测试功能详细测试案例

### 测试案例 1: 基本规则测试（年龄大于18）
**描述**: 测试简单的数值比较规则
**步骤**:
1. 进入规则引擎页面
2. 在"Rule Name"输入框中输入"Adult Discount"
3. 在"Rule Description"输入框中输入"Customer age > 18"
4. 从字段下拉框中选择"customer.age"
5. 从操作符下拉框中选择">"
6. 在值输入框中输入"18"
7. 点击"Add Condition"按钮
8. 在测试数据文本框中输入:
```json
{"customer": {"age": 20}}
```
9. 点击"Run Test"按钮
**预期结果**:
- 条件列表中显示"customer.age > 18"
- 测试结果显示"Result: Rule matched"
- 输出显示:"{\"discount\": 10, \"message\": \"Eligible for discount\"}"
- 控制台无错误

### 测试案例 2: 规则不匹配测试
**描述**: 测试规则不匹配的情况
**步骤**:
1. 使用测试案例1的规则
2. 在测试数据文本框中输入:
```json
{"customer": {"age": 16}}
```
3. 点击"Run Test"按钮
**预期结果**:
- 测试结果显示"Result: Rule not matched"
- 输出显示:"{\"message\": \"Not eligible\"}"

### 测试案例 3: 字符串包含测试
**描述**: 测试contains操作符
**步骤**:
1. 创建新规则
2. 选择字段"customer.email"
3. 选择操作符"contains"
4. 输入值"@example.com"
5. 测试数据:
```json
{"customer": {"email": "user@example.com"}}
```
**预期结果**: 规则匹配

### 测试案例 4: 多条件测试
**描述**: 测试多个条件的组合
**步骤**:
1. 创建规则
2. 添加第一个条件: customer.age >= 18
3. 添加第二个条件: customer.country contains "US"
4. 测试数据:
```json
{"customer": {"age": 25, "country": "USA"}}
```
**预期结果**: 规则匹配

### 测试案例 5: 空测试数据
**描述**: 测试空数据情况
**步骤**:
1. 使用测试案例1的规则
2. 清空测试数据文本框
3. 点击"Run Test"
**预期结果**: 规则不匹配（无数据）

## 2. 常见问题排查

### 问题1: Run Test按钮无响应
**排查步骤**:
1. 检查控制台是否有JavaScript错误
2. 确保已添加至少一个条件
3. 确保测试数据是有效的JSON格式
4. 检查按钮是否正确绑定了事件（控制台输入: `document.querySelector('button:contains("Run Test")')`）

### 问题2: 测试结果显示错误
**排查步骤**:
1. 检查测试数据JSON格式是否正确
2. 检查条件中的字段路径是否匹配测试数据
3. 检查操作符是否正确选择
4. 检查值输入是否合理（数字/字符串类型匹配）

### 问题3: 条件不显示
**排查步骤**:
1. 检查控制台是否有错误
2. 确保字段和操作符都已选择
3. 检查值输入框不为空

## 3. 自测清单
- [ ] 能够添加新规则
- [ ] 能够添加条件
- [ ] 能够保存规则
- [ ] 能够运行测试
- [ ] 测试结果正确显示
- [ ] 控制台无错误
- [ ] 规则组选择正常
