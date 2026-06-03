const express =
require("express");

const router =
express.Router();

const controller =
require(
"../controllers/storeController"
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
 authorize("USER")
);

router.get(
 "/",
 controller.getAllStores
);

router.get(
 "/search",
 controller.searchStores
);

router.post(
 "/rate",
 controller.submitRating
);

router.put(
 "/rate/:storeId",
 controller.updateRating
);

router.get(
 "/my-ratings",
 controller.getMyRatings
);

module.exports = router;