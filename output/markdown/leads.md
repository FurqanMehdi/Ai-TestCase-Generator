# Functional

| Test Case ID | Module | Scenario | Preconditions | Steps | Expected Result | Priority |
|--------------|--------|----------|----------------|-------|-----------------|-----------|
| TC01         | Search | Successful Search | User navigates to leads page and enters a search term. | 1. Click on the search icon.
2. Enter "John Doe" in the search field.
3. Click on the search button.
4. Verify that only records containing "John Doe" are displayed. | Records containing "John Doe" are displayed. | High |
| TC02         | Forms   | Add New Lead Form Validation | User navigates to leads page and clicks on 'New Lead' button. | 1. Click on the 'Add New Lead' button.
2. Fill out all mandatory fields (e.g., Name, Email, Phone).
3. Select a dropdown option for Subject.
4. Save the lead. | The form is saved successfully without any validation errors. | Medium |

# Validation

| Test Case ID | Field | Validation | Steps | Expected Result | Priority |
|--------------|-------|-------------|------|-----------------|-----------|
| TC03         | Email  | Valid Email   | User navigates to leads page and enters a valid email in the 'Email' field. | The form is saved successfully without any validation errors. | High |
| TC04         | Phone  | Valid Phone   | User navigates to leads page and enters a valid phone number in the 'Phone' field. | The form is saved successfully without any validation errors. | Medium |

# UI

| Test Case ID | Component | Scenario | Expected Result | Priority |
|--------------|-----------|----------|-----------------|-----------|
| TC05         | Dropdown 1 | Select Option | User navigates to leads page and selects an option from the dropdown menu. | The selected option is displayed in a label or tooltip. | High |

# Boundary

| Test Case ID | Field | Boundary | Steps | Expected Result | Priority |
|--------------|-------|----------|------|-----------------|-----------|
| TC06         | Age    | Max Value  | User navigates to leads page and enters the maximum allowed age value in the 'Age' field. | The form is saved successfully without any validation errors. | High |

# Security

| Test Case ID | Scenario | Steps | Expected Result | Severity |
|--------------|----------|------|-----------------|-----------|
| TC07         | Login    | User logs in with valid credentials | Successfully logged in and redirected to leads page | Medium |

# Accessibility

| Test Case ID | Component | Scenario | Expected Result | WCAG |
|--------------|-----------|---------|------------------|------|
| TC08         | Dropdown 1 | Click on option | Option is highlighted and accessible via keyboard navigation | AA |
| TC09         | Search    | Enter text | Text input field receives focus and can be navigated to using a screen reader | AAA |