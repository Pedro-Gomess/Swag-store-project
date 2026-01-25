'use strict';

const { SELECT } = require('sequelize/lib/query-types');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {

   await queryInterface.createTable('image', { 
      image_id:{
          type:Sequelize.STRING(36),
          allowNull:false,
          primaryKey:true,
          defaultValue:Sequelize.UUIDV4
      },
      person_id:{
        type:Sequelize.STRING(36),
        allowNull:true,
        references:{
          model:'person',
          key:'person_id'
        },  onDelete: 'SET NULL', 
            onUpdate: 'CASCADE'
          },
      product_id:{
        type:Sequelize.STRING(36),
        allowNull:true, 
        references:{
          model:'product',
          key:'product_id'
        },  onDelete: 'SET NULL', 
            onUpdate: 'CASCADE'
          },
      originalname:{
        type:Sequelize.STRING,
        allowNull:false,
      },
      filename:{
        type:Sequelize.STRING,
        allowNull:false,
      },
     
      created_at:{
        type: Sequelize.DATE,
        allowNull:false
      },
      updated_at:{
        type: Sequelize.DATE,
        allowNull:false
      },
  });
     
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
  }
};
