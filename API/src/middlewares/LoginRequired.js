import jwt from "jsonwebtoken";
import Person from "../models/Person";

export default async (req, res, next)=>{
    const { authorization } = req.headers;

    if(!authorization){
        return res.status(401).json({
            erros: ['Token request!']
        });
    }

    const [ ,token ] = authorization.split(' ');

    try {
        const dados = jwt.verify(token, process.env.TOKEN_SECRET);
        const { person_id, email, user_id} = dados;
        const person = await Person.findOne({ where: {person_id, email} });

        if(!person){
             return  res.status(401).json({
            erros:['Token expired or invalid!' ]
            });
        }
        req.person_id = person_id;
        req.personEmail = email;
        req.user_id = user_id;


        return next();
    } catch (e) {
        return  res.status(401).json({
            erros:['Token expirado ou inválido!' ]
        });
    }

}

