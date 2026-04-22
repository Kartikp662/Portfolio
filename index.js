// what is this file for?
// this file is the entry point for the application. It is responsible for starting the server and connecting to the database.

// project structure:
// - index.js (this file)
// - config/
// - controllers/
// - models/
// - routes/
// - utils/ 

// react vite project structure:
// - src/
//   - main.jsx (this file) 
//   - App.jsx
//   - index.css


// node js package installation cmds:
// npm install express mongoose cors dotenv 








//  node project setup instructions:
// npm init -y
// npm install express mongoose cors dotenv 
// to run the server, use the command: npm start    
// to run the client, use the command: npm run dev  
// to run both the server and client, use the command: npm run dev:server and npm run dev:client in separate terminals  



// react project setup instructions:
// npm init -y
// npm install express mongoose cors dotenv

// react vite project setup instructions:
// npm create vite@latest my-app --template react
// cd my-app
// npm install
// npm run dev

// to run the server, use the command: npm start

// to run the client, use the command: npm run dev  

// to run both the server and client, use the command: npm run dev:server and npm run dev:client in separate terminals

// to build the client, use the command: npm run build

// update react vite project structure:
// - src/
//   - main.jsx (this file)
//   - App.jsx
//   - index.css
//   - components/
//   - pages/
//   - services/
//   - utils/


// react -> colletion of components
// vite -> build tool that bundles and serves the application   

// components -> reusable pieces of UI that can be used across the application
// pages -> components that represent a specific page in the application
// services -> functions that handle API calls and business logic
// utils -> helper functions that can be used across the application
// represent a part of the user interface and can be reused across the application. They can be as simple as a button or as complex as a form. Pages are components that represent a specific page in the application, such as a home page or a profile page. Services are functions that handle API calls and business logic, such as fetching data from an API or handling user authentication. Utils are helper functions that can be used across the application, such as formatting dates or validating input.
// 


// components benefit 
// reusability, 
// maintainability, 
// separation of concerns, 
// and improved readability. 
// By breaking down the user interface into smaller, 
// reusable components, 
// developers can create a more modular and scalable application. 
// This also allows for easier maintenance and updates, 
// as changes can be made to individual components without affecting the entire application. 
// Additionally, using components can improve readability by making the code more organized and easier to understand.
// easy to understand.
// easy to maintain.
// easy to test.
// easy to reuse.
// easy to debug.
// easy to scale.
// easy to collaborate with other developers.

// component name must start with a capital letter,
// and the file name should match the component name. 
// For example, if you have a component called "Button", 
// the file name should be "Button.jsx". 
// This is a convention in React that helps to distinguish components from regular JavaScript functions and makes it easier to identify and organize components in the project structure.
// component must return ui 
// allow other files to use this component by exporting it.
// rfce -> react functional component export

// navbar.jsx
// herosection.jsx
// footer.jsx


// flow of the application:
// 1. User visits the website and sees the home page.
// 2. User clicks on a link to navigate to a different page.
// 3. The application uses React Router to handle the navigation and render the appropriate component for the new page.
// 4. The new page may make API calls to fetch data from the server and display it to the user.
// 5. The user can interact with the page, such as filling out a form or clicking a button, which may trigger additional API calls or updates to the UI.    


// main.jsx ->app.jsx -> components/pages/services/utils -> api calls and business logic -> database interactions

// jsx -> javascript + html
// react -> library for building user interfaces
// vite -> build tool that bundles and serves the application   

// app.jsx -> main component that renders the entire application
// components -> reusable pieces of UI that can be used across the application
// pages -> components that represent a specific page in the application
// services -> functions that handle API calls and business logic
// utils -> helper functions that can be used across the application

// app.jsx (parent component) 
// -> navbar.jsx, herosection.jsx, footer.jsx (child components)

// props behave like objects
// take products as an example,
// title, description, price, imageUrl, etc. can be passed as props to a ProductCard component.
// <ProductCard title="Product 1" description="This is product 1" price="$10" imageUrl="https://example.com/product1.jpg" />