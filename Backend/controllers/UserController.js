/* Handle HTTP request */

const bcrypt = require("bcryptjs");
const User = require("../models/User");

const editableFields = [
	"name",
	"firstName",
	"lastName",
	"email",
	"username",
	"phone",
	"role",
	"permissions",
	"isActive",
];

function getUserData(body) {
	const data = {};
	for (const field of editableFields) {
		if (Object.prototype.hasOwnProperty.call(body, field)) {
			data[field] = body[field];
		}
	}
	return data;
}

function handleError(res, error) {
	if (error.code === 11000) {
		return res.status(409).json({ message: "Email or username already exists" });
	}
	return res.status(500).json({ message: "Unable to process user request" });
}

exports.index = async (req, res) => {
	try {
		const users = await User.find().select("-password");
		return res.status(200).json(users);
	} catch (error) {
		return handleError(res, error);
	}
};

exports.show = async (req, res) => {
	try {
		const user = await User.findById(req.params.id).select("-password");
		if (!user) return res.status(404).json({ message: "User not found" });
		return res.status(200).json(user);
	} catch (error) {
		if (error.name === "CastError") {
			return res.status(400).json({ message: "Invalid user id" });
		}
		return handleError(res, error);
	}
};

exports.store = async (req, res) => {
	try {
		const data = getUserData(req.body);
		if (req.body.password) {
			data.password = await bcrypt.hash(req.body.password, 12);
		}

		const user = await User.create(data);
		return res.status(201).json(await User.findById(user._id).select("-password"));
	} catch (error) {
		if (error.name === "ValidationError") {
			return res.status(400).json({ message: error.message });
		}
		return handleError(res, error);
	}
};

exports.update = async (req, res) => {
	try {
		const user = await User.findById(req.params.id);
		if (!user) return res.status(404).json({ message: "User not found" });

		Object.assign(user, getUserData(req.body));
		if (req.body.password) {
			user.password = await bcrypt.hash(req.body.password, 12);
		}

		await user.save();
		return res.status(200).json(await User.findById(user._id).select("-password"));
	} catch (error) {
		if (error.name === "CastError") {
			return res.status(400).json({ message: "Invalid user id" });
		}
		if (error.name === "ValidationError") {
			return res.status(400).json({ message: error.message });
		}
		return handleError(res, error);
	}
};

exports.destroy = async (req, res) => {
	try {
		const user = await User.findByIdAndDelete(req.params.id);
		if (!user) return res.status(404).json({ message: "User not found" });
		return res.status(200).json({ message: "User deleted successfully" });
	} catch (error) {
		if (error.name === "CastError") {
			return res.status(400).json({ message: "Invalid user id" });
		}
		return handleError(res, error);
	}
};

