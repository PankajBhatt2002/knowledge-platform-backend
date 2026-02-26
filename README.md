# Backend – Knowledge Sharing Platform

 





### Architecture Overview



This backend is built using:

* Node.js
* Express.js
* MySQL
* JWT Authentication
* Bcrypt for password hashing



The backend exposes RESTful APIs for:

* Authentication (Signup/Login)
* Article CRUD operations
* Search and filtering
* AI-assisted features (Improve, Summary, Tag Suggestion)







### Folder Structure



backend/
├── config/
├── controllers/
├── routes/
├── middleware/
├── utils/
├── server.js
└── .env





### Authentication Flow



* User registers with username, email, password
* Password is hashed using bcrypt
* On login, JWT token is generated
* Protected routes use JWT middleware





### Article Features



* Create article (Rich text content)
* Auto-generate summary
* Auto-generate tags (if not provided)
* Edit/Delete (Author-only access)
* Search by title, content, tags, author
* Filter by category





### AI Usage



AI was integrated in the following ways:

* AI Improve Endpoint (/api/ai/improve)
* AI Summary Generation
* AI Tag Suggestions



During development ChatGPT was used to:

* Design API structure
* Improve SQL queries
* Structure middleware
* Debug search filtering logic
* Optimize summary generation
* AI was used to assist in development and debugging.



The AI controller is structured to allow real OpenAI API integration.
Currently using a mock AI response for stable development.



### Setup Instructions



* Clone repository



* Run:

 	npm install



* Create .env file:

 	PORT=5000
	DB\_HOST=localhost
	DB\_USER=root
	DB\_PASSWORD=yourpassword
	DB\_NAME=knowledge\_platform
	JWT\_SECRET=your\_secret\_key



* Create MySQL database:

 	CREATE DATABASE knowledge\_platform;



* Run server:

 	npm run dev

