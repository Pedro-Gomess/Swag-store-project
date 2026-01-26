import Adress from '../models/Adress';
class AdressController{
//VERIFICATION TO ITENS ALREADY IN CART REQUIRED
   async store(req, res){
        try{
            const person_id = req.person_id;
            const { street, neighborhood, postal_code } = req.body;
            if(!person_id){
                return res.status(401).json({   
                    errors: "Login required!"
                });
            };

            const adress = await Adress.create({person_id, street, neighborhood, postal_code});

            if(!adress){
                return res.status(401).json({   
                    errors: "Not possible add adress now!"
                });
            }

            return res.json({
                "Your adresses":{
                    adress:{
                        "Street":street,
                        "neighborhood":neighborhood,
                        "postal_code":postal_code
                    }
                }
            });
        }catch(e){
            return res.status(404).json({
                errors: e.errors.map((err) => err.message)
            });     
        }
    }
    async index(req, res){
        try {
            const person_id = req.person_id
          
            const adresses = await Adress.findOne({
                where:{
                    person_id:person_id
                }
            });
            
            if(!adresses || adresses.length == 0){
                return res.status(404).json({
                    errors: 'This user does not have any adress!'
                });  
            };

            return res.json({
                "Your adresses": adresses
            });
        } catch (e) {
            return res.status(404).json({
                errors: e.errors.map((err) => err.message)
            });   
        }
    }

    async delete(req, res){
        try {
            const { review_id } = req.body;
            if(!review_id){
                return res.json({errors: ['There is no review selected!']});
            };
            const review = await Review.findByPk(review_id);

            if(!review){
                return res.json({errors: ['review not found!']});
            };
            
            await review.destroy();
            return  res.json("Review deleted!");
        } catch (e) {
            return res.status(404).json({
                errors: e.errors.map((err) => err.message)
            });
        }
    }
};

export default new AdressController();