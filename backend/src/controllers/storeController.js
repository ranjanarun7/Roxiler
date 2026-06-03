const prisma =
require("../config/prisma");

const { normalizeString } = require("../utils/validation");

const formatRating = (ratings) => {
    if (!ratings.length) {
        return 0;
    }

    const total = ratings.reduce((sum, rating) => sum + rating.rating, 0);
    return Number((total / ratings.length).toFixed(1));
};

const compareValues = (left, right, order) => {
    const leftValue = typeof left === "number" ? left : String(left ?? "").toLowerCase();
    const rightValue = typeof right === "number" ? right : String(right ?? "").toLowerCase();

    if (leftValue < rightValue) {
        return order === "desc" ? 1 : -1;
    }

    if (leftValue > rightValue) {
        return order === "desc" ? -1 : 1;
    }

    return 0;
};

async function listStores(req,res) {
    try {
        const userId = req.user.id;
        const search = normalizeString(req.query.search);
        const sortBy = ["name", "address", "overallRating", "userRating"].includes(req.query.sortBy)
            ? req.query.sortBy
            : "name";
        const order = req.query.order === "desc" ? "desc" : "asc";

        const stores = await prisma.store.findMany({
            where: search
                ? {
                    OR: [
                        { name: { contains: search, mode: "insensitive" } },
                        { address: { contains: search, mode: "insensitive" } }
                    ]
                }
                : undefined,
            include: {
                ratings: true
            }
        });

        const result = stores.map(store => {
            const overallRating = formatRating(store.ratings);
            const myRating = store.ratings.find(r => r.userId === userId);

            return {
                id: store.id,
                name: store.name,
                address: store.address,
                overallRating,
                userRating: myRating ? myRating.rating : null
            };
        });

        result.sort((left, right) => compareValues(left[sortBy], right[sortBy], order));

        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

exports.getAllStores =
async (req,res) => listStores(req,res);

exports.searchStores =
async (req,res) => listStores(req,res);

exports.submitRating =
async (req,res) => {

    try {

        const userId = req.user.id;
        const storeId = Number(req.body.storeId);
        const rating = Number(req.body.rating);

        if(!Number.isInteger(rating) || rating < 1 || rating > 5){

            return res.status(400).json({
                message:
                "Rating must be between 1 and 5"
            });

        }

        const exists =
        await prisma.rating.findUnique({

            where:{

                userId_storeId:{

                    userId,

                    storeId

                }

            }

        });

        if(exists){

            return res.status(400).json({

                message:
                "Rating already submitted"

            });

        }

        const newRating =
        await prisma.rating.create({

            data:{

                userId,

                storeId,

                rating

            }

        });

        res.status(201).json(
            newRating
        );

    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};

exports.updateRating =
async (req,res) => {

    try {

        const userId = req.user.id;
        const storeId = Number(req.params.storeId);
        const rating = Number(req.body.rating);

        if(!Number.isInteger(rating) || rating < 1 || rating > 5){

            return res.status(400).json({
                message:
                "Rating must be between 1 and 5"
            });

        }

        const existing =
        await prisma.rating.findUnique({

            where:{

                userId_storeId:{

                    userId,

                    storeId

                }

            }

        });

        if(!existing){

            return res.status(404).json({
                message:
                "Rating not found"
            });

        }

        const updated =
        await prisma.rating.update({

            where:{
                id:existing.id
            },

            data:{
                rating
            }

        });

        res.status(200).json(
            updated
        );

    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};

exports.getMyRatings =
async (req,res) => {

    try {

        const ratings =
        await prisma.rating.findMany({

            where:{
                userId:req.user.id
            },

            include:{
                store:true
            }

        });

        res.status(200).json(
            ratings
        );

    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};