# Tv Trivia App

## UserStories

###    As a user, 
- ✅I want an account so I track my score over time.
- ✅  As a dev, I want to be able to manage accounts to ensure data accuracy.
-  ✅ As a user, I want to be able to select a category for question themes.
-   ✅As a player I want to be able to choose difficulty to play at prefered level.
-  ✅ As an admin, I want to be able to create new questions and answers, including genre/category.
-  ? As a user, I would like to see questions that show a movie clip and guess that movie.
-   As a player, I would like to see question timed, to keep gameplay moving.
-   As a user, I would like to be able to spectate.
-   As a user, I would like a see a leaderboard to compare how I did to others.
-   As a player, I would like to see a dynamic point system (maybe wager points).
-   As a user, I want to use the platform to learn about new movies and bookmark them.
-   As a user, I want to see what categories I've already done or questions I've gotten wrong.
-   As a guest, I want to be able to use the website without an account.
-   As a user, I want to unlock (badges) achievments as I use over time.
-   As a user, I would like to be able to compete with friends (multiplayer trivia).
-   As a user, I want to see what category I am best/worst in my profile so I can improve.
-   As a user, I want to see what questions I got wrong and what the right answer were.
-   As a user, I want to invite my friends to get rewards in the game.
-   As a admin, I want to randomize question order for repeatability, and avoid duplicate questions.

### Types

- User
- Admin
- Guest

### User Route
-post create a user account
-post login user
-get profile informations/stats
-put update user profile(pw,username,img)
- delete user(both admin and user)



### Admin Route
- get all users
- post create new category

middleware to chk data accuracy


### Question
get :question(s) by category 
delete:question route admin middleware
PUT/patch edit question route admin middleware
post: question collection and will hit admin middleware


### Game Route
- post create a new game
- put update/end game
- ?put check question speed
- get current/past game info
- get top scores
- delete route for game

### practice server
### dependenies
- express
- mongoose
- dot env
- nodemon
- cors(to connect front to back)

### middleware
- global err handling
- logging middleware
- parsing middleware

### env variable
- port
- mongoURI

### collections/schemas
- questions
- users
- game

## How to start
- npm init -y



