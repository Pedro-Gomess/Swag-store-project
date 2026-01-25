import Product from '../models/Product';
import Image from '../models/Image';
import Review from '../models/Review';
import { Op } from 'sequelize';
class ProductController {
    //STORE IS A TEMPOPORAL FUNCTION, IT DOES NOT EXIST ON THE ORIGINAL PROJECT
    async store(req, res){
        try {
            const { name, use, gender, description, size, color, price, brand, administrator_id } = req.body;
            if(!name || !use || !gender || !description || !size || !color || !price || !brand || !administrator_id){
                res.status(400).json({
                    errors: 'All the fields must be filled!'
                });
            }
            const product = await Product.create({ 
                name,  
                use,
                description,
                gender, 
                size, 
                color, 
                price, 
                brand, 
                administrator_id
            });

            return res.status(200).json(product);
            
        } catch (e) {
            res.status(401).json({
                errors: e.errors.map(err => err.message)
           });
        }
    };
    async index(req, res){
        try {
            const products = await Product.findAll({
                include:{
                    model:Image,
                    attributes: [ 'filename' ],
                }
            });
            if(!products){
               return res.status(200).json(null)
            }
           return  res.status(200).json({Encontrados:products});
            
        } catch (e) {  
            console.log(e);          
            res.status(401).json({
                errors: e.errors.map(err => err.message)
           });
        }
    };
    async show(req, res){
        try {
            const { product } = req.params;
            if(!product){
                return res.status(200).json({Encontrados: null})
            }
            const products = await Product.findAll({
                where:{
                    [Op.or]:{
                        name:{
                        [Op.like]: `${product}%`
                        },
                        brand:{
                           [Op.like]: `${product}%`
                        }
                    }
                },
                  include:{
                    model:Image,
                    attributes: [ 'filename' ]
                }      
            });
            
            if(products.length == 0){
                return res.status(200).json(`Nenhum item encontrado com '${product}'.`)
            };
           return  res.status(200).json(products);
            
        } catch (e) {
            console.log(e);
            
            res.status(401).json({
                errors: e.errors.map(err => err.message)
           });
        }
    };
    // async update(req, res){
    //     try {
    //         const { id } = req.params;
    //         if(!id){
    //             return res.status(200).json({Encontrados: null});
    //         };
    //         const product = await Product.findByPk(id);
    //         if(!product){
    //             return res.status(200).json(null);
    //         };

    //         const productUpdated = await product.update(req.body);

    //        return  res.status(200).json(productUpdated);
            
    //     } catch (e) {
    //         res.status(401).json({
    //             errors: e.errors.map(err => err.message)
    //        });
    //     }
    // };
    async delete(req, res){
        try {
            const { product_id } = req.params;
            if(!product_id){
                return res.status(200).json({Encontrados: null});
            };
            const product = await Product.findByPk(product_id);
            if(!product){
               return res.status(200).json(null);
            };

            await product.destroy();
           return  res.status(200).json('Produto deletado com sucesso!');
            
        } catch (e) {
            console.log(e);
            
            res.status(401).json({
                errors: e.errors.map(err => err.message)
           });
        }
    };


}

export default new ProductController();