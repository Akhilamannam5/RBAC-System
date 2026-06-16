const db = require("../config/database");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


// =======================
// REGISTER USER
// =======================

exports.register = async (req, res) => {

    try {

        const {
            full_name,
            email,
            password,
            role_id
        } = req.body;


        if (!full_name || !email || !password || !role_id) {

            return res.status(400).json({
                message: "All fields are required"
            });

        }
        // Password Validation

const passwordRegex =
/^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;

if (!passwordRegex.test(password)) {

    return res.status(400).json({

        message:
        "Password must have at least 8 characters, one uppercase letter, one number and one special character."

    });

}


        const hashedPassword =
            await bcrypt.hash(password, 10);



        const sql = `
        INSERT INTO users
        (full_name,email,password,role_id)
        VALUES (?,?,?,?)
        `;


        db.query(
            sql,
            [
                full_name,
                email,
                hashedPassword,
                role_id
            ],

            (err, result) => {


                if (err) {

                    console.log(err);

                    return res.status(500).json({
                        message:"Database error",
                        error:err.message
                    });

                }


                res.status(201).json({

                    message:"User Registered Successfully",

                    userId:result.insertId

                });


            }

        );


    }
    catch(error){

        console.log(error);

        res.status(500).json({

            message:"Server Error"

        });

    }

};





// =======================
// LOGIN USER
// =======================


exports.login = async (req,res)=>{


    try{


        const {
            email,
            password
        } = req.body;



        if(!email || !password){

            return res.status(400).json({

                message:"Email and password required"

            });

        }



        const sql =
        "SELECT * FROM users WHERE email=?";



        db.query(
            sql,
            [email],

            async(err,result)=>{


                if(err){

                    return res.status(500).json(err);

                }



                if(result.length === 0){

                    return res.status(404).json({

                        message:"User not found"

                    });

                }



                const user = result[0];



                const match =
                await bcrypt.compare(
                    password,
                    user.password
                );



                if(!match){

                    return res.status(401).json({

                        message:"Invalid password"

                    });

                }




                const token =
                jwt.sign(

                    {
                        id:user.id,
                        role:user.role_id
                    },

                    process.env.JWT_SECRET,

                    {
                        expiresIn:"1h"
                    }

                );




                res.json({

                    message:"Login successful",

                    token:token,

                    user:{

                        id:user.id,

                        full_name:user.full_name,

                        email:user.email,

                        role_id:user.role_id

                    }

                });



            }

        );



    }
    catch(error){

        console.log(error);


        res.status(500).json({

            message:"Server Error"

        });

    }


};
// ======================
// GET PROFILE
// ======================

exports.getProfile = (req, res) => {

    try {

        const userId = req.user.id;

        const sql = `
        SELECT
            users.id,
            users.full_name,
            users.email,
            roles.role_name,
            users.created_at
        FROM users
        JOIN roles
        ON users.role_id = roles.id
        WHERE users.id = ?
        `;

        db.query(sql, [userId], (err, result) => {

            if (err) {

                return res.status(500).json({
                    message: "Database Error"
                });

            }

            if (result.length === 0) {

                return res.status(404).json({
                    message: "User not found"
                });

            }

            res.json(result[0]);

        });

    }
    catch (error) {

        res.status(500).json({
            message: "Server Error"
        });

    }

};
// ======================
// DASHBOARD STATS
// ======================

exports.getDashboardStats = (req, res) => {

    const sql = `
SELECT

COUNT(*) as totalUsers,

SUM(CASE WHEN role_id=1 THEN 1 ELSE 0 END) as admins,

SUM(CASE WHEN role_id=2 THEN 1 ELSE 0 END) as instructors,

SUM(CASE WHEN role_id=3 THEN 1 ELSE 0 END) as students,

SUM(
CASE
WHEN created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)
THEN 1
ELSE 0
END
) as recentUsers

FROM users
`;

    db.query(sql, (err, result) => {

        if (err) {

            return res.status(500).json({
                message: "Database Error"
            });

        }

        res.json(result[0]);

    });

};
// ======================
// GET ALL USERS
// ======================

exports.getUsers = (req, res) => {

    const sql = `
    SELECT
        users.id,
        users.full_name,
        users.email,
        roles.role_name
    FROM users
    JOIN roles
    ON users.role_id = roles.id
    `;

    db.query(sql, (err, result) => {

        if (err) {

            return res.status(500).json({
                message: "Database Error"
            });

        }

        res.json(result);

    });

};
// ======================
// DELETE USER
// ======================

exports.deleteUser = (req, res) => {

    const userId = req.params.id;

    const sql =
    "DELETE FROM users WHERE id = ?";

    db.query(
        sql,
        [userId],
        (err, result) => {

            if (err) {

                return res.status(500).json({
                    message: "Database Error"
                });

            }

            res.json({
                message: "User Deleted Successfully"
            });

        }
    );

};
// ======================
// UPDATE USER
// ======================

exports.updateUser = (req, res) => {

    const userId = req.params.id;

    const {
        full_name,
        role_id
    } = req.body;

    const sql = `
    UPDATE users
    SET full_name = ?,
        role_id = ?
    WHERE id = ?
    `;

    db.query(
        sql,
        [
            full_name,
            role_id,
            userId
        ],
        (err, result) => {

            if (err) {

                return res.status(500).json({
                    message: "Database Error"
                });

            }

            res.json({
                message: "User Updated Successfully"
            });

        }
    );

};