
export const envConfig = () => ({
    enviroment: process.env.NODE_ENV || 'dev',
    mongoDb: process.env.MONGO_DB,
    port: process.env.PORT,
    defaultLimit: process.env.DEFAULT_LIMIT || 5,
});