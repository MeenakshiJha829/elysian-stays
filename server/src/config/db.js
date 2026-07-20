// import pkg from "pg";
// const {Pool} =pkg;

// console.log(process.env.DB_PORT);

// const pool=new Pool({
//     host:process.env.DB_HOST,
//     port:Number(process.env.DB_PORT),
//     user:process.env.DB_USER,
//     password:process.env.DB_PASSWORD,
//     database:process.env.DB_NAME,
// });

// export default pool;




import pkg from "pg";
const { Pool } = pkg;

console.log({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  database: process.env.DB_NAME,
});

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

export default pool;