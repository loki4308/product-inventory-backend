const ProductModel = (sequelize, DataTypes) => {
    const Product = sequelize.define(
      "product",
      {
        id: {
          type: DataTypes.INTEGER,
          primaryKey: true,
          autoIncrement: true
        },
        name: {
          type: DataTypes.STRING,
          allowNull: false
        },
        price: {
          type: DataTypes.INTEGER,
          allowNull: false
        }
      },
      {
        freezeTableName: true,
        timestamps: false
      }
    );
  
    return Product;
  };
  
  export default ProductModel;
  