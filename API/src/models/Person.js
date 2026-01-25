import { Sequelize, Model, DataTypes } from 'sequelize';
import bcrypt from 'bcryptjs';

export default class Person extends Model {
    static init(sequelize){
        super.init({
            person_id:{
                primaryKey:true,
                type:DataTypes.STRING(36),
                defaultValue:DataTypes.UUIDV4
            },
            name: {
                type: Sequelize.STRING,
                defaultValue:'',
                validate:{
                    len:{
                       args: [2, 255],
                        msg:'Field "name" must have between 2 and 255 characters!'
                    }
                }
            },
            email:{
                type: Sequelize.STRING,
                defaultValue:'',
                unique:{
                    args:true,
                    msg:'E-mail is already registred!'
                },
                validate:{
                    isEmail:{
                        msg: 'E-mail invalid!'
                    }
                }
            },
            tel:{
                type: Sequelize.INTEGER,
                defaultValue:'',
                validate:{
                    isInt:{
                        msg:'Telephone number must contain only number!'
                    }
                },
                unique: {
                    args: true,
                    msg: 'This telephone number is already in use!'
                }
            },
            password_hash:{
                type: Sequelize.STRING,
                defaultValue:'',
            },
            password:{
                type: Sequelize.VIRTUAL,
                defaultValue:'',
                validate:{
                    len:{
                       args: [4, 50],
                        msg:'Password must have between 4 and 50 characters!'
                    }
                }
            },
        },
        { 
            sequelize,
            tableName:'person',
            
        });
        
        this.addHook('beforeSave', async person => {
            if(person.password){
                person.password_hash = await bcrypt.hash(person.password, 8);    
            }
        });

        return this;    
    }
    
    passwordIsValid(password){
        return bcrypt.compare(password, this.password_hash);
    };
    static associate(models){
        this.hasMany(models.Image, { foreignKey: 'person_id' });
    }
}