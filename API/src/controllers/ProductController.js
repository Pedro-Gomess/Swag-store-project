import Product from '../models/Product';

class ProductController {
    //STORE IS A TEMPOPORAL FUNCTION, IT DOES NOT EXIST ON THE ORIGINAL PROJECT
    async store(req, res){
        try {
            const { name, type, gender, size, color, price, brand, model } = req.body;
            const product = await Product.create({ 
                name,  
                type,
                gender, 
                size, 
                color, 
                price, 
                brand, 
                model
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
            const product = await Product.findAll();
            if(!product){
                res.status(401).json(null)
            }
           return  res.status(200).json({Encontrados:product});
            
        } catch (e) {
            res.status(401).json({
                errors: e.errors.map(err => err.message)
           });
        }
    };
    async show(req, res){
        try {
            const { id } = req.params;
            if(!id){
                res.status(401).json({Encontrados: null})
            }
            const product = await Product.findByPk(id);
            if(!product){
                res.status(401).json(null)
            }
           return  res.status(200).json(product);
            
        } catch (e) {
            res.status(401).json({
                errors: e.errors.map(err => err.message)
           });
        }
    };
    async update(req, res){
        try {
            const { id } = req.params;
            if(!id){
                res.status(401).json({Encontrados: null});
            };
            const product = await Product.findByPk(id);
            if(!product){
                res.status(401).json(null);
            };

            const productUpdated = await product.update(req.body);

           return  res.status(200).json(productUpdated);
            
        } catch (e) {
            res.status(401).json({
                errors: e.errors.map(err => err.message)
           });
        }
    };
    async delete(req, res){
        try {
            const { id } = req.params;
            if(!id){
                res.status(401).json({Encontrados: null});
            };
            const product = await Product.findByPk(id);
            if(!product){
                res.status(401).json(null);
            };

            await product.destroy();
           return  res.status(200).json('Produto deletado com sucesso!');
            
        } catch (e) {
            res.status(401).json({
                errors: e.errors.map(err => err.message)
           });
        }
    };


}

export default new ProductController();