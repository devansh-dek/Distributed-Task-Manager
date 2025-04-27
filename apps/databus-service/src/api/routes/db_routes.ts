
import { Application, Router } from 'express';

class DBRoutes {

    router: Router = Router();

    constructor() {
        this.initialize();
    }

    private initialize() {
        this.router.get('/db', (req: any, res: any) => {
            res.send('Hello from DB service');
        });
    }
}

export default new DBRoutes().router;