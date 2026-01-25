import User from "../models/User";
import Person from "../models/Person";
import Cart from "../models/Cart";
import bcrypt from "bcryptjs";
import { UniqueConstraintError } from 'sequelize'
import { handleUniqueErrors } from "../utils/SequelizeErrors";
class UserController{
   async store(req, res){
    try{
        const { name, email, telephone, password } = req.body;
        if(!name || !email || !password || !telephone){
            res.status(401).json({   
                errors: "All field must be filled!"
            });
        }
        
        const person = await Person.create({
            name: name,
            email: email,
            password:password,
            tel:telephone
        });

        if(!person){
            res.json({
                errors: 'Person not found!'
            });
        };

        const { person_id } = person;
        const user = await User.create({ person_id:person_id });
        const { user_id } = user;
        if(!user_id){
            res.status(500).json({
                errors: 'Ops, something went wrong! Please try to create your account again.'
            });
            return await person.destroy()     
        }
        //CREATING THE CART RIGHT AFTER USER
        const cart = await Cart.create({user_id:user_id});
                
        if(!cart.user_id){
            res.status(500).json({
                errors: 'Ops, something went wrong! Please try to create your account again.'
            });
            return await person.destroy();  
        }
        
        return res.json(`Every thing ready ${name}, welcome!:)`);
        }catch(e){
        if (e instanceof UniqueConstraintError) {
            return res.status(400).json({
                errors: handleUniqueErrors(e)
            });
        };

        return res.status(404).json({
                errors: e.errors.map((err) => err.message)
            });     
        };
    }

    async update(req, res){
        try {
            const person_id = req.person_id;
            
            const user = await User.findOne({person_id:person_id});
            if(!user){
               return res.json({errors: ['User not found!']});
            };
            
            const userUpdated = await Person.update(req.body, {
                where: {
                    person_id:person_id
                }
            });

            return  res.json(`Successfully updated`);
        } catch (e) {
            if(e instanceof UniqueConstraintError){
                return res.status(400).json({
                    errors: handleUniqueErrors(e)
                });
            };

            return res.status(404).json({
                errors: e.errors.map((err) => err.message)
            });
        }
    }
    async delete(req, res){
        try {
                const person_id = req.person_id;
                const person = await Person.findByPk(person_id);
                if(!person){
                    res.json({errors: ['User not found!']});
                };
                
                await person.destroy();
                
                return  res.json(`Successfully deleted!`);
            } catch (e) {
                return res.status(404).json({
                    errors: e.errors.map((err) => err.message)
                });
            }
    }
};

export default new UserController();