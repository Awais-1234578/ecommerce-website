const adminMiddleware = (req, res, next) => {
	
	try {
		console.log("here is the request");
		
		if (!req.user) {
			return res.status(401).json({ message: "Unauthorized" });
		}

		
		if (req.user.role !== "admin") {
			return res.status(403).json({ message: "Forbidden: Admins only" });
		}

		next();
	} catch (error) {
		return res.status(500).json({
			message: "Server error",
			error: error.message,
		});
	}
};

module.exports = adminMiddleware;