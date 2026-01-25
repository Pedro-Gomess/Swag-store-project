import { Sequelize, Model, DataTypes } from 'sequelize';
import appConfig from '../config/appConfig';
export default class Image extends Model {
    static init(sequelize){
        super.init({

            image_id:{
                type:Sequelize.STRING(36),
                primaryKey:true,
                defaultValue:DataTypes.UUIDV4,
                allowNull:false
            },
            filename:{
                type:Sequelize.STRING,
                defaultValue: '',
                validate:{
                    len:{
                        args: [3, 255],
                        msg: 'Campo não pode ficar vazio!'
                    }
                }
            },
            originalname:{
                type:Sequelize.STRING,
                defaultValue: '',
                validate:{
                    len:{
                        args: [3, 255],
                        msg: 'Campo não pode ficar vazio!'
                    }
                }
            },
            url:{
                type:Sequelize.VIRTUAL,
                get(){
                    return `${appConfig.url}/images/${this.getDataValue('filename')}`
                }
            }

        },
        { 
            sequelize,
            tableName: 'image'
        });

        return this;    
    }

    static associate(models){
        this.belongsTo(models.Product, { foreignKey: 'product_id' });
        this.belongsTo(models.Person, { foreignKey: 'person_id' });
    }
};