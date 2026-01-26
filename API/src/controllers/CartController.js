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
            const user_id = req.user_id
          
            if(!user_id){
                return res.status(404).json({
                    errors: 'Login required!'
                });  
            };
            const cart = await Cart.findOne({
                where:{ user_id:user_id}
            });
            const {cart_id} = cart;
            if(!cart){
                res.json({
                    errors: 'Something went wrong!'
                })
            }

            const itens = await CartItens.findAll({
                where:{
                    cart_id:cart_id
                }
            });
            if(!itens || itens.length == 0){
                res.json({
                    errors: 'There is no itens here:('
                })
            }
            return  res.json({
                "Your itens": itens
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
            const { cart_iten_id } = req.body;
            if(!cart_iten_id){
                return res.json({errors: ['There is no review selected!']});
            };
            const item = await CartItens.findByPk(cart_iten_id);

            if(!item){
                return res.json({errors: ['Item not found!']});
            };
            
            await item.destroy();
            return  res.json("Item deleted!");
        } catch (e) {
            return res.status(404).json({
                errors: e.errors.map((err) => err.message)
            });
        }
    }
};

export default new CartController();