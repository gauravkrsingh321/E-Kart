import express from 'express'
import { addProduct, deleteProduct, updateProduct,getAllProducts } from '../controllers/product.controller.js'
import { isAdmin, isAuthenticated } from '../middlewares/isAuthenticated.js'
import { multipleUpload } from '../middlewares/multer.js'


const router = express.Router()

router.post('/add', isAuthenticated, isAdmin, multipleUpload, addProduct)
router.get('/getallproducts', getAllProducts)
router.delete('/delete/:productId', isAuthenticated, isAdmin, deleteProduct)
router.put("/update/:productId",isAuthenticated, isAdmin, multipleUpload, updateProduct);

export default router