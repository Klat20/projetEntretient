const express = require ('express');
const router = express.Router();
const db =require ('../controllers/db');
const multer = require ('multer');


// configure multer fir  upload picture
const storage = multer.diskStorage({
    destination : './stockImg',
    filename : (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage});

// add customer
router.post('/ajoute', upload.single('picture'), (req, res) => {
    const {name, phone, password }=req.body;
    const picture= req.file ? req.file.filename:null;

    const sql = 'INSERT INTO users (nom, telephone, photo, code) VALUES (?,?,?,?)';
    db.query(sql ,[name,phone,picture,password], (err, result)=>{
        if(err) return res.status(500).json({error: `erreur sur la requete insertion ${err}  `});
        res.json({message: 'Client ajouté avec succes'});
    });
});

// get list of user
router.get('/list',(req,res)=>{
    db.query('SELECT * FROM users',(err, result)=>{
        if(err) return res.status(500).json({error:err});
        return res.json(result);
    });
});

module.exports= router;