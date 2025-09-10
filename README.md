NewsMag: A React News Application
NewsMag is a clean and modern web application built with React that fetches and displays the latest news headlines from around the world using the NewsAPI. Users can browse top headlines or filter news by specific categories like Technology, Business, Health, and more.

The project is built using Vite for a fast development experience and utilizes React Router for seamless navigation between different news categories.

Features
Live News Data: Fetches up-to-the-minute top headlines from the NewsAPI.

Category Navigation: Easily browse news across multiple popular categories (Technology, Business, Health, Sports, Entertainment).

Dynamic Routing: Uses React Router to create unique URLs for each category, allowing for shareable links.

Responsive Design: A clean, card-based layout built with Bootstrap that works well on all screen sizes.

Loading State: Displays a loading spinner while fetching data to provide a better user experience.

Secure API Key Handling: Uses Vite's environment variables to keep the API key secure and out of the source code.

Technologies Used
Frontend Library: React

Build Tool: Vite

Routing: React Router

Styling: Bootstrap

API: NewsAPI

Getting Started
Follow these instructions to get a copy of the project up and running on your local machine.

Prerequisites
You need to have Node.js (which includes npm) installed on your computer.

Installation & Setup
Clone the repository:

git clone [https://github.com/your-username/your-repo-name.git](https://github.com/your-username/your-repo-name.git)

Navigate to the project directory:

cd your-repo-name

Install the required npm packages:

npm install

Set up your environment variables:

This project requires a personal API key from NewsAPI to function.

a. Get your free API key by registering at newsapi.org.

b. In the root directory of the project, create a new file named .env.

c. Open the .env file and add your API key in the following format:

VITE_API_KEY=YOUR_PERSONAL_API_KEY_HERE

Important: Replace YOUR_PERSONAL_API_KEY_HERE with the actual key you received from NewsAPI. The VITE_ prefix is required by Vite to expose the variable to your frontend code.

Start the development server:

npm run dev

Open the application in your browser:
Open http://localhost:5173 (or the port specified in your terminal) to view the app.

Project Structure
Here is a brief overview of the key components:

main.jsx: The entry point of the application. It wraps the entire app in BrowserRouter to enable routing.

App.jsx: The root component that renders the Navbar and defines the URL routes for the application.

/components: This directory contains the reusable React components.

Navbar.jsx: The navigation bar with links to different news categories.

NewsBoard.jsx: The main component responsible for fetching news data from the API based on the selected category and displaying the list of articles.

NewsItem.jsx: A presentational component that displays a single news article in a card format.