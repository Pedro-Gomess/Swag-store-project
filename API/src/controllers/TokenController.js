import Person from "../models/Person";
import User from "../models/User";
import jwt from "jsonwebtoken";
class TokenController{
   async store(req, res){
        const { email, password } = req.body;
        if(!email || !password){
            res.status(401).json({  
                erros: 'Email and password must be filled!'
            });
        }

        const person = await Person.findOne({ where: {email} });

        if(!person){
            res.status(400).json({  
                erros: 'Person not found!'
            });
        }

        if(!(await person.passwordIsValid(password))){
            res.status(401).json({  
                erros: 'password invalid!'
            });
        }
        
        const { person_id } = person;

        const user = await User.findOne({
            where:{
                person_id:person_id
            }
        });
        
        if(!user){
            return res.status(404).json({
                errors: 'User not found!'
            });  
        };

        const { user_id } = user;
        
        if(!user_id){
            return res.status(404).json({
                errors: 'Something went wrong!'
            });  
        };

        const token = jwt.sign({ person_id, user_id, email }, process.env.TOKEN_SECRET, {
            expiresIn:process.env.TOKEN_EXPIRATION
        });
        return res.json({token});  
    };
};

export default new TokenController();