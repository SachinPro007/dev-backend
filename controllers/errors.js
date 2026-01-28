const pageNotFound = (req, res, next) => {
  res.status(404).json({message: "go to /api/todos route for items data"})
}

module.exports = pageNotFound