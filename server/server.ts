import app from './src/app.ts';
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT_NO || 4000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});