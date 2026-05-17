const express=require('express');
const mongoose = require("mongoose");
const dotenv = require('dotenv');
const cors = require('cors');
const app = express();

//config dotenv
dotenv.config();

//Les cors
app.use(cors());

//BodyParser Middleware
app.use(express.json());

// Importation des routes
const categorieRouter = require("./routes/categorie.route");
const scategorieRouter = require("./routes/scategorie.route");
const articleRouter = require("./routes/article.route");

// Utilisation des routes (Placé après app = express() et app.use(express.json()))
app.use('/api/categories', categorieRouter);
app.use('/api/scategories', scategorieRouter);
app.use('/api/articles', articleRouter);

// Connexion à la base données
mongoose.connect(process.env.DATABASE)
    .then(() => { console.log("DataBase Successfully Connected");})
    .catch(err => { console.log("Unable to connect to database", err);
    process.exit(); });

// requête de base
app.get("/", (req, res)=>{
    res.send("bonjour");
});

app.listen(process.env.PORT, () => {
    console.log(`Server is listening on port ${process.env.PORT}`); 
});
module.exports = app;