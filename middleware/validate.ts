import type { Request, Response, NextFunction } from "express"
import type z4 from "zod/v4"

export const validate = <T extends z4.ZodType>(schema: T) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const parsed = schema.safeParse(req.body)
        if (parsed.success) {
            next();
        } else {
            return res.status(400).json({
                success: false,
                data: JSON.parse(parsed.error.message)
            });
        }
    }
}
