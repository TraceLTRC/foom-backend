import { Response } from "express";

export const SendOKResponse = (res: Response, data?: Object, status?: number) => {
    if (data) {
        res.status(status ?? 200).json(data);
    } else {
        res.status(status ?? 201).send();
    }
}

export const SendErrorResponse = (res: Response, data?: Object, status?: number) => {
    res.status(status ?? 500).json({
        error: data
    });
}
