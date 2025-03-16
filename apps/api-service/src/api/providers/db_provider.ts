import mongoose from 'mongoose';

class Database {
    static DB_URL = 'mongodb://localhost:27017';
    static DB_NAME = 'mydb';

    static async init() {
        await mongoose.connect(`${this.DB_URL}/${this.DB_NAME}`);
        console.log('Connected to database');
    }
}

export default Database;