import type {Request, Response} from 'express';
import {getCategories} from './category.service.js';

//Export to use it in the route
export const getCategoriesController = async (req: Request, res: Response) => {
    const data = await getCategories();
    return (
        res.status(200).json({
            "success": true,
            "data": data
        })
    )
}
