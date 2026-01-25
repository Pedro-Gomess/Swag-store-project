import { Sequelize, Model, DataTypes } from 'sequelize';
export default class CartItens extends Model {
    static init(sequelize){
        super.init({
            cart_iten_id:{
                type:Sequelize.STRING(36),
                primaryKey:true,
                defaultValue:DataTypes.UUIDV4,
                allowNull:false
            },
            quantity:{
                type:Sequelize.INTEGER,
                defaultValue:1,
                allowNull:false
            }
           
        },
        { 
            sequelize,
            tableName: 'cart_itens'
        });

        return this;    
    }

    static associate(models){
        // this.hasMany(models.cartItens, { foreignKey: 'cart_id' });
        this.belongsTo(models.Cart, { foreignKey: 'cart_id' });
        this.belongsTo(models.Product, { foreignKey: 'product_id' });
    }
};