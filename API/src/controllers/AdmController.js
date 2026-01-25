import Person from "../models/Person";
import bcrypt from "bcryptjs";
import Administrator from "../models/Administrator";
class UserController{
   async store(req, res){
    try{
 
        const { email, password } = req.body;
        
            if(!email || !password){
                return res.json({
                    errors: 'Email and password must be filled!'
                });
            };
        
        const person = await Person.findOne({where:{
            email:email
        }});

        const { password_hash } = person;
         
        const match = await bcrypt.compare(password, password_hash);
        if(!match){
            return res.json({
                errors: 'Email or password invalid!'
            });
        } 
      
        if(!person){
            res.json({
                errors: 'Person not found!'
            });
        };

        const { person_id } = person;

        const admin = await Administrator.create({ person_id:person_id });

        return res.json(admin);
        }catch(e){
            console.log(e);
            
            return res.status(404).json({
                errors: e.errors.map((err) => err.message)
            });     
        }
    }

    async index(req, res){
        try {
            const users = await User.findAll({ attributes: [ 'id', 'name', 'email' ]  });
            if(!users){
                res.json({
                    errors: 'Não há nehum usuário cadastrado!'
                })
            }
            return  res.json(users);
        } catch (e) {
            console.log(e);
            return res.status(404).json(null);
        }
    }

    async show(req, res){
        try {
            const user = await User.findByPk(req.params.id);
            const { id, name, email } = user;
            return  res.json({ id, name, email });
        } catch (e) {
            return res.status(404).json(null);

        }
    }
    async update(req, res){
        try {
            const user = await User.findByPk(req.userId);

            if(!user){
                res.json({errors: ['Usuário não existe.']});
            };
            
            const userUpdated = await user.update(req.body);
            const { id, email, name } = userUpdated;
            return  res.json({ id, name, email });
        } catch (e) {
          return res.status(404).json({
                errors: e.errors.map((err) => err.message)
            });
        }
    }
    async delete(req, res){
        try {
            const user = await User.findByPk(req.userId);

            if(!user){
                res.json({errors: ['Usuário não existe.']});
            };
            
            const { id, email, name } = user;
            await user.destroy();
            return  res.json({ id, email, name });
        } catch (e) {
            return res.status(404).json({
                errors: e.errors.map((err) => err.message)
            });
        }
    }
    
};

export default new UserController();