Bonus Points (Optional)
If you have extra time and want to showcase more of your skills, consider adding one or more of the following features:
● Rate Limits: Handle rate limiting errors appropriately with the relevant retry logic.
● Cache: Make use of a local cache mechanism of your choice to store appropriate responses from the API.
● Unit Testing: Write a simple unit test for one of your components or a utility function. (Using a library like Jest/React Testing Library is recommended).
● User Auth: Create a log in screen and use the free API documented here https://dummyjson.com/docs/auth to authenticate a user when they sign into your app and display their details somewhere on the screen. Ensure you follow best practices for storing their credentials and handling expired tokens.


Optional Backend Challenge (Node.js or Python)
For candidates who wish to showcase their full-stack capabilities, this optional challenge extends the project with a simple Node.js backend to manage "favourite" images.
Backend Requirements (Node.js/Python)
1. Create a Server: Set up a simple backend server using Node.js + Express/NestJS OR Flask/FastAPI/Django.
2. Implement API Endpoints: Create the following endpoints to manage a list of favourite dog images:
○ GET /api/favourites: Returns a list of all favourited image URLs.
○ POST /api/favourites: Adds a new image URL to the favourites list. The request body should be { "imageUrl": "..." }.
○ DELETE /api/favourites: Removes an image URL from the favourites list. The request body should be { "imageUrl": "..." }.
Data Persistence: For this exercise, you may but do not need to set up a database. You can persist the data by simply reading from and writing to a local favourites.json fi le on the server. Alternatively you may make use of a SQLite or similar local database feature.
Frontend Requirements (React)
1. "Favourite" Functionality: Add a "Favourite" button (e.g., a star icon) to each dog image displayed. Clicking this button should call your POST /api/favourites endpoint.
2. Display Favourites: Add a "My Favourites" section or page to the application. This section should fetch the list of favourite images from your GET /api/favourites endpoint and display them.
3. "Un-Favourite" Functionality: In the "My Favourites" view, allow a user to remove an image, which should call your DELETE /api/favourites endpoint.
Submission
The repository should include a README.md fi le with clear instructions on how to install dependencies and run the application locally.
