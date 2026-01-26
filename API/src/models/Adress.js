import { Sequelize, Model, DataTypes } from 'sequelize';
export default class Adress extends Model {
    static init(sequelize){
        super.init({
            adress_id:{
                type:Sequelize.STRING(36),
                primaryKey:true,
                defaultValue:DataTypes.UUIDV4,
                allowNull:false
            },
            street:{
                type:Sequelize.STRING,
                defaultValue:'',
                allowNull:false,
                validate:{
                    len:{
                        args: [1, 255],
                        msg: 'Street must have at least 1 character!'
                    }
                }
            },
            neighborhood:{
                type:Sequelize.STRING,
                defaultValue:'',
                allowNull:false,
                validate:{
                    len:{
                        args: [1, 255],
                        msg: 'Neighborhood must have at least 1 carachter!'
                    }
                }
            },
            postal_code:{
                type:Sequelize.STRING,
                defaultValue:'',
                allowNull:false,
                validate:{
                    len:{
                        args: [4, 255],
                        msg: 'Postal code must have at least 4 carachter!'
                    }
                }
            }
           
        },
        { 
            sequelize,
            tableName: 'adress'
        });

        return this;    
    }

    static associate(models){
        this.belongsTo(models.Person, { foreignKey: 'person_id' });
    }
};