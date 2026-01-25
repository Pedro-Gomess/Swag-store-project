import { Sequelize, Model, DataTypes } from 'sequelize';
export default class Cart extends Model {
    static init(sequelize){
        super.init({
            cart_id:{
                type:Sequelize.STRING(36),
                primaryKey:true,
                defaultValue:DataTypes.UUIDV4,
                allowNull:false
            },
           
        },
        { 
            sequelize,
            tableName: 'cart'
        });

        return this;    
    }

    static associate(models){
        // this.hasMany(models.cartItens, { foreignKey: 'cart_id' });
        this.belongsTo(models.User, { foreignKey: 'user_id' });
    }
};