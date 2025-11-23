export class NoRowsError extends Error {
    constructor(message?: string) {
        super(message);
        this.name = "NoRowsError"
    }
}
