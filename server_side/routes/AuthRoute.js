const { Signup,LogIn } = require("../controller/AuthController");
const { userVarification } = require('../middlewares/AuthMiddleware');
const router = require("express").Router();

router.post('/',userVarification)
router.post("/signup", Signup);
router.post('/login',LogIn);
module.exports = router;
