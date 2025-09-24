export let log = (req, _res, next) => {
    console.log(`${req.method}-${req.path}`);
    next();
}
export let globalErr = (error, _req, res, _next) => {
    res.status(error.status || 500).json({ msg: error.message })
}

