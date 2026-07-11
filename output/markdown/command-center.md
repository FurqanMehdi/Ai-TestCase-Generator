# Functional

| Test Case ID | Module | Scenario | Preconditions | Steps | Expected Result | Priority |
|--------------|--------|----------|----------------|-------|-----------------|-----------|
| TC01         | Command Center | Verify New Lead Button Click | User is logged in and on the command-center page | 1. Click on "New Lead" button<br>2. Check if a new lead form appears | Form appears with all required fields populated correctly | High |
| TC02         | Command Center | Verify Search Functionality | User has entered search criteria (e.g., leads, parents, phone) and clicked the search button | 1. Enter search criteria in the search field<br>2. Click on "Search" button<br>3. Check if relevant results are displayed | Relevant results are displayed as expected | Medium |

# Validation

| Test Case ID | Field | Validation | Steps | Expected Result | Priority |
|--------------|-------|------------|------|-----------------|-----------|
| TC03         | Search Leads, Parents, Phone | Validate search functionality with valid input | 1. Enter "New Lead" in the search field<br>2. Click on "Search" button<br>3. Check if only leads containing "New Lead" are displayed | Only relevant results are shown | High |
| TC04         | Search Leads, Parents, Phone | Validate search functionality with invalid input (e.g., special characters) | 1. Enter a string with special characters in the search field<br>2. Click on "Search" button<br>3. Check if no results are displayed or an error message is shown | No results are displayed and appropriate error message appears | High |

# UI

| Test Case ID | Component | Scenario | Expected Result | Priority |
|--------------|-----------|----------|-----------------|-----------|
| TC05         | New Lead Form | Verify all required fields are present | All required fields (e.g., name, email) are present and labeled correctly | Medium |

# Boundary

| Test Case ID | Field | Boundary | Steps | Expected Result |
|--------------|--------|----------|------|------------------|
| TC06         | New Lead Form - Name | Max length of 50 characters | Enter a string with more than 50 characters in the "Name" field<br>Check if input is truncated to fit within the boundary | Input is truncated and shows an error message indicating the maximum character limit | High |

# Security

| Test Case ID | Scenario | Steps | Expected Result | Severity |
|--------------|----------|------|-----------------|-----------|
| TC07         | Unauthorized Access | Attempt to access command-center page without logging in | Redirect to login page or display an error message indicating unauthorized access | Medium |

# Accessibility

| Test Case ID | Component | Scenario | Expected Result | WCAG |
|--------------|-----------|----------|------------------|------|
| TC08         | New Lead Form - Name Input Field | Ensure keyboard focus is correctly placed on the input field when navigating with a screen reader | Focus indicator appears and keyboard navigation works as expected | AA |

Note: The above test cases are generated based on the detected features in the Tuition Highway CRM application.