const express =
require("express");

const router =
express.Router();

const adminController =
require(
"../controllers/adminController"
);

const {
 authenticate
}
=
require(
"../middleware/authMiddleware"
);

const {
 authorize
}
=
require(
"../middleware/roleMiddleware"
);

router.use(
 authenticate,
 authorize("ADMIN")
);

router.get(
 "/dashboard",
 adminController.dashboard
);

router.post(
 "/add-user",
 adminController.addUser
);

router.post(
 "/add-store",
 adminController.addStore
);

router.get(
 "/users",
 adminController.getUsers
);

router.get(
 "/stores",
 adminController.getStores
);

router.get(
 "/user/:id",
 adminController.getUserDetails
);

module.exports = router;