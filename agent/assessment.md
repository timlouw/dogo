ReactJS Technical Assessment
Dog Breed Viewer
The goal of this challenge is to build a simple single-page application using React that allows users to browse a list of dog breeds and view random images for a selected breed.

Your application must meet the following criteria:
1. Fetch and Display Breed List:
○ When the application first loads, it should fetch a list of all dog breeds from the public API.
○ Display this list of breeds to the user, for example, in a dropdown menu or a scrollable list.
○ The endpoint returning all breeds described below contains sub-breeds for some of the top level breeds. For example the “terrier” breed contains several sub-breeds whereas the “beagle” breed does not. You only need to store and display the parent breeds.
2. Select a Breed and View Images:
○ When a user selects a specific breed from the list, the application must fetch 3 random images of that breed.
○ Display these images clearly on the page.
○ The images may be displayed on a new screen, modal or some other container on the page as long as the design is unobtrusive and allows for easy use and navigation.
3. Add a search/filter input field to easily find a specific breed in the list.
4. Handle API Errors:
○ If an API call fails for any reason, display a user-friendly error message.
5. Dynamic Updates:
○ The images displayed should automatically update whenever the user selects a different breed from the list.
6. Loading States:
○ Display a loading indicator (e.g., text like "Loading...") while the initial breed list is being fetched.
○ Display a separate loading indicator while the images for a selected breed are being fetched.
7. Have a way to favourite/unfavourite images. This can be a simple button icon with a heart on each image.
8. Add a "My Favourites" page to the application that displays all favourited images.


API Endpoints
Please use the free and open Dog CEO API. No API key is required - https://dog.ceo/dog-api/
Investigate the API documentation above to find the relevant endpoints to do the following:
● List all breeds
● Get random images for a selected breed


Technical Specifications
● The application must be built using React (You may use Vite or a similar tool to bootstrap your React app).
● You must use functional components and either React Hooks or Zustand for state management.
● You do not need to use any external UI component libraries (like Material-UI). However any UI Component library of your choosing is acceptable. It is also acceptable to use UI templates provided by these libraries provided they fit the use case and you edit them accordingly.


Evaluation Criteria
We will be evaluating your submission based on the following:
● Functionality: Does the application meet all of the core requirements?
● Code Quality: Is the code clean, well-organized, and easy to read? Are components logically structured?
● React Fundamentals: Is state managed correctly? Are side effects (API calls) handled properly?
● User Experience (UX): Are the loading and error states handled gracefully, providing clear feedback to the user?
