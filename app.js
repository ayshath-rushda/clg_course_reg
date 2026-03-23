import express from 'express';
import { collegeRouter } from './router/collegeRouter.js';
import { deptRouter } from './router/deptRouter.js';
import { courseRouter } from './router/courseRouter.js';
import { studentRouter } from './router/studentRouter.js';



const app = express();

app.use(express.json());

app.use('/colleges', collegeRouter);
app.use('/departments', deptRouter);
app.use('/courses', courseRouter);
app.use('/students', studentRouter);





app.get('/health', (req, res) => {
    res.json({
         message: 'server is running' });
});

export{app}