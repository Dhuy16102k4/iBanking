
const userRoutes = require('@routes/user')

function routes(app) {
    
    app.use('/users',  userRoutes)

}

module.exports = routes;