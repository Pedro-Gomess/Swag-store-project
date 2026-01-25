'use strict';

const { SELECT } = require('sequelize/lib/query-types');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {

   await queryInterface.createTable('cart_itens', { 
      cart_iten_id:{
          type:Sequelize.STRING(36),
          allowNull:false,
          primaryKey:true,
          defaultValue:Sequelize.UUIDV4
      },
      cart_id:{
        type:Sequelize.STRING(36),
        allowNull:true,
        references:{
          model:'cart',
          key:'cart_id'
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
      quantity:{
        type:Sequelize.INTEGER,
        allowNull:false,
        defaultValue:1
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
