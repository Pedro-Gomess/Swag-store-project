import User from '../models/User';
import Review from '../models/Review';
class ReviewController{

   async store(req, res){
    try{
        const user_id = req.user_id;
        const { score, description, subject, product_id } = req.body;
        if(!user_id || !product_id){
            return res.status(401).json({   
                errors: "Something went wrong!"
            });
        }
        
        const query = await User.findByPk(user_id);
        if(!query){
            return res.status(404).json({
                errors: 'User not found!'
            });  
        }
        const review = await Review.create({
            user_id: user_id,
            score: score,
            subject:subject,
            description:description,
            product_id:product_id
        });
       
        return res.json(review);
        }catch(e){
            return res.status(404).json({
                errors: e.errors.map((err) => err.message)
            });     
        }
    }
    async index(req, res){
        try {
            const user_id = req.user_id;
        
            const review = await Review.findAll({
                where:{
                    user_id:user_id
                }
            });
            if(!review){
                return res.json({
                    errors: 'There is no review here:('
                })
            }
            return  res.json({
                "Your reviews": review
            });
        } catch (e) {
            console.log(e);
            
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

export default new ReviewController();