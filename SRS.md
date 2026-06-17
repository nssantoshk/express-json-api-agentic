Software Requirements Specification (SRS)
Express + TypeScript JSON File-Based CRUD API
Document Control
Project Name	express-json-api
Version	1.0
Prepared For	Developer/Learner (Local API + Bruno Testing)
Prepared By	M365 Copilot (generated from user requirements)
Date	28-Apr-2026
Technology Stack	Node.js, Express, TypeScript, File-based JSON persistence (db.json)
1. Introduction
1.1 Purpose
This SRS specifies requirements for a backend REST API built using Node.js and Express with TypeScript. The API stores and retrieves data from a local JSON file (db.json) and supports full CRUD operations for a single entity (Person) with fields id, name, age, and city.
1.2 Scope
The system is intended for learning, rapid prototyping, and local integration testing using tools such as Bruno. It exposes RESTful endpoints for CRUD operations and persists data to a file-based store. This version does not include authentication/authorization and is not designed for high-concurrency production use.
1.3 Definitions, Acronyms, Abbreviations
Term	Meaning
API	Application Programming Interface
CRUD	Create, Read, Update, Delete
REST	Representational State Transfer
JSON	JavaScript Object Notation
ESM	ECMAScript Modules ("type": "module")
NFR	Non-Functional Requirement
1.4 References
•	Express documentation: https://expressjs.com/
•	Node.js File System (fs) documentation: https://nodejs.org/api/fs.html
1.5 Overview
This document outlines the overall description of the product, functional and non-functional requirements, API interface specifications, constraints, risks, and acceptance criteria.
2. Overall Description
2.1 Product Perspective
The application is a standalone backend service. It reads from and writes to a JSON file (db.json) as its persistence layer and exposes REST endpoints that can be consumed by API clients (Bruno/Postman) and optionally a frontend application.
2.2 Product Functions (High-Level)
•	Retrieve all people records
•	Retrieve a single person by id
•	Create a new person record with an auto-generated unique id
•	Update an existing person record (full update using PUT)
•	Partially update a person record (PATCH)
•	Delete a person record by id
•	Return consistent error responses with appropriate HTTP status codes
•	Persist all modifications to db.json so that data survives server restarts
2.3 User Classes and Characteristics
User Class	Description
Developer / Learner	Runs the API locally, tests endpoints with Bruno, and reviews TypeScript code for learning.
Frontend Developer (Optional)	Consumes the API from a UI application (e.g., Vite-based frontend).
Trainer (Optional)	Uses this project as a teaching/demo artifact for REST, Express, and file-based persistence.
2.4 Operating Environment
•	Operating Systems: Windows, macOS, Linux
•	Runtime: Node.js (LTS recommended)
•	Language: TypeScript
•	Framework: Express
•	Tools: VS Code, Bruno (or Postman) for testing
2.5 Constraints
•	Data persistence must be implemented using a local JSON file named db.json.
•	The API must support CRUD operations for Person entity.
•	TypeScript must be used for development and type safety.
•	The project shall be runnable locally using npm scripts (e.g., npm run dev).
2.6 Assumptions and Dependencies
•	db.json exists at the project root and is readable/writable by the Node.js process.
•	JSON file structure uses a root object with a people array.
•	Typical usage is single-user/local; high-concurrency writes are outside current scope.
3. Specific Requirements
3.1 Data Model Requirements
3.1.1 Entity: Person
Field	Type	Required	Description
id	number	Yes	Unique identifier; auto-generated for new records.
name	string	Yes	Person name.
age	number	Yes	Person age (integer recommended).
city	string	Yes	City name.
3.1.2 Persistence Format
The db.json file shall store data in the following structure:
{
  "people": [
    { "id": 1, "name": "Jojo", "age": 23, "city": "Delhi" }
  ]
}
3.2 Functional Requirements
FR-1: Retrieve All People
The system shall return all stored people records.
Attribute	Details
Endpoint	/people
Method	GET
Request Body	None
Success Response	200 OK; returns an array of Person objects
Failure Responses	500 Internal Server Error (unexpected)
Example Response:
[
  { "id": 1, "name": "Jojo", "age": 23, "city": "Delhi" }
]
FR-2: Retrieve Person by ID
The system shall return a single person identified by id.
Attribute	Details
Endpoint	/people/{id}
Method	GET
Request Body	None
Success Response	200 OK; returns the matching Person object
Failure Responses	404 Not Found if id does not exist; 500 on unexpected errors
Example Response:
{ "id": 1, "name": "Jojo", "age": 23, "city": "Delhi" }
FR-3: Create New Person
The system shall create a new person record and assign a unique id.
Attribute	Details
Endpoint	/people
Method	POST
Request Body	{ name: string, age: number, city: string }
Success Response	201 Created; returns created Person including id
Failure Responses	400 Bad Request if validation fails; 500 on unexpected errors
Example Request:
{ "name": "Asha", "age": 28, "city": "Pune" }
Example Response:
{ "id": 2, "name": "Asha", "age": 28, "city": "Pune" }
FR-4: Full Update (Replace) Person
The system shall replace an existing person record completely.
Attribute	Details
Endpoint	/people/{id}
Method	PUT
Request Body	{ name: string, age: number, city: string }
Success Response	200 OK; returns updated Person
Failure Responses	404 Not Found if id does not exist; 400 if validation fails; 500 on unexpected errors
FR-5: Partial Update Person
The system shall update only provided fields of a person record.
Attribute	Details
Endpoint	/people/{id}
Method	PATCH
Request Body	Any subset of { name?: string, age?: number, city?: string }
Success Response	200 OK; returns updated Person
Failure Responses	404 Not Found if id does not exist; 400 if validation fails; 500 on unexpected errors
Example Request:
{ "city": "Mumbai" }
FR-6: Delete Person
The system shall delete an existing person record identified by id.
Attribute	Details
Endpoint	/people/{id}
Method	DELETE
Request Body	None
Success Response	200 OK; returns confirmation and deleted record
Failure Responses	404 Not Found if id does not exist; 500 on unexpected errors
Example Response:
{
  "message": "Deleted",
  "deleted": { "id": 1, "name": "Jojo", "age": 23, "city": "Delhi" }
}
FR-7: Health Check
The system shall provide an endpoint to verify the API is running.
Attribute	Details
Endpoint	/
Method	GET
Request Body	None
Success Response	200 OK; returns a plain text or JSON message
Failure Responses	500 on unexpected errors
3.3 Validation Rules
•	On POST and PUT, name, age, and city are mandatory and must be of correct types.
•	On PATCH, only the provided fields are validated; absent fields are not changed.
•	If validation fails, the API returns 400 Bad Request with a message describing the issue.
•	If a resource id is not found, the API returns 404 Not Found.
3.4 Error Handling Requirements
•	Error responses shall be JSON with at least a message field.
•	Standard HTTP status codes shall be used: 200, 201, 400, 404, 500.
•	Unhandled exceptions shall return 500 Internal Server Error.
3.5 Non-Functional Requirements
NFR ID	Requirement
NFR-1	Performance: Respond within <300ms for small datasets (<=1000 records) on a typical developer machine.
NFR-2	Reliability: Data changes must persist to db.json and remain after server restart.
NFR-3	Maintainability: Code should be modular (routes, types, file-db helpers) and follow TypeScript strict mode.
NFR-4	Usability (Developer): API must be runnable via npm run dev and testable via Bruno.
NFR-5	Portability: Must run on major OS platforms where Node.js is supported.
NFR-6	Security (Limited Scope): No authentication required in current version; CORS can be enabled for local testing.
4. External Interface Requirements
4.1 API Interface
The API shall be accessible over HTTP and exchange data in JSON format.
Item	Details
Base URL	http://localhost:3000
Content-Type	application/json
Character Encoding	UTF-8
Endpoint summary:
Method	Endpoint	Description
GET	/	Health check
GET	/people	Retrieve all people
GET	/people/{id}	Retrieve person by id
POST	/people	Create new person
PUT	/people/{id}	Full update person
PATCH	/people/{id}	Partial update person
DELETE	/people/{id}	Delete person
4.2 File Interface
•	db.json is stored at project root.
•	The Node.js process must have permissions to read and write db.json.
•	If db.json is missing or contains invalid JSON, the API may fail unless additional safeguards are implemented.
5. Constraints, Risks, and Mitigations
5.1 Constraints
•	Persistence is file-based only (no external DB in current scope).
•	Single-entity model (Person) as per current requirement.
5.2 Risks
•	Concurrency risk: Simultaneous write operations can overwrite changes (race conditions).
•	Data corruption risk: Manual edits or partial writes can result in invalid JSON.
5.3 Mitigations (Future)
•	Implement a simple write queue/lock to serialize writes.
•	Add robust validation and JSON parse error recovery.
•	Migrate persistence to SQLite/PostgreSQL for production-grade usage.
6. Future Enhancements (Optional)
•	Add schema validation using Zod/Joi.
•	Add pagination, filtering, sorting, and searching for GET /people.
•	Add structured logging (morgan/winston).
•	Add OpenAPI/Swagger documentation.
•	Add authentication (JWT) and authorization roles.
•	Add automated tests (Jest/Vitest + Supertest).
•	Build a Vite-based frontend UI to consume the API.
7. Acceptance Criteria
1.	API starts successfully using npm run dev.
2.	db.json contains initial Person object and follows required structure.
3.	GET /people returns all records.
4.	GET /people/{id} returns matching record or 404 if not found.
5.	POST /people creates a new record with auto-generated id and persists to db.json.
6.	PUT /people/{id} replaces an existing record and persists changes.
7.	PATCH /people/{id} updates only provided fields and persists changes.
8.	DELETE /people/{id} removes the record and persists changes.
9.	All endpoints return appropriate HTTP status codes and JSON error messages.
10.	CRUD operations were validated using Bruno.
