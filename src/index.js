import { sequelize } from "./db.js";
import { DataTypes } from "sequelize";
import UserInit from './user.js'

const User = UserInit(sequelize, DataTypes)
export { User, sequelize }