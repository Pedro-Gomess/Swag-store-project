import { Sequelize, Model } from 'sequelize';

export default class Product extends Model {
    static init(sequelize){
        super.init({
            name: {
                type: Sequelize.STRING,
                defaultValue:'',
                validate:{
                    len:{
                       args: [2, 255],
                        msg:'Campo "nome" deve ter entre 2 e 255 caracteres!'
                    }
                }
            },
            color: {
                type: Sequelize.STRING,
                defaultValue:'',
                validate:{
                    len:{
                       args: [2, 25],
                        msg:'Campo "cor" deve ter entre 2 e 25 caracteres!'
                    }
                }
            },
            type: {
                type: Sequelize.STRING,
                defaultValue:'',
                validate:{
                    len:{
                       args: [2, 40],
                        msg:'Campo "tipo" deve ter entre 2 e 40 caracteres!'
                    }
                }
            },
            gender: {
                type: Sequelize.STRING,
                defaultValue:'',
                validate:{
                    len:{
                       args: [2, 25],
                        msg:'Campo "gênero" deve ter entre 2 e 25 caracteres!'
                    }
                }
            },
            size: {
                type: Sequelize.STRING,
                defaultValue:'',
                validate:{
                    len:{
                       args: [1, 255],
                        msg:'Campo "tamanho" deve ter entre 1 e 255 caracteres!'
                    }
                }
            },
            price: {
                type: Sequelize.FLOAT,
                defaultValue:'',
                validate:{
                    isFloat:{
                        msg: 'campo "preço" deve ser um numero inteiro ou decimal!'
                    }
                }
            },
            brand: {
                type: Sequelize.STRING,
                defaultValue:'',
                validate:{
                   len:{
                    args:[2, 255],
                        msg: 'campo "marca" deve ter entre 2 e 255 caracteres!'
                    }
                }
            },
            model: {
                type: Sequelize.STRING,
                defaultValue:'',
                validate:{
                   len:{
                    args:[2, 255],
                        msg: 'campo "modelo" deve ter entre 2 e 255 caracteres!'
                    }
                }
            },
          
           
           
        },
        { 
            sequelize
        });
        
     
    }
}