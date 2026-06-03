const prisma =
require("../config/prisma");

const formatRating = (ratings) => {
    if (!ratings.length) {
        return 0;
    }

    const total = ratings.reduce((sum, rating) => sum + rating.rating, 0);
    return Number((total / ratings.length).toFixed(1));
};

exports.dashboard =
async (req,res) => {

    try {

        const ownerId =
        req.user.id;

        const store =
        await prisma.store.findUnique({

            where:{
                ownerId
            },

            include:{
                ratings:true
            }

        });

        if(!store){

            return res.status(404).json({
                message:
                "Store not found"
            });

        }

        const totalRatings = store.ratings.length;
        const averageRating = formatRating(store.ratings);

        res.status(200).json({

            storeId:store.id,

            storeName:store.name,

            storeAddress: store.address,

            totalRatings,

            averageRating

        });

    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};

exports.getUsersWhoRated =
async (req,res) => {

    try {

        const ownerId =
        req.user.id;

        const store =
        await prisma.store.findUnique({

            where:{
                ownerId
            }

        });

        if(!store){

            return res.status(404).json({
                message:
                "Store not found"
            });

        }

        const ratings =
        await prisma.rating.findMany({

            where:{
                storeId:store.id
            },

            include:{
                user:true
            }

        });

        const result = ratings.map(r => ({

            userId:r.user.id,

            name:r.user.name,

            email:r.user.email,

            address:r.user.address,

            rating:r.rating

        }));

        res.status(200).json(
            result
        );

    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};

exports.analytics =
async (req,res) => {

    try {

        const ownerId =
        req.user.id;

        const store =
        await prisma.store.findUnique({

            where:{
                ownerId
            },

            include:{
                ratings:true
            }

        });

        if(!store){

            return res.status(404).json({
                message:
                "Store not found"
            });

        }

        const stats = {

            rating1:0,
            rating2:0,
            rating3:0,
            rating4:0,
            rating5:0

        };

        store.ratings.forEach(r => {

            stats[
                `rating${r.rating}`
            ]++;

        });

        res.status(200).json(
            stats
        );

    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};

exports.optimizedDashboard =
async (req,res) => {

    try {

        const ownerId =
        req.user.id;

        const store =
        await prisma.store.findUnique({

            where:{
                ownerId
            }

        });

        const aggregate = await prisma.rating.aggregate({

            where:{
                storeId:store.id
            },

            _avg:{
                rating:true
            },

            _count:{
                rating:true
            }

        });

        res.status(200).json({

            averageRating: aggregate._avg.rating ? Number(aggregate._avg.rating.toFixed(1)) : 0,

            totalRatings:
            aggregate._count.rating

        });

    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};