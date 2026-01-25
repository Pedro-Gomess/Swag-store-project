import { Sequelize, Model, DataTypes } from 'sequelize';
export default class Administrator extends Model {
    static init(sequelize){
        super.init({
            administrator_id:{
                type: DataTypes.STRING(36),
                primaryKey:true,
                defaultValue:DataTypes.UUIDV4
            }
        },
        { 
            sequelize,
            tableName:'administrator'
        });
        
        return this;    
    };
    
    static associate(models){
        this.belongsTo(models.Person, { foreignKey: 'person_id' });
    };
    
};