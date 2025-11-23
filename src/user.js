import { sequelize } from "./db.js";

export default function (sequelize, DataTypes) {
    const User = sequelize.define("User", {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        name: DataTypes.STRING,
        surname: DataTypes.STRING
    }, { tableName: "users", timestamps: false })

    return User
}