export class NoRowsError extends Error {
    constructor(message?: string) {
        super(message);
        this.name = "NoRowsError"
    }
}

export class InvalidStateError extends Error {
    constructor(message?: string) {
        super(message);
        this.name = "InvalidStateError"
    }
}
