const express =
require("express");

const router =
express.Router();

const controller =
require(
"../controllers/ownerController"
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

 authorize(
   "STORE_OWNER"
 )

);

router.get(
 "/dashboard",
 controller.dashboard
);

router.get(
 "/users",
 controller.getUsersWhoRated
);

router.get(
 "/analytics",
 controller.analytics
);

router.get(
 "/optimized",
 controller.optimizedDashboard
);

module.exports = router;