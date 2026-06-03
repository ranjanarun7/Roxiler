const prisma = require("../config/prisma");
const bcrypt = require("bcrypt");

const {
    normalizeString,
    validateAddress,
    validateEmail,
    validateName,
    validatePassword,
    validateRole
} = require("../utils/validation");

const allowedUserSortFields = new Set(["name", "email", "address", "role", "createdAt"]);
const allowedStoreSortFields = new Set(["name", "email", "address", "rating"]);

const toAverageRating = (ratings) => {
    if (!ratings.length) {
        return 0;
    }

    const total = ratings.reduce((sum, rating) => sum + rating.rating, 0);
    return Number((total / ratings.length).toFixed(1));
};

const compareValues = (left, right, order) => {
    const leftValue = typeof left === "number" ? left : String(left ?? "").toLowerCase();
    const rightValue = typeof right === "number" ? right : String(right ?? "").toLowerCase();

    if (leftValue === rightValue) {
        return 0;
    }

    const direction = order === "desc" ? -1 : 1;
    return leftValue < rightValue ? -direction : direction;
};

const sortByField = (items, sortBy, order) =>
    [...items].sort((left, right) => compareValues(left[sortBy], right[sortBy], order));

const validateCommonFields = ({ name, email, address }) => {
    if (!validateName(name)) {
        return "Name must be 20-60 characters";
    }

    if (!validateEmail(email)) {
        return "Invalid email address";
    }

    if (!validateAddress(address)) {
        return "Address too long";
    }

    return null;
};

exports.dashboard = async (req, res) => {
    try {
        const [totalUsers, totalStores, totalRatings] = await Promise.all([
            prisma.user.count(),
            prisma.store.count(),
            prisma.rating.count()
        ]);

        return res.status(200).json({
            totalUsers,
            totalStores,
            totalRatings
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

exports.addUser = async (req, res) => {
    try {
        const name = normalizeString(req.body.name);
        const email = normalizeString(req.body.email).toLowerCase();
        const address = normalizeString(req.body.address);
        const password = req.body.password;
        const role = req.body.role;

        const validationError = validateCommonFields({ name, email, address });
        if (validationError) {
            return res.status(400).json({ message: validationError });
        }

        if (!validatePassword(password)) {
            return res.status(400).json({ message: "Password invalid" });
        }

        if (!validateRole(role)) {
            return res.status(400).json({ message: "Invalid role" });
        }

        const existingUser = await prisma.user.findUnique({
            where: { email }
        });

        if (existingUser) {
            return res.status(400).json({ message: "Email already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: {
                name,
                email,
                address: address || null,
                password: hashedPassword,
                role
            }
        });

        return res.status(201).json({
            id: user.id,
            name: user.name,
            email: user.email,
            address: user.address,
            role: user.role,
            createdAt: user.createdAt
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

exports.addStore = async (req, res) => {
    try {
        const name = normalizeString(req.body.name);
        const email = normalizeString(req.body.email).toLowerCase();
        const address = normalizeString(req.body.address);
        const ownerId = Number(req.body.ownerId);

        const validationError = validateCommonFields({ name, email, address });
        if (validationError) {
            return res.status(400).json({ message: validationError });
        }

        if (!ownerId) {
            return res.status(400).json({ message: "Owner is required" });
        }

        const owner = await prisma.user.findUnique({
            where: { id: ownerId }
        });

        if (!owner || owner.role !== "STORE_OWNER") {
            return res.status(400).json({ message: "Invalid Store Owner" });
        }

        const [existingStore, duplicateEmail] = await Promise.all([
            prisma.store.findUnique({ where: { ownerId } }),
            prisma.store.findUnique({ where: { email } })
        ]);

        if (existingStore) {
            return res.status(400).json({ message: "Store owner already has a store" });
        }

        if (duplicateEmail) {
            return res.status(400).json({ message: "Store email already exists" });
        }

        const store = await prisma.store.create({
            data: {
                name,
                email,
                address: address || null,
                ownerId
            }
        });

        return res.status(201).json(store);
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

exports.getUsers = async (req, res) => {
    try {
        const search = normalizeString(req.query.search);
        const role = req.query.role;
        const sortBy = allowedUserSortFields.has(req.query.sortBy) ? req.query.sortBy : "name";
        const order = req.query.order === "desc" ? "desc" : "asc";

        const users = await prisma.user.findMany({
            where: {
                AND: [
                    search
                        ? {
                              OR: [
                                  {
                                      name: {
                                          contains: search,
                                          mode: "insensitive"
                                      }
                                  },
                                  {
                                      email: {
                                          contains: search,
                                          mode: "insensitive"
                                      }
                                  },
                                  {
                                      address: {
                                          contains: search,
                                          mode: "insensitive"
                                      }
                                  }
                              ]
                          }
                        : {},
                    role && validateRole(role) ? { role } : {}
                ]
            },
            orderBy: [{ [sortBy]: order }, { id: "asc" }]
        });

        return res.status(200).json(users);
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

exports.getStores = async (req, res) => {
    try {
        const search = normalizeString(req.query.search);
        const sortBy = allowedStoreSortFields.has(req.query.sortBy) ? req.query.sortBy : "name";
        const order = req.query.order === "desc" ? "desc" : "asc";

        const stores = await prisma.store.findMany({
            where: search
                ? {
                      OR: [
                          {
                              name: {
                                  contains: search,
                                  mode: "insensitive"
                              }
                          },
                          {
                              address: {
                                  contains: search,
                                  mode: "insensitive"
                              }
                          }
                      ]
                  }
                : undefined,
            include: {
                ratings: true
            }
        });

        const result = stores.map((store) => ({
            id: store.id,
            name: store.name,
            email: store.email,
            address: store.address,
            rating: toAverageRating(store.ratings)
        }));

        return res.status(200).json(sortByField(result, sortBy, order));
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

exports.getUserDetails = async (req, res) => {
    try {
        const id = Number(req.params.id);

        const user = await prisma.user.findUnique({
            where: { id },
            include: {
                store: {
                    include: {
                        ratings: true
                    }
                }
            }
        });

        if (!user) {
            return res.status(404).json({
                message: "User Not Found"
            });
        }

        const storeName = user.store ? user.store.name : null;
        const averageRating = user.store ? toAverageRating(user.store.ratings) : null;

        return res.status(200).json({
            id: user.id,
            name: user.name,
            email: user.email,
            address: user.address,
            role: user.role,
            averageRating,
            storeName
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};