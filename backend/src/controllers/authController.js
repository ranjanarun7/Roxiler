const prisma = require("../config/prisma");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const {
    normalizeString,
    validateAddress,
    validateEmail,
    validateName,
    validatePassword
} = require("../utils/validation");

const sanitizeUser = (user) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    address: user.address,
    role: user.role,
    createdAt: user.createdAt
});

exports.register = async (req,res) => {

  try {

        const name = normalizeString(req.body.name);
        const email = normalizeString(req.body.email).toLowerCase();
        const address = normalizeString(req.body.address);
        const password = req.body.password;

        if(!validateName(name)){

      return res.status(400).json({
                message: "Name must be 20-60 characters"
      });
    }

        if(!validateEmail(email)){

            return res.status(400).json({
                message: "Invalid email address"
            });

        }

        if(!validateAddress(address)){

      return res.status(400).json({
                message: "Address too long"
      });
    }

    if(!validatePassword(password)){

      return res.status(400).json({
                message: "Password invalid"
      });
    }

    const existing =
    await prisma.user.findUnique({
      where:{email}
    });

    if(existing){

      return res.status(400).json({
        message:"Email already exists"
      });
    }

    const hashed = await bcrypt.hash(password,10);

    const user =
    await prisma.user.create({

      data:{
        name,
        email,
                address: address || null,
        password:hashed,
        role:"USER"
      }

    });

    res.status(201).json(sanitizeUser(user));

  }
  catch(error){

    res.status(500).json({
      message:error.message
    });

  }
};

exports.login = async (req, res) => {

    try {

        const { email, password } = req.body;

        const user =
            await prisma.user.findUnique({
                where: { email }
            });

        if (!user) {

            return res.status(400).json({
                message: "Invalid Credentials"
            });

        }

        const isMatch =
            await bcrypt.compare(
                password,
                user.password
            );

        if (!isMatch) {

            return res.status(400).json({
                message: "Invalid Credentials"
            });

        }

        const token = jwt.sign(
            {
                id: user.id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );

        res.status(200).json({
            token,
            role: user.role,
            userId: user.id,
            user: sanitizeUser(user)
        });

    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

exports.changePassword = async (
    req,
    res
) => {

    try {

        const userId = req.user.id;

        const {
            oldPassword,
            newPassword
        } = req.body;

        const user = await prisma.user.findUnique({
            where: {
                id: userId
            }
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const oldPasswordValue = normalizeString(oldPassword);
        const newPasswordValue = normalizeString(newPassword);

        const isMatch =
            await bcrypt.compare(
                oldPasswordValue,
                user.password
            );

        if (!isMatch) {

            return res.status(400).json({
                message:
                "Old password incorrect"
            });

        }

        if (!validatePassword(newPasswordValue)) {

            return res.status(400).json({
                message:
                "Password format invalid"
            });

        }

        const hashed =
            await bcrypt.hash(
                newPasswordValue,
                10
            );

        await prisma.user.update({
            where: {
                id: userId
            },
            data: {
                password: hashed
            }
        });

        res.status(200).json({
            message:
            "Password updated successfully"
        });

    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};