import express from 'express';
import path from 'path';
import { engine } from 'express-handlebars';
import { collegeRouter } from './router/collegeRouter.js';
import { deptRouter } from './router/deptRouter.js';
import { courseRouter } from './router/courseRouter.js';
import { studentRouter } from './router/studentRouter.js';
import { enrollmentRouter } from './router/enrollmentRouter.js';
import { webRouter } from './router/webRouter.js';



const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.engine('handlebars', engine({
    helpers: {
        ifEquals: (a, b, options) => {
            if (String(a) === String(b)) {
                return options.fn(this);
            }
            return options.inverse(this);
        },
        contains: (arr, value, options) => {
            const values = Array.isArray(arr) ? arr.map((item) => String(item)) : [];
            return values.includes(String(value)) ? options.fn(this) : options.inverse(this);
        },
        formatDate: (value) => {
            if (!value) {
                return '';
            }
            return new Date(value).toISOString().split('T')[0];
        }
    }
}));
app.set('view engine', 'handlebars');
app.set('views', path.join(process.cwd(), 'views'));
app.use(express.static(path.join(process.cwd(), 'public')));

app.use('/', webRouter);

app.use('/colleges', collegeRouter);
app.use('/departments', deptRouter);
app.use('/courses', courseRouter);
app.use('/students', studentRouter);
app.use('/enrollments', enrollmentRouter);





app.get('/health', (req, res) => {
    res.json({
         message: 'server is running' });
});

export{app}