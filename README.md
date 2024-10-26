# Name of the project: 
BPL-DREAM 11


## A brief description:
This project involves building a React-based application where users can select and manage cricket players for a team of maximum 6 members when the credit amount is sufficient. if available money is less than the bidding price, users will not able to purchase players. In addition, selecting same player multiple times and selection of more than 6 players is not allowed. Also, users can remove the players from the selected list if required. 


## Technologies used:
This project was built using the following technologies:

**HTML & CSS**: For structuring and styling the UI elements.

**Tailwind CSS**: Tailwind CSS, a utility-first CSS framework has been used that simplifies web development by providing a set of pre-designed utility classes.

**DaisyUI**: DaisyUI has been used which is a component library built on top of Tailwind CSS, which simplifies and extends the styling process by providing pre-designed UI components. 

**CSS Flexbox/Grid**:It has been For responsive layout and styling of player cards and UI components.

**JSON**:It has been used to store player data in a structured format.

**JavaScript (ES6)**:It has been used For logic and state management in the React application. Arrow functions, spread operators, Template Literals, Destructuring, let and const (Two new keywords for variable declarations) have been used.

**React Hooks**: Such as useState and useEffect for managing state and side effects within components.

**React**: For building the user interface and managing component-based architecture.

**React-Toastify**: all alerts in the interface has been replaced with React-Toastify for better user notifications.


## 3 key features of your project:
Here are three key features of the cricket team selection project:

**1. Player Selection with Coin Limitations:**

**Explanation:** Users can select players to add to their team, but there is a coin-based limitation. Each player has a bidding price, and the user’s coin balance determines whether they can afford the player. When the user clicks the “Choose Player” button on a player card, the system checks if they have enough coins:
If they do, the player is added to the selected team, and the coin balance decreases by the player’s bidding price.
If they don’t, an alert informs them that they don’t have enough coins to make the purchase.

**Purpose:** This feature adds an element of strategy to the application, as users must manage their coins and choose players wisely within their budget.


**2. Dynamic Player List with Toggle View (Available & Selected):**

**Explanation:** The main section of the application provides a toggle between “Available” and “Selected” views. By default, it shows the available players, each with a card displaying details like name, country, role, and bidding price. When users toggle to “Selected,” they can see only the players they’ve chosen, along with the total number of selected players.

**Purpose:** This feature enhances the user experience by providing a clear overview of which players are still available for selection versus which ones have already been added to the team.


**3. Coin Increment with Banner Button:**

**Explanation:** A button in the banner allows users to increment their coins. Every time the user clicks the button, their coin balance increases by a predefined amount. This functionality enables users to “earn” more coins to potentially afford additional players for their team.

**Purpose:** This feature allows users to interactively manage their budget by earning coins over time, adding engagement and flexibility to the player selection process. It’s also a user-friendly way to ensure that they are not permanently limited if they spend all their coins.

These features combine to create an interactive and engaging user experience for building a cricket team, with strategy and budget management integrated into the selection process.


# Live Page Link: 
https://assignment-7-sya.netlify.app/