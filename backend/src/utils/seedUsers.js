const bcrypt = require("bcrypt");

const prisma = require("../config/prisma");

const demoUsers = [
    {
        name: "System Administrator Account",
        email: "admin@roxiler.local",
        address: "Head Office",
        password: "Admin@123",
        role: "ADMIN"
    },
    {
        name: "Demo Store Owner Account",
        email: "owner@roxiler.local",
        address: "Owner Office",
        password: "Owner@123",
        role: "STORE_OWNER",
        store: {
            name: "Demo Owner Store",
            email: "store@roxiler.local",
            address: "Store Address"
        }
    },
    {
        name: "Demo Normal User Account",
        email: "user@roxiler.local",
        address: "User Address",
        password: "User@123",
        role: "USER"
    }
];

async function upsertUser(userData) {
    const email = userData.email.toLowerCase();
    const password = await bcrypt.hash(userData.password, 10);

    return prisma.user.upsert({
        where: {
            email
        },
        create: {
            name: userData.name,
            email,
            address: userData.address,
            password,
            role: userData.role
        },
        update: {
            name: userData.name,
            address: userData.address,
            password,
            role: userData.role
        }
    });
}

async function seedUsers() {
    try {
        const admin = await upsertUser(demoUsers[0]);
        const owner = await upsertUser(demoUsers[1]);
        const user = await upsertUser(demoUsers[2]);

        if (demoUsers[1].store) {
            await prisma.store.upsert({
                where: {
                    ownerId: owner.id
                },
                create: {
                    name: demoUsers[1].store.name,
                    email: demoUsers[1].store.email,
                    address: demoUsers[1].store.address,
                    ownerId: owner.id
                },
                update: {
                    name: demoUsers[1].store.name,
                    email: demoUsers[1].store.email,
                    address: demoUsers[1].store.address
                }
            });
        }

        console.log("Seeded demo accounts:");
        console.log(`- ADMIN: ${admin.email} / Admin@123`);
        console.log(`- STORE_OWNER: ${owner.email} / Owner@123`);
        console.log(`- USER: ${user.email} / User@123`);
    } finally {
        await prisma.$disconnect();
    }
}

if (require.main === module) {
    seedUsers().catch((error) => {
        console.error("Seed failed:", error);
        process.exitCode = 1;
    });
}

module.exports = seedUsers;