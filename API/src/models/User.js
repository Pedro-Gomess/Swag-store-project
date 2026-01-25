import { Sequelize, Model, DataTypes } from 'sequelize';

export default class User extends Model {
    static init(sequelize){
        super.init({
            user_id:{
                type: DataTypes.STRING(36),
                primaryKey:true,
                defaultValue:DataTypes.UUIDV4
            }
        },
        { 
            sequelize,
            tableName:'user'
        });
        
        return this;    
    };
    
    static associate(models){
        this.belongsTo(models.Person, { foreignKey: 'person_id' });
    };
    
};