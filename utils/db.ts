import { Sequelize } from 'sequelize'

let client: Sequelize | null = null;

export async function getDb(): Promise<Sequelize> {
    client = new Sequelize(process.env.DATABASE_NAME ?? "", process.env.DATABSE_USERNAME ?? "", process.env.DATABASE_PASSWORD, {
        host: process.env.DATABASE_HOST,
        dialect: "postgres"
    });

    return client;
}
