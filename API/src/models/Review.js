import { Sequelize, Model, DataTypes } from 'sequelize';
export default class Review extends Model {
    static init(sequelize){
        super.init({
            review_id:{
                type:Sequelize.STRING(36),
                primaryKey:true,
                defaultValue:DataTypes.UUIDV4,
                allowNull:false
            },
            description:{
                type:Sequelize.STRING(750),
                defaultValue: '',
                
            },
            subject:{
                type:Sequelize.STRING,
                defaultValue: '',
                
            },
            score:{
                type:Sequelize.INTEGER,
                defaultValue: '',
                validate:{
                    isInt:{
                        msg:'Score must be a integer'
                    }
                }
            },

        },
        { 
            sequelize,
            tableName: 'review'
        });

        return this;    
    }

    static associate(models){
        this.belongsTo(models.Product, { foreignKey: 'product_id' });
        this.belongsTo(models.User, { foreignKey: 'user_id' });
    }
};