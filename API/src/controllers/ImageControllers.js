import multerConfig from '../config/multerConfig';
import multer from 'multer';
import Image from '../models/Image';
const upload = multer(multerConfig).single('photo');


class ImageController{
   async store(req, res){
        return upload(req, res, async (error) =>{
            if(error){
                return res.status(400).json({
                    errors: [error.code]
                })
            };
            
            try {
                const person_id = req.person_id;
                const { filename, originalname } = req.file;
                const { product_id } = req.body;
                if(!person_id && !product_id){
                    res.status(400).json({
                    errors: ['Id requested!']
                });
                }
                const photo = await Image.create({ filename:filename,
                     originalname:originalname,
                      person_id: person_id,
                    product_id:product_id});
                
                res.json(photo);
            }catch (e){
                res.status(400).json({
                    errors: ['User not found!']
                });
            }
        });

    }
};

export default new ImageController();