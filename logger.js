const logger = (req, res, next) =>{
    console.log(req.method, req.originalUrl)
    next()
    //next allows code to run through this piece of middleware, we must use this keyword when defining our own middleware
}

module.exports = logger