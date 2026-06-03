const seedUsers = require("./seedUsers");

if (require.main === module) {
    seedUsers().catch((error) => {
        console.error("Seed failed:", error);
        process.exitCode = 1;
    });
}

module.exports = seedUsers;