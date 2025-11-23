import { Sequelize } from 'sequelize'

let client: Sequelize | null = null;

export function getDb(): Sequelize {
    if (!client) {
        client = new Sequelize(process.env.DATABASE_NAME ?? "", process.env.DATABASE_USERNAME ?? "", process.env.DATABASE_PASSWORD, {
            host: process.env.DATABASE_HOST ?? "",
            dialect: "postgres",
            logging: console.log
        });
    }

    return client;
}
