const express = require("express");
const router = express.Router();

/**
 * @swagger
 * /route/user:
 *   post:
 *     summary: Create a new user
 *     description: Create a new user based on registration form data.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               gender:
 *                 type: string
 *               age:
 *                 type: number
 *               country:
 *                 type: string
 *               city:
 *                 type: string
 *               state:
 *                 type: string
 *               phone:
 *                 type: string
 *               address:
 *                 type: string
 *     responses:
 *       200:
 *         description: Registration successful
 */

router.post("/user", (req, res) => {
  res.send("registration successful");
});

module.exports = router;