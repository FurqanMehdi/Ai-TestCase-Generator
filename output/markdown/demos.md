# Functional

| Test Case ID | Module | Scenario | Preconditions | Steps | Expected Result | Priority |
|--------------|---------|-----------|-----------------|--------|------------------|----------|
| TC01         | Search  | Find a lead by name | Enter "Faisal" in search field | Click on the search button | Lead found with Faisal → Alina is displayed | High   |
| TC02         | Forms   | Submit new lead form | Fill out all required fields and submit | Form submission successful, lead added to database | Medium  |

# Validation

| Test Case ID | Field | Validation | Steps | Expected Result | Priority |
|--------------|--------|-------------|-------|------------------|----------|
| TC03         | Parent Name | Not empty | Enter a name in the parent field | Error message appears for blank field | High   |
| TC04         | Student Name | Not empty | Enter a name in the student field | Error message appears for blank field | High   |

# UI

| Test Case ID | Component | Scenario | Expected Result | Priority |
|--------------|------------|----------|------------------|----------|
| TC05         | Dropdown 1 | Select an option from dropdown | Option selected successfully, leads list updates accordingly | Medium  |
| TC06         | New Lead Card | Click on the card for a new lead | Details of the new lead are displayed | High   |

# Boundary

| Test Case ID | Field | Boundary | Steps | Expected Result |
|--------------|--------|----------|-------|------------------|
| TC07         | Parent Name | Empty string | Enter an empty string in parent field | Error message appears for blank field | High  |
| TC08         | Student Name | Empty string | Enter an empty string in student field | Error message appears for blank field | High   |

# Security

| Test Case ID | Scenario | Steps | Expected Result | Severity |
|--------------|-----------|-------|------------------|----------|
| TC09         | Unauthorized access | Attempt to access a protected page without login | Redirect to login page with error message | Medium  |

# Accessibility

| Test Case ID | Component | Scenario | Expected Result | WCAG |
|--------------|------------|----------|------------------|------|
| TC10         | Dropdown 2 | Click on the dropdown | Dropdown list is accessible and navigable using keyboard | AA    |
| TC11         | Search Field | Enter text in search field | Text input area has proper focus indicator and reads aloud correctly | AAA   |

```markdown
# Functional

| Test Case ID | Module | Scenario | Preconditions | Steps | Expected Result | Priority |
|--------------|---------|-----------|-----------------|--------|------------------|----------|
| TC01         | Search  | Find a lead by name | Enter "Faisal" in search field | Click on the search button | Lead found with Faisal → Alina is displayed | High   |
| TC02         | Forms   | Submit new lead form | Fill out all required fields and submit | Form submission successful, lead added to database | Medium  |

# Validation

| Test Case ID | Field | Validation | Steps | Expected Result | Priority |
|--------------|--------|-------------|-------|------------------|----------|
| TC03         | Parent Name | Not empty | Enter a name in the parent field | Error message appears for blank field | High   |
| TC04         | Student Name | Not empty | Enter a name in the student field | Error message appears for blank field | High   |

# UI

| Test Case ID | Component | Scenario | Expected Result | Priority |
|--------------|------------|----------|------------------|----------|
| TC05         | Dropdown 1 | Select an option from dropdown | Option selected successfully, leads list updates accordingly | Medium  |
| TC06         | New Lead Card | Click on the card for a new lead | Details of the new lead are displayed | High   |

# Boundary

| Test Case ID | Field | Boundary | Steps | Expected Result |
|--------------|--------|----------|-------|------------------|
| TC07         | Parent Name | Empty string | Enter an empty string in parent field | Error message appears for blank field | High  |
| TC08         | Student Name | Empty string | Enter an empty string in student field | Error message appears for blank field | High   |

# Security

| Test Case ID | Scenario | Steps | Expected Result | Severity |
|--------------|-----------|-------|------------------|----------|
| TC09         | Unauthorized access | Attempt to access a protected page without login | Redirect to login page with error message | Medium  |

# Accessibility

| Test Case ID | Component | Scenario | Expected Result | WCAG |
|--------------|------------|----------|------------------|------|
| TC10         | Dropdown 2 | Click on the dropdown | Dropdown list is accessible and navigable using keyboard | AA    |
| TC11         | Search Field | Enter text in search field | Text input area has proper focus indicator and reads aloud correctly | AAA   |
```