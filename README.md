## Travlr Getaways – Full Stack Application
Architecture

This full stack project demonstrates two different frontend development approaches: a traditional server-rendered Express application and a modern Angular single-page application (SPA). The customer-facing portion of the application uses Express with Handlebars templates to render HTML on the server before sending it to the browser. In contrast, the administrative interface is built as an Angular SPA that runs entirely on the client side. The SPA uses standalone components, client-side routing, and reusable services to dynamically update content without reloading the page. While the Express HTML approach is simpler and effective for static or lightly interactive content, the SPA provides a more responsive and dynamic user experience, particularly for CRUD-based administrative tasks.

The backend uses Node.js with Express to expose RESTful API endpoints under /api. MongoDB was selected as the database because it is a NoSQL, document-based database that aligns naturally with JavaScript object structures. Since both the frontend and backend use JavaScript, MongoDB’s JSON-like document format simplifies data modeling and reduces impedance mismatch. Its schema flexibility also allows for easier iteration and modification of trip data structures during development.

Functionality

JSON (JavaScript Object Notation) is a lightweight data-interchange format that represents structured data as key-value pairs. While JSON resembles JavaScript object syntax, it is purely a data format and does not include functions or executable code. In this project, JSON serves as the bridge between the frontend and backend. The Angular SPA sends HTTP requests and receives JSON responses from the Express API. The backend retrieves or modifies data in MongoDB and returns JSON objects, which Angular then binds to the UI components for display.

Throughout development, several refactoring improvements enhanced functionality and efficiency. For example, trip-related API calls were consolidated into a reusable service layer rather than being written directly inside components. Reusable UI components, such as the trip card component, reduced duplicated markup and improved maintainability. Additionally, implementing a JWT interceptor allowed authentication headers to be attached automatically to protected requests, eliminating repetitive logic. These improvements increased modularity, readability, and scalability while making the interface more responsive and easier to manage.

Testing

Testing involved validating both API endpoints and frontend integration. Endpoints such as GET /api/trips, POST /api/trips, PUT /api/trips/:tripCode, and DELETE /api/trips/:tripCode were tested using Postman and browser developer tools. HTTP methods were verified to ensure correct behavior:

GET retrieves data

POST creates new records

PUT updates existing records

DELETE removes records

Each endpoint was validated by checking HTTP status codes (200, 201, 204, 401, 404) and confirming changes directly in MongoDB.

Security added additional testing complexity. JWT authentication was implemented to protect certain endpoints. This required validating Authorization headers, confirming token verification on the server, and troubleshooting 401 Unauthorized errors when headers were missing or invalid. CORS configuration was also reviewed to ensure cross-origin requests between the Angular development server (localhost:4200) and Express API (localhost:3000) functioned properly. These layers reinforced the importance of verifying both functionality and security in a full stack application.

Reflection

This course significantly strengthened my full stack development skills and helped me move closer to my professional goal of working in software development. I developed a deeper understanding of REST architecture, client-server communication, database modeling, authentication with JWT, and debugging integration issues across multiple layers of an application. I gained practical experience with Angular standalone components, Express routing, MongoDB with Mongoose, and API security implementation.

Beyond technical skills, this project improved my ability to troubleshoot systematically using developer tools, interpret HTTP status codes, and refactor code for scalability and reuse. Building both a server-rendered application and a modern SPA provided valuable perspective on architectural trade-offs. Overall, this experience has made me a stronger, more marketable candidate by demonstrating hands-on experience with full stack development, API design, authentication, and modern frontend frameworks.
