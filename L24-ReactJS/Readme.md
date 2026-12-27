Todo Application that uses mongodb with mongoose
- CRUD operations
    - api end points
        /add-todo: Add todo with name, description, status, priority(GET)
        /update-todo: via _id we can update todo (POST request)
        /delete-todo: _id we can delete that from mongodb (GET)
        /increase-priority: _id use it to increase priority (GET)
            First todo  cannot increase its priority
        /decrease-priority: _id use it to decrease priority (GET)
            Last todo cannot decrease its priority
        /login: To login user via username and passowrd (POST)
            Use passportjs with local strategy to login
        /signup: To signup user via username and password (POST)

Schemas that we will use to create models
    1. UserSchema
        username, password
    2. TodoSchema
        user_id(Foreign key for UserSchema)
        name, description, status, priority are the fields

Use expressJS with JS only code
use MVC 
for passport create a separte folder that stores Strategies
Create a backend folder to this app
No need to create frontend
use express-session
