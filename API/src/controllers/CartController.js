import User from '../models/User';
import Cart from '../models/Cart';
import CartItens from '../models/CartItens';
class CartController{
//VERIFICATION TO ITENS ALREADY IN CART REQUIRED
   async store(req, res){
    try{
        const user_id = req.user_id;
        const { id } = req.params;
        const { quantity } = req.body;
        if(!user_id){
            return res.status(401).json({   
                errors: "Login required!"
            });
        };
        if(!id){
            return res.status(401).json({   
                errors: "Product not found!"
            });
        };
        const cart = await Cart.findOne({
            where:{
                user_id:user_id
            }
        });
        const { cart_id } = cart;
      
         if(!cart || cart_id == undefined){
            return res.status(401).json({   
                errors: "something went wrong!"
            });
        };

        await CartItens.create({
            cart_id:cart_id,
            product_id:id,
            quantity:quantity
        });

        return res.json({
            "New itens in your cart":
            id, quantity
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

            const review = await Review.findAll({
                where:{
                    user_id:user_id
                }
            });
            if(!review){
                res.json({
                    errors: 'There is no review here:('
                })
            }
            return  res.json({
                "Your reviews": review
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

export default new CartController();