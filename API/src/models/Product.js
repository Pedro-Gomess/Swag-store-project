import { Sequelize, Model, DataTypes } from 'sequelize';

export default class Product extends Model {
    static init(sequelize){
        super.init({
            product_id: {
                type: Sequelize.STRING(36),
                defaultValue:DataTypes.UUIDV4,
                primaryKey:true,
                allowNull:false
            },
            name: {
                type: Sequelize.STRING,
                defaultValue:'',
                validate:{
                    len:{
                       args: [2, 255],
                        msg:'The name must have between 2 and 255 characters!'
                    }
                }
            },
            description: {
                type: Sequelize.STRING(800),
                defaultValue:'',
                validate:{
                    len:{
                       args: [20, 800],
                        msg:'The description must have between 20 and 800 characters!'
                    }
                }
            },
            color: {
                type: Sequelize.STRING,
                defaultValue:'',
                validate:{
                    len:{
                       args: [2, 25],
                        msg:'The color must have between 2 and 255 characters!'
                    }
                }
            },
     
            gender: {
                type: Sequelize.STRING,
                defaultValue:'',
                validate:{
                    len:{
                       args: [2, 25],
                        msg:'The gender must have between 2 and 25 characters!'
                    }
                }
            },
            size: {
                type: Sequelize.STRING,
                defaultValue:'',
                validate:{
                    len:{
                       args: [1, 255],
                        msg:'The name must have between 1 and 25 characters!'
                    }
                }
            },
            price: {
                type: Sequelize.FLOAT,
                defaultValue:'',
                validate:{
                    isFloat:{
                        msg: 'The price must be an integer or a decimal!'
                    }
                }
            },
            brand: {
                type: Sequelize.STRING,
                defaultValue:'',
                validate:{
                   len:{
                    args:[1, 255],
                        msg: 'The brand must have between 1 and 255 characters!'
                    }
                }
            },
            use: {
                type: Sequelize.STRING,
                defaultValue:'',
                validate:{
                   len:{
                    args:[2, 255],
                        msg: 'The use must have between 2 and 255 characters!'
                    }
                }
            },
           
        },
        { 
            sequelize,
            tableName:'product'
        });
    }

    static associate(models){
        this.belongsTo(models.Administrator, { foreignKey: 'administrator_id' });
    };
    static associate(models){
        this.hasMany(models.Image, { foreignKey: 'product_id' });
        this.hasMany(models.Review, { foreignKey: 'product_id' });
    }
}