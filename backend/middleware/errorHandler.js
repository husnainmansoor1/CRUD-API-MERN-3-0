
const errorHandler = (err,req,res,next)=>{
	console.error('error: ', err.stack||err.message)
	res.status(err.statusCode||500).json({
		message:err.message||'Internal server Error',
	})
}

module.exports = errorHandler