import { Router } from "express";
import { createPost, deltePost, getPosts, updatePost } from "../controllers/post.controller.js";

const router = Router();

router.route('/create').post(createPost);
router.route('/getPosts').get(getPosts);
router.route('/update/:id').put(updatePost);
router.route('/delete/:id').delete(deltePost);

export default router;