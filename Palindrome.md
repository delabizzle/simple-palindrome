SPEC: Simple Palindrome Checker Application 
Objective
Build a production-quality application that checks if a provided word is a palindrome. The implementation must be fully functional and include unit and integration tests.

Technology Stack
Frontend
    • Node.js
Backend
    • Node.js
    • Express
Testing
    • React Testing Library
    • Supertest

Functional Requirements
Main Page
The application shall provide a main page containing:
    • Text field
    • Check button
Validation Rules
Text field:
    • Required
Validation Behavior
Only accept alpha characters. Numbers, spaces and special characters are not allowed.
Validation errors must display immediately after submission.
Example messages:
    • “A word is required"
    • "Input is not a valid word"

Main Page Endpoint
Endpoint:
POST /api/isPalindrome
Request:
{
  "word": "racecar"
}
Success Response:
{
  "isPalindrome": true
}
Failure Response:
{
  "isPalindrome": false
}
HTTP Status:
    • 200 on success
    • 400 on failure

Sample Word
Use a seeded test word:
{
  "word": "racecar"
}

API Requirements
POST /api/isPalindrome
Check if the provided word is a spelled the same forward as it is backward. 
Error Handling
All API errors shall return:
{
  "isPalindrome": false,
  "message": "Human readable error"
}
No stack traces may be returned to clients.

User Stories
US-001
As a user, I want to be able to enter a word to determine if it is a palindrome or not.
Acceptance Criteria
    • Word field exists
    • Check button exists

US-002
As a user, I want feedback on weather the word I entered is a palindrome or not.
Acceptance Criteria
    • Response appears

Test Requirements
The implementation is not complete until all tests pass.
Backend Unit Tests
Create tests for:
    • isPalindrome 

API Integration Tests
Test:
Check palindrome
Request:
{
  "word": "racecar"
}
Expected:
    • HTTP 200
    • isPalindrome true
Palindrome Failure
Request:
{
  "word": "notapal"
}
Expected:
    • HTTP 200
    • isPalindrome false
Frontend Tests
Create tests for:
    • Word form rendering
    • Validation messages
    • Invalid input entered
    • Valid palindrome entered
    • Invalid palindrome entered

Definition of Done
The project is complete only when:
    • Application builds successfully
    • Backend tests pass
    • Frontend tests pass
    • README is generated
    • Setup instructions are included

Deliverables
Claude Code must generate:
    1. Frontend application
    2. Backend application
    3. Test suite
    4. README.md
    5. Environment configuration example
    6. Package scripts
Required package scripts:
{
  "dev": "...",
  "build": "...",
  "test": "...",
  "test:unit": "...",
  "test:integration": "...",
  "lint": "..."
}

Completion Verification
Before declaring complete:
    1. Install dependencies.
    2. Run all tests.
    3. Fix all failing tests.
    4. Run build.
    5. Fix build issues.
    6. Re-run tests.
    7. Produce final summary including:
        ◦ Files created
        ◦ Tests executed
        ◦ Test results
        ◦ Build results

